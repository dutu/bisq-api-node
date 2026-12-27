# bisq-api-node

[![Tests](https://github.com/dutu/bisq-api-node/actions/workflows/nodejs-ci.yml/badge.svg)](https://github.com/dutu/bisq-api-node/actions/workflows/nodejs-ci.yml)

**bisq-api-node** is a lightweight Node.js wrapper for the [Bisq gRPC API](https://bisq-network.github.io/slate/), based on Bisq `v1.10.13`.

## Requirements

- Node.js 22.13.0 or later.
- A running Bisq daemon with an API password configured.

## Installation

```sh
npm install bisq-api-node
```

### Upgrading from 1.x

Version 2 uses native ES modules. CommonJS users must access the named export (`require('bisq-api-node').Bisq`) instead of requiring the constructor directly.

## Usage

```js
import Bisq from 'bisq-api-node'

const bisq = new Bisq({
  ipAddress: '127.0.0.1:9998',
  password: process.env.BISQ_API_PASSWORD
})

try {
  const version = await bisq.getVersion.getVersion()
  console.log(version)
} finally {
  bisq.close()
}
```

The `Bisq` class is available as both a default and a named export.

## Constructor

`new Bisq(options)`

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `ipAddress` | string | Required | Bisq daemon address (`host:port`). |
| `password` | string | Required | Bisq daemon API password. |
| `timeout` | number | `10000` | Positive request timeout in milliseconds. |

The gRPC connection is unencrypted. Use a local connection or a protected tunnel.

## Public API

The module exposes all 72 official RPC methods. See the [official Bisq API documentation](https://bisq-network.github.io/slate/) for available methods, parameters and responses.

Service and method names match the Bisq RPC names, with their first letter converted to lowercase. For example, `Price.GetMarketPrice` becomes `bisq.price.getMarketPrice`.

Methods accept an optional object containing the original protobuf request field names (snake_case) and return a Promise with the decoded gRPC response, without additional processing. Protobuf 64-bit integers and enum values are represented as strings.

### Custom RPC methods

The following additional methods require a modified Bisq daemon:

- `bisq.offers.cloneOffer({ source_offer_id, price, use_market_based_price, market_price_margin_pct, trigger_price, payment_account_id })`
- `bisq.wallets.sendBtcFromAddresses({ address, amount, tx_fee_rate, memo, source_addresses })`

## Connection cleanup

Call `bisq.close()` when the client is no longer needed. A closed client cannot be reused.

## Error handling

Invalid parameter objects and unknown top-level fields throw synchronously. RPC failures reject with the native gRPC error. The wrapper does not implement retries.

## TypeScript

TypeScript declarations are included in the package, providing types for RPC requests and responses.

## Development

See [DEVELOPMENT.md](https://github.com/dutu/bisq-api-node/blob/master/DEVELOPMENT.md).

## License

- JavaScript implementation, development scripts, tests and documentation: [MIT](LICENSES/MIT.txt).
- Bundled Bisq protobuf definitions and generated TypeScript declarations: [AGPL-3.0-or-later](LICENSES/AGPL-3.0-or-later.txt).

See [LICENSE](LICENSE) and [protobuf provenance](proto/README.md).
