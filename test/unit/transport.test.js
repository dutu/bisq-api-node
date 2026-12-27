// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import test from 'node:test'
import * as grpc from '@grpc/grpc-js'
import Bisq from '../../src/index.js'
import { GrpcTransport } from '../../src/grpc.js'
import { bisqDefinition, startGrpcServer } from '../helpers/grpc-server.js'

test('password authentication metadata and RPC parameters are forwarded unchanged', async (t) => {
  const received = []
  const target = await startGrpcServer(t, {
    GetOffer: bisqDefinition.Offers.service.GetOffer,
  }, {
    GetOffer: (call, callback) => {
      received.push({
        request: call.request,
        password: call.metadata.get('password'),
      })
      callback(null, {
        offer: {
          id: call.request.id,
          offer_payload_hash: call.request.offer_payload_hash,
        },
      })
    },
  })
  const bisq = new Bisq({ ipAddress: target, password: 'fixture-password' })
  const parameters = {
    id: 'fixture-offer',
    offer_payload_hash: 'fixture-hash',
  }

  const reply = await bisq.offers.getOffer(parameters)
  bisq.close()

  assert.deepEqual(received, [{
    request: parameters,
    password: ['fixture-password'],
  }])
  assert.equal(reply.offer.offer_payload_hash, parameters.offer_payload_hash)
})

test('parameter-name validation rejects unknown and non-object requests synchronously', () => {
  const bisq = new Bisq({ ipAddress: '127.0.0.1:1', password: 'test' })

  assert.throws(
    () => bisq.offers.getOffer({ offerId: 'fixture' }),
    /Unexpected parameters for method Offers\.GetOffer: offerId\. Expected parameters: id, offer_payload_hash/,
  )
  assert.throws(
    () => bisq.getVersion.getVersion({ unexpected: true }),
    /Unexpected parameters for method GetVersion\.GetVersion: unexpected\. No parameters expected/,
  )
  assert.throws(
    () => bisq.getVersion.getVersion(['unexpected']),
    /RPC parameters must be an object/,
  )
  bisq.close()
})

test('a request deadline expires with the native DEADLINE_EXCEEDED status', async (t) => {
  const target = await startGrpcServer(t, {
    GetVersion: bisqDefinition.GetVersion.service.GetVersion,
  }, {
    GetVersion: () => {},
  })
  const bisq = new Bisq({ ipAddress: target, password: 'test', timeout: 30 })

  await assert.rejects(
    bisq.getVersion.getVersion(),
    { code: grpc.status.DEADLINE_EXCEEDED },
  )
  bisq.close()
})

test('native gRPC status, details and metadata are preserved without retrying', async (t) => {
  let calls = 0
  const target = await startGrpcServer(t, {
    GetOffer: bisqDefinition.Offers.service.GetOffer,
  }, {
    GetOffer: (call, callback) => {
      calls++
      const metadata = new grpc.Metadata()
      metadata.set('fixture-error', 'preserved')
      callback({
        code: grpc.status.NOT_FOUND,
        details: 'fixture offer missing',
        metadata,
      })
    },
  })
  const bisq = new Bisq({ ipAddress: target, password: 'test' })

  await assert.rejects(
    bisq.offers.getOffer({ id: 'missing' }),
    (error) => {
      assert.equal(error.code, grpc.status.NOT_FOUND)
      assert.equal(error.details, 'fixture offer missing')
      assert.deepEqual(error.metadata.get('fixture-error'), ['preserved'])
      return true
    },
  )
  assert.equal(calls, 1)
  bisq.close()
})

test('decoded responses and native gRPC errors are returned unchanged', async () => {
  const response = { nested: { value: 'unchanged' }, values: [1, 2, 3] }
  const error = Object.assign(new Error('native gRPC failure'), {
    code: grpc.status.ABORTED,
    details: 'fixture failure',
  })
  const transport = new GrpcTransport({
    definition: {
      First: {
        service: {
          Echo: { requestType: { type: { field: [{ name: 'fail' }] } } },
        },
      },
    },
    target: 'unused',
    metadata: new grpc.Metadata(),
    timeout: 1000,
    clientFactory: () => ({
      Echo(parameters, metadata, options, callback) {
        if (parameters.fail) {
          callback(error)
        } else {
          callback(null, response)
        }
      },
      close() {},
    }),
  })

  assert.equal(await transport.call('First', 'Echo', {}), response)
  await assert.rejects(
    transport.call('First', 'Echo', { fail: true }),
    (actual) => actual === error,
  )
})

test('clients are created lazily, reused per service and all are closed idempotently', async () => {
  const request = {
    field: [{ name: 'value' }],
  }
  const definition = {
    First: {
      service: {
        Echo: { requestType: { type: request } },
      },
    },
    Second: {
      service: {
        Ping: { requestType: { type: { field: [] } } },
      },
    },
  }
  const clients = []
  const invocations = []
  const metadata = new grpc.Metadata()
  metadata.add('password', 'fixture-password')
  const transport = new GrpcTransport({
    definition,
    target: 'unused',
    metadata,
    timeout: 1000,
    clientFactory: (Client, target, credentials) => {
      const client = {
        Client,
        target,
        credentials,
        closeCalls: 0,
        Echo(parameters, callMetadata, options, callback) {
          invocations.push({ method: 'Echo', parameters, callMetadata, options })
          callback(null, { ok: true })
        },
        close() {
          this.closeCalls++
        },
      }
      clients.push(client)
      return client
    },
  })

  assert.equal(clients.length, 0)

  await Promise.all([
    transport.call('First', 'Echo', { value: 'one' }),
    transport.call('First', 'Echo', { value: 'two' }),
  ])

  assert.equal(clients.length, 1)
  assert.equal(invocations.length, 2)
  assert.equal(invocations[0].callMetadata, metadata)
  assert.ok(invocations[0].options.deadline instanceof Date)

  transport.close()
  transport.close()

  assert.equal(clients[0].closeCalls, 1)
  await assert.rejects(
    transport.call('First', 'Echo', { value: 'after-close' }),
    /Bisq client is closed/,
  )
  assert.equal(clients.length, 1)
})

test('close releases every instantiated service client', async () => {
  const definition = {
    First: { service: { Echo: { requestType: { type: { field: [] } } } } },
    Second: { service: { Ping: { requestType: { type: { field: [] } } } } },
  }
  const closeCalls = []
  const transport = new GrpcTransport({
    definition,
    target: 'unused',
    metadata: new grpc.Metadata(),
    timeout: 1000,
    clientFactory: (Client) => ({
      Client,
      Echo(parameters, metadata, options, callback) {
        callback(null, {})
      },
      Ping(parameters, metadata, options, callback) {
        callback(null, {})
      },
      close() {
        closeCalls.push(this)
      },
    }),
  })

  await transport.call('First', 'Echo')
  await transport.call('Second', 'Ping')
  transport.close()

  assert.equal(closeCalls.length, 2)
  assert.equal(new Set(closeCalls).size, 2)
})

test('calls after close reject before creating a new client', async () => {
  const bisq = new Bisq({ ipAddress: '127.0.0.1:1', password: 'test' })
  bisq.close()
  bisq.close()

  await assert.rejects(
    bisq.getVersion.getVersion({ invalid_after_close: true }),
    /Bisq client is closed/,
  )
})
