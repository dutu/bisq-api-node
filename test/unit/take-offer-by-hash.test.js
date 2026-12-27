// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import * as grpc from '@grpc/grpc-js'
import { loadSync } from '@grpc/proto-loader'
import Bisq from '../../src/index.js'

const packageDefinition = grpc.loadPackageDefinition(loadSync(
  fileURLToPath(new URL('../../proto/grpc_services.proto', import.meta.url)),
  { keepCase: true, longs: String, enums: String, defaults: true, oneofs: true },
)).io.bisq.protobuffer
const trades = packageDefinition.Trades.service

const parameters = {
  offer_id: 'fixture-offer',
  payment_account_id: 'fixture-account',
  taker_fee_currency_code: 'BSQ',
  amount: '10000000',
  offer_payload_hash: 'fixture-payload-hash',
}

const reply = {
  trade: {
    trade_id: 'fixture-trade',
    offer: {
      id: parameters.offer_id,
      offer_payload_hash: parameters.offer_payload_hash,
    },
  },
}

async function tradesServer(t, handlers) {
  const server = new grpc.Server()
  server.addService({
    TakeOffer: trades.TakeOffer,
    TakeOfferByHash: trades.TakeOfferByHash,
  }, handlers)
  t.after(() => server.forceShutdown())
  const port = await new Promise((resolve, reject) => {
    server.bindAsync('127.0.0.1:0', grpc.ServerCredentials.createInsecure(), (error, port) => {
      if (error) reject(error)
      else resolve(port)
    })
  })
  return new Bisq({
    ipAddress: `127.0.0.1:${port}`,
    password: 'fixture-password',
  })
}

test('offer_payload_hash fields retain the official Bisq v1.10.13 wire definitions', () => {
  const field = (messageType, name) => messageType.field.find((candidate) => candidate.name === name)
  const wireField = (messageType, name) => {
    const { number, label, type } = field(messageType, name)
    return { name, number, label, type }
  }

  assert.deepEqual(
    wireField(packageDefinition.GetOfferCategoryRequest.type, 'offer_payload_hash'),
    { name: 'offer_payload_hash', number: 3, label: 'LABEL_OPTIONAL', type: 'TYPE_STRING' },
  )
  assert.deepEqual(
    wireField(packageDefinition.GetOfferRequest.type, 'offer_payload_hash'),
    { name: 'offer_payload_hash', number: 2, label: 'LABEL_OPTIONAL', type: 'TYPE_STRING' },
  )
  assert.deepEqual(
    wireField(packageDefinition.OfferInfo.type, 'offer_payload_hash'),
    { name: 'offer_payload_hash', number: 32, label: 'LABEL_OPTIONAL', type: 'TYPE_STRING' },
  )
  assert.deepEqual(
    wireField(trades.TakeOffer.requestType.type, 'offer_payload_hash'),
    { name: 'offer_payload_hash', number: 5, label: 'LABEL_OPTIONAL', type: 'TYPE_STRING' },
  )

  assert.deepEqual(trades.TakeOfferByHash.requestType.type, trades.TakeOffer.requestType.type)
  assert.deepEqual(trades.TakeOfferByHash.responseType.type, trades.TakeOffer.responseType.type)
})

test('takeOfferByHash invokes the official TakeOfferByHash RPC directly', async (t) => {
  let takeOfferCalls = 0
  const received = []
  const bisq = await tradesServer(t, {
    TakeOffer: (call, callback) => {
      takeOfferCalls++
      callback(null, reply)
    },
    TakeOfferByHash: (call, callback) => {
      received.push({
        request: call.request,
        password: call.metadata.get('password'),
      })
      callback(null, reply)
    },
  })

  const result = await bisq.trades.takeOfferByHash(parameters)

  assert.equal(result.trade.trade_id, reply.trade.trade_id)
  assert.equal(result.trade.offer.offer_payload_hash, parameters.offer_payload_hash)
  assert.equal(result.trade.contract, null)
  assert.equal(result.failure_reason, null)
  assert.deepEqual(received, [{
    request: parameters,
    password: ['fixture-password'],
  }])
  assert.equal(takeOfferCalls, 0)
})

test('takeOfferByHash propagates native gRPC errors without another RPC call', async (t) => {
  let takeOfferCalls = 0
  const bisq = await tradesServer(t, {
    TakeOffer: (call, callback) => {
      takeOfferCalls++
      callback(null, reply)
    },
    TakeOfferByHash: (call, callback) => {
      callback({
        code: grpc.status.FAILED_PRECONDITION,
        details: 'fixture payload mismatch',
      })
    },
  })

  await assert.rejects(bisq.trades.takeOfferByHash(parameters), {
    code: grpc.status.FAILED_PRECONDITION,
    details: 'fixture payload mismatch',
  })
  assert.equal(takeOfferCalls, 0)
})

test('takeOffer invokes the official TakeOffer RPC directly', async (t) => {
  let byHashCalls = 0
  let takeOfferCalls = 0
  const bisq = await tradesServer(t, {
    TakeOffer: (call, callback) => {
      takeOfferCalls++
      callback(null, reply)
    },
    TakeOfferByHash: (call, callback) => {
      byHashCalls++
      callback(null, reply)
    },
  })

  const result = await bisq.trades.takeOffer(parameters)

  assert.equal(result.trade.trade_id, reply.trade.trade_id)
  assert.equal(takeOfferCalls, 1)
  assert.equal(byHashCalls, 0)
})
