// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import test from 'node:test'
import Bisq from '../../src/index.js'

const target = process.env.BISQ_GRPC_URL
const password = process.env.BISQ_API_PASSWORD

test(
  'read-only calls work against a configured Bisq daemon',
  { skip: target ? false : 'Set BISQ_GRPC_URL to run live integration tests' },
  async (t) => {
    assert.equal(
      typeof password,
      'string',
      'BISQ_API_PASSWORD is required when BISQ_GRPC_URL is set',
    )

    const bisq = new Bisq({ ipAddress: target, password })
    t.after(() => bisq.close())

    const [version, network] = await Promise.all([
      bisq.getVersion.getVersion(),
      bisq.wallets.getNetwork(),
    ])

    assert.equal(typeof version.version, 'string')
    assert.ok(version.version.length > 0)
    assert.equal(typeof network.network, 'string')
    assert.ok(network.network.length > 0)
  },
)
