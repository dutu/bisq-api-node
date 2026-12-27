// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import * as grpc from '@grpc/grpc-js'
import { loadSync } from '@grpc/proto-loader'
import Bisq from '../../src/index.js'

const officialMethods = {
  DisputeAgents: ['RegisterDisputeAgent'],
  Help: ['GetMethodHelp'],
  Offers: [
    'GetOfferCategory',
    'GetBsqSwapOffer',
    'GetOffer',
    'GetMyBsqSwapOffer',
    'GetBsqSwapOffers',
    'GetOffers',
    'GetMyBsqSwapOffers',
    'GetMyOffers',
    'CreateBsqSwapOffer',
    'CreateOffer',
    'EditOffer',
    'CancelOffer',
  ],
  PaymentAccounts: [
    'CreatePaymentAccount',
    'GetPaymentAccounts',
    'GetPaymentMethods',
    'GetPaymentAccountForm',
    'CreateCryptoCurrencyPaymentAccount',
    'GetCryptoCurrencyPaymentMethods',
  ],
  Price: ['GetMarketPrice', 'GetAverageBsqTradePrice'],
  ShutdownServer: ['Stop'],
  Trades: [
    'GetTrade',
    'GetTrades',
    'TakeOffer',
    'TakeOfferByHash',
    'ConfirmPaymentStarted',
    'ConfirmPaymentStartedXmr',
    'ConfirmPaymentReceived',
    'CloseTrade',
    'FailTrade',
    'UnFailTrade',
    'WithdrawFunds',
  ],
  Wallets: [
    'GetNetwork',
    'GetDaoStatus',
    'GetWalletSyncStatus',
    'GetBalances',
    'GetAddressBalance',
    'GetUnusedBsqAddress',
    'SendBsq',
    'SendBtc',
    'VerifyBsqSentToAddress',
    'GetTxFeeRate',
    'SetTxFeeRatePreference',
    'UnsetTxFeeRatePreference',
    'GetTransactions',
    'GetTransaction',
    'GetFundingAddresses',
    'SetWalletPassword',
    'RemoveWalletPassword',
    'LockWallet',
    'UnlockWallet',
  ],
  GetVersion: ['GetVersion'],
  Dao: [
    'GetCycleInfo',
    'GetCycles',
    'GetProposals',
    'GetBallots',
    'GetMyVotes',
    'GetVoteResults',
    'GetBondedRoles',
    'GetDaoParamValue',
    'CreateCompensationProposal',
    'CreateReimbursementProposal',
    'CreateChangeParamProposal',
    'CreateBondedRoleProposal',
    'CreateConfiscateBondProposal',
    'CreateGenericProposal',
    'CreateRemoveAssetProposal',
    'SetVote',
    'PublishBlindVote',
    'GetRawTransaction',
  ],
}

const localMethods = {
  Offers: ['CloneOffer'],
  Wallets: ['SendBtcFromAddresses'],
}

const lowerFirst = (value) => value.charAt(0).toLowerCase() + value.slice(1)
const packageDefinition = grpc.loadPackageDefinition(loadSync(
  fileURLToPath(new URL('../../proto/grpc_services.proto', import.meta.url)),
  { keepCase: true, longs: String, enums: String, defaults: true, oneofs: true },
)).io.bisq.protobuffer

const serviceProperties = [
  'disputeAgents',
  'help',
  'offers',
  'paymentAccounts',
  'price',
  'shutdownServer',
  'trades',
  'wallets',
  'getVersion',
  'dao',
]

test('all 72 official Bisq v1.10.13 RPC methods are defined and exposed', () => {
  const bisq = new Bisq({ ipAddress: '127.0.0.1:1', password: 'test' })
  let count = 0

  for (const [serviceName, methods] of Object.entries(officialMethods)) {
    const service = packageDefinition[serviceName].service
    const serviceApi = bisq[lowerFirst(serviceName)]
    const descriptorMethods = Object.keys(service)
      .filter((methodName) => !localMethods[serviceName]?.includes(methodName))
      .sort()

    assert.deepEqual(
      descriptorMethods,
      [...methods].sort(),
      `${serviceName} must match the complete official method inventory`,
    )

    for (const methodName of methods) {
      count++
      assert.ok(service[methodName], `${serviceName}.${methodName} must be defined`)
      assert.equal(
        typeof serviceApi[lowerFirst(methodName)],
        'function',
        `${serviceName}.${methodName} must be exposed`,
      )
    }
  }

  assert.equal(count, 72)
})

test('local branch RPC extensions remain exposed alongside the official methods', () => {
  assert.ok(packageDefinition.Offers.service.CloneOffer)
  assert.ok(packageDefinition.Wallets.service.SendBtcFromAddresses)

  const bisq = new Bisq({ ipAddress: '127.0.0.1:1', password: 'test' })
  assert.equal(typeof bisq.offers.cloneOffer, 'function')
  assert.equal(typeof bisq.wallets.sendBtcFromAddresses, 'function')
})

test('the public surface preserves the ten service objects without flattening RPCs', () => {
  const bisq = new Bisq({ ipAddress: '127.0.0.1:1', password: 'test' })
  const services = Object.entries(packageDefinition).filter(([, value]) => {
    return typeof value === 'function' && value.service
  })
  const flattenedCandidates = []

  assert.deepEqual(Object.keys(bisq).sort(), [...serviceProperties].sort())

  for (const [serviceName, Client] of services) {
    const serviceProperty = lowerFirst(serviceName)
    const service = bisq[serviceProperty]
    const expectedMethods = Object.keys(Client.service).map(lowerFirst).sort()

    assert.equal(typeof service, 'object', `${serviceProperty} must remain a service object`)
    assert.ok(service !== null, `${serviceProperty} must not be null`)
    assert.deepEqual(Object.keys(service).sort(), expectedMethods)

    for (const methodName of expectedMethods) {
      if (!serviceProperties.includes(methodName)) {
        flattenedCandidates.push(methodName)
      }
    }
  }

  for (const methodName of flattenedCandidates) {
    assert.equal(bisq[methodName], undefined, `${methodName} must not be flattened onto Bisq`)
  }
})
