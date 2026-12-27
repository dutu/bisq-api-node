# bisq-api-node

[![Tests](https://github.com/dutu/bisq-api-node/actions/workflows/nodejs-ci.yml/badge.svg)](https://github.com/dutu/bisq-api-node/actions/workflows/nodejs-ci.yml)

**bisq-api-node** is a lightweight Node.js client for the Bisq 1 daemon gRPC API.
It exposes the daemon's methods through ten service objects while keeping gRPC
status codes, metadata and protobuf serialization intact.

The [Bisq 2 API](https://bisq.wiki/Bisq_2) and the Bisq 1 bridge services are
outside the scope of this module. This client validates top-level protobuf field
names and forwards RPC parameters; it does not reproduce Bisq trading or wallet
business logic.

## Contents

* [Requirements](#requirements)
* [Installation](#installation)
* [Upgrading from 1.x](#upgrading-from-1x)
* [Quick start](#quick-start)
* [Constructor configuration](#constructor-configuration)
* [Public API](#public-api)
* [Errors and connection cleanup](#errors-and-connection-cleanup)
* [TakeOffer migration](#takeoffer-migration)
* [Documentation](#documentation)
* [License](#license)

## Requirements

Node.js 22.13.0 or later is required. The package uses native ES modules, has no
build or install hook, and has only two runtime dependencies: `@grpc/grpc-js` and
`@grpc/proto-loader`.

The bundled official RPC definitions and protobuf schemas are from Bisq
`v1.10.13`. Some individual methods work against older or newer daemons; see
[version-specific compatibility](ADVANCED_USAGE.md#version-specific-api-compatibility).

## Installation

```sh
npm install bisq-api-node
```

An immutable GitHub branch or commit can also be installed directly. No build
step runs during installation:

```sh
npm install github:dutu/bisq-api-node#<branch-or-commit>
```

For ES module imports, use a `.mjs` file or set `"type": "module"` in your package.

## Upgrading from 1.x

Version 2 raises the minimum Node.js version to 22.13.0 and ships native ES
modules. In 1.x, `require('bisq-api-node')` returned the constructor directly.
In 2.x, destructure `Bisq` from the module namespace in CommonJS code.

```js
const { Bisq } = require('bisq-api-node')
```

In ES module code, use `import Bisq from 'bisq-api-node'`.

## Quick start

Start a Bisq 1 daemon with a non-empty `--apiPassword`, then create one `Bisq`
client. The default export and named export are the same class.

```js
import Bisq from 'bisq-api-node'

const bisq = new Bisq({
  ipAddress: '127.0.0.1:9998',
  password: process.env.BISQ_API_PASSWORD
})

try {
  const version = await bisq.getVersion.getVersion()
  const network = await bisq.wallets.getNetwork()
  console.log(version, network)
} finally {
  bisq.close()
}
```

## Constructor configuration

`new Bisq(options)` accepts one object:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `ipAddress` | string | Required | gRPC daemon target in `host:port` form. The existing name is retained for compatibility. |
| `password` | string | Required | Daemon API password, sent as `password` gRPC metadata on each call. |
| `timeout` | number | `10000` | Positive request deadline in milliseconds. |

The constructor performs no network I/O and emits no logs. Settings are fixed
for the lifetime of the client.

## Public API

Each RPC method accepts an optional parameter object whose top-level keys must be
the protobuf field names. Unknown keys throw synchronously before a request is
sent. The method returns a `Promise` for the unmodified daemon response.

### `bisq.disputeAgents`

`registerDisputeAgent`

### `bisq.help`

`getMethodHelp`

### `bisq.offers`

`getOfferCategory`, `getBsqSwapOffer`, `getOffer`, `getMyBsqSwapOffer`,
`getBsqSwapOffers`, `getOffers`, `getMyBsqSwapOffers`, `getMyOffers`,
`createBsqSwapOffer`, `createOffer`, `cloneOffer`, `editOffer`, `cancelOffer`

### `bisq.paymentAccounts`

`createPaymentAccount`, `getPaymentAccounts`, `getPaymentMethods`,
`getPaymentAccountForm`, `createCryptoCurrencyPaymentAccount`,
`getCryptoCurrencyPaymentMethods`

### `bisq.price`

`getMarketPrice`, `getAverageBsqTradePrice`

### `bisq.shutdownServer`

`stop`

### `bisq.trades`

`getTrade`, `getTrades`, `takeOfferByHash`, `takeOffer`,
`confirmPaymentStarted`, `confirmPaymentStartedXmr`, `confirmPaymentReceived`,
`closeTrade`, `failTrade`, `unFailTrade`, `withdrawFunds`

### `bisq.wallets`

`getNetwork`, `getDaoStatus`, `getWalletSyncStatus`, `getBalances`,
`getAddressBalance`, `getUnusedBsqAddress`, `sendBsq`, `sendBtc`,
`sendBtcFromAddresses`, `verifyBsqSentToAddress`, `getTxFeeRate`,
`setTxFeeRatePreference`, `unsetTxFeeRatePreference`, `getTransactions`,
`getTransaction`, `getFundingAddresses`, `setWalletPassword`,
`removeWalletPassword`, `lockWallet`, `unlockWallet`

### `bisq.getVersion`

`getVersion`

### `bisq.dao`

`getCycleInfo`, `getCycles`, `getProposals`, `getBallots`, `getMyVotes`,
`getVoteResults`, `getBondedRoles`, `getDaoParamValue`,
`createCompensationProposal`, `createReimbursementProposal`,
`createChangeParamProposal`, `createBondedRoleProposal`,
`createConfiscateBondProposal`, `createGenericProposal`,
`createRemoveAssetProposal`, `setVote`, `publishBlindVote`, `getRawTransaction`

All 72 official methods in Bisq v1.10.13 are covered. The private `CloneOffer`
and `SendBtcFromAddresses` daemon extensions are documented separately in
[CUSTOM_RPC.md](CUSTOM_RPC.md); an official daemon returns `UNIMPLEMENTED`.

## Errors and connection cleanup

Parameter validation throws synchronously. Network and daemon failures reject
with the native `@grpc/grpc-js` error, preserving properties such as `code`,
`details` and `metadata`. The client does not retry, including for operations
that change offers, trades or wallets.

`bisq.close()` synchronously closes every instantiated gRPC service client and
is idempotent. RPC calls made after `close()` reject even if no client had yet
been created. The client creates each service client lazily and reuses it for
subsequent calls.

## TakeOffer migration

Bisq v1.10.13 marks `Trades.TakeOffer`, exposed as
`bisq.trades.takeOffer(parameters)`, as deprecated. The daemon rejects an
ID-only take with `FAILED_PRECONDITION`. Select an offer and pass both its ID
and payload hash to `bisq.trades.takeOfferByHash(parameters)`:

```js
const { offers } = await bisq.offers.getOffers({
  direction: 'buy',
  currency_code: 'EUR'
})
const offer = offers.find((candidate) => {
  return candidate.id === offerId
    && candidate.offer_payload_hash === offerHash
})

if (!offer) {
  throw new Error('Offer is no longer available')
}

await bisq.trades.takeOfferByHash({
  offer_id: offer.id,
  offer_payload_hash: offer.offer_payload_hash,
  payment_account_id: paymentAccountId,
  taker_fee_currency_code: 'BSQ'
})
```

`takeOffer()` remains for compatibility with older daemons. The client never
falls back between the two methods.

## Documentation

* [Advanced usage](ADVANCED_USAGE.md)
* [TypeScript](TYPESCRIPT.md)
* [Custom daemon RPC extensions](CUSTOM_RPC.md)
* [Development and testing](DEVELOPMENT.md)
* [Bisq v1.10.13 protobuf provenance](proto/README.md)
* [GitHub Releases](https://github.com/dutu/bisq-api-node/releases)

## License

The original JavaScript implementation, development scripts, tests, and
original documentation are licensed under [MIT](LICENSES/MIT.txt). The bundled
Bisq protobuf definitions and the TypeScript declarations generated from them
are licensed under [AGPL-3.0-or-later](LICENSES/AGPL-3.0-or-later.txt).
The npm package includes both license texts and a [component notice](LICENSE).
