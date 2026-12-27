# TypeScript

The package includes declarations generated from the bundled protobuf files. No
separate `@types` package is required. The default and named exports refer to the
same class.

```ts
import BisqDefault, { Bisq } from 'bisq-api-node'
import type { BisqOptions, OffersService } from 'bisq-api-node'

const options: BisqOptions = {
  ipAddress: '127.0.0.1:9998',
  password: 'fixture-password',
  timeout: 10000
}

const client: Bisq = new BisqDefault(options)
const offers: OffersService = client.offers
```

`BisqOptions` contains the complete constructor contract. `timeout` is optional
and defaults to `10000`.

## Typed RPC requests and responses

Each service property has a named interface such as `OffersService`,
`TradesService` or `WalletsService`. Every method accepts its protobuf request
type and returns a `Promise` of its protobuf response type.

```ts
import type {
  GetOfferReply,
  TakeOfferReply,
  TakeOfferRequest
} from 'bisq-api-node'

const offerResult: GetOfferReply = await client.offers.getOffer({
  id: 'fixture-offer',
  offer_payload_hash: 'fixture-hash'
})

const request: TakeOfferRequest = {
  offer_id: offerResult.offer?.id,
  offer_payload_hash: offerResult.offer?.offer_payload_hash,
  payment_account_id: 'fixture-account',
  taker_fee_currency_code: 'BSQ'
}

const tradeResult: TakeOfferReply =
  await client.trades.takeOfferByHash(request)
```

Property names use snake_case exactly as protobuf sends them. Requests can omit
fields to use wire defaults. In decoded responses, an absent singular message
field outside a `oneof` has the value `null`. For example, a successful
`takeOfferByHash()` reply has a `trade` and a `null` `failure_reason`.
Protobuf `int64` and `uint64` fields are typed as `string`. Enum fields are unions
of their protobuf names.

The declarations are generated from `proto/grpc_services.proto` and its imports.
Do not edit `src/index.d.ts` directly.

## Error handling

Transport and daemon failures reject with native `@grpc/grpc-js` `ServiceError`
values. Parameter-name errors throw a local `Error` or `TypeError` before an RPC
is sent.

```ts
import { status } from '@grpc/grpc-js'
import type { ServiceError } from '@grpc/grpc-js'

try {
  await client.trades.takeOfferByHash({
    offer_id: 'fixture-offer',
    offer_payload_hash: 'fixture-hash'
  })
} catch (cause) {
  const error = cause as ServiceError
  if (error.code === status.NOT_FOUND) {
    console.error(error.details, error.metadata)
  } else {
    throw error
  }
} finally {
  client.close()
}
```

The package does not wrap gRPC errors, change their status codes or retry RPCs.
