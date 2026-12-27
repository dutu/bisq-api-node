// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import test from 'node:test'
import BisqDefault, { Bisq } from '../../src/index.js'
import { bisqDefinition, startGrpcServer } from '../helpers/grpc-server.js'

const timestamp = (deadline) => {
  return typeof deadline === 'number' ? deadline : deadline.getTime()
}

test('the default and named exports refer to the same Bisq class', () => {
  assert.equal(BisqDefault, Bisq)
})

test('constructor requires a target and string password and validates timeout', () => {
  for (const options of [
    undefined,
    null,
    [],
    {},
    { ipAddress: '', password: 'secret' },
    { ipAddress: '   ', password: 'secret' },
    { ipAddress: 50051, password: 'secret' },
    { ipAddress: '127.0.0.1:50051' },
    { ipAddress: '127.0.0.1:50051', password: 123 },
    { ipAddress: '127.0.0.1:50051', password: 'secret', timeout: 0 },
    { ipAddress: '127.0.0.1:50051', password: 'secret', timeout: -1 },
    { ipAddress: '127.0.0.1:50051', password: 'secret', timeout: Number.NaN },
    { ipAddress: '127.0.0.1:50051', password: 'secret', timeout: Number.POSITIVE_INFINITY },
    { ipAddress: '127.0.0.1:50051', password: 'secret', timeout: '10000' },
  ]) {
    assert.throws(() => new Bisq(options), TypeError)
  }

  // An empty password remains wire-compatible with daemons configured that way.
  const bisq = new Bisq({ ipAddress: '127.0.0.1:50051', password: '' })
  assert.equal(typeof bisq.getVersion.getVersion, 'function')
})

test('constructor applies the default 10000 millisecond deadline', async (t) => {
  let deadline
  const target = await startGrpcServer(t, {
    GetVersion: bisqDefinition.GetVersion.service.GetVersion,
  }, {
    GetVersion: (call, callback) => {
      deadline = call.getDeadline()
      callback(null, { version: 'fixture' })
    },
  })
  const bisq = new Bisq({ ipAddress: target, password: 'secret' })

  const before = Date.now()
  await bisq.getVersion.getVersion()
  const after = Date.now()
  bisq.close()

  assert.ok(timestamp(deadline) >= before + 10_000)
  assert.ok(timestamp(deadline) <= after + 10_000)
})

test('constructor applies a configured deadline without changing request parameters', async (t) => {
  let deadline
  let request
  const target = await startGrpcServer(t, {
    GetMethodHelp: bisqDefinition.Help.service.GetMethodHelp,
  }, {
    GetMethodHelp: (call, callback) => {
      deadline = call.getDeadline()
      request = call.request
      callback(null, { method_help: 'fixture help' })
    },
  })
  const bisq = new Bisq({ ipAddress: target, password: 'secret', timeout: 250 })

  const before = Date.now()
  const reply = await bisq.help.getMethodHelp({ method_name: 'getoffers' })
  const after = Date.now()
  bisq.close()

  assert.deepEqual(request, { method_name: 'getoffers' })
  assert.equal(reply.method_help, 'fixture help')
  assert.ok(timestamp(deadline) >= before + 250)
  assert.ok(timestamp(deadline) <= after + 250)
})
