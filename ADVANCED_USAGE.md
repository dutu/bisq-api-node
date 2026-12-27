# Advanced usage

## Bisq daemon configuration

The client connects to the gRPC API of a headless Bisq 1 daemon; the desktop
application does not start this API. Bisq v1.10.13 refuses to start when
`--apiPassword` is empty or blank. The API defaults to `127.0.0.1:9998`.

```sh
java -jar daemon.jar --apiPassword="$BISQ_API_PASSWORD"
```

On the first start, Bisq prints its terms and exits. Read them, and only if you
accept them, start the daemon once with `--acceptTerms=true`. Do not leave that
flag in a permanent start script.

Use `--apiHost` and `--apiPort` only when the defaults do not fit. Keep secrets
out of shell history, repository files and process listings. Environment
variables and an owner-readable service configuration are preferable.

## Local and remote connections

`ipAddress` is passed directly to `@grpc/grpc-js` as the daemon target:

```js
const local = new Bisq({
  ipAddress: '127.0.0.1:9998',
  password: process.env.BISQ_API_PASSWORD
})
```

For a remote daemon, prefer an SSH tunnel to its loopback listener:

```sh
ssh -N -L 127.0.0.1:9998:127.0.0.1:9998 user@bisq-host
```

The client still connects to `127.0.0.1:9998`. Binding the daemon directly to a
non-loopback interface is possible with `--apiHost`, but not recommended.

## Transport security

Bisq's gRPC API does not use TLS. The password metadata and every request and
response can be read on the network, and every reachable host can attempt to
authenticate. The API can send funds, take offers, set a wallet password and
stop the process.

Keep `--apiHost` on loopback and use a protected tunnel for remote access. Use
an explicit loopback address for both the daemon listener and client target;
`localhost` can resolve to more than one address. The client does not verify the
daemon's identity beyond the configured target.

## Request deadlines

`timeout` sets one deadline for every call made by that client, in milliseconds.
The default is `10000`.

```js
const bisq = new Bisq({
  ipAddress: '127.0.0.1:9998',
  password: process.env.BISQ_API_PASSWORD,
  timeout: 30000
})
```

A deadline cancels the client's RPC, which commonly rejects with
`DEADLINE_EXCEEDED`. It does not roll back work already accepted by the daemon.
The daemon may still finish an offer, trade, wallet or DAO operation after the
client stops waiting. Inspect daemon state before repeating an operation with
side effects.

The client has no per-call timeout override and no automatic retry. `timeout`
also does not control how long the daemon takes to shut down or how long a
wallet unlock remains valid; those values are RPC parameters where the daemon
defines them.

## Connection lifecycle

Constructing `Bisq` loads the bundled schemas and performs no network I/O. A gRPC
service client is created lazily on the first call to that service and reused
for later calls. Calls to different services use separate gRPC clients.

Call `close()` when the client is no longer needed:

```js
const bisq = new Bisq({
  ipAddress: '127.0.0.1:9998',
  password: process.env.BISQ_API_PASSWORD
})

try {
  await bisq.wallets.getBalances()
} finally {
  bisq.close()
}
```

`close()` is synchronous and idempotent. It closes every instantiated service
client, cancelling calls still in progress. Any call attempted after it is
closed rejects without creating another client. A client cannot be reopened.

## Protobuf serialization and numeric precision

The loader uses `keepCase: true`, so request and response property names use
protobuf snake_case such as `offer_payload_hash`, not camelCase. Parameter-name
validation applies to top-level request fields; nested objects are forwarded
unchanged for protobuf serialization and daemon validation.

Responses retain these loader settings:

* 64-bit signed and unsigned integers are decimal strings, not JavaScript
  numbers. Do not pass them through `Number()` when precision matters.
* Protobuf enums are their string names, such as `FAILED_PRECONDITION` fields or
  `BSQ_SWAP`, rather than numeric enum values.
* Default scalar values and empty repeated fields are populated where the
  schema permits. Absent singular message fields decode as `null` outside
  a `oneof`. Unset `oneof` fields are omitted.
* `bytes` fields decode as Node.js `Buffer` values, which are `Uint8Array`
  instances. The bundled declarations type them as `Uint8Array`.

BTC amounts, satoshi values and offer payload hashes must be taken from a fresh
offer record. An offer ID alone does not identify the offer on Bisq v1.10.13.

## Version-specific API compatibility

The official definitions are pinned to Bisq v1.10.13. Every one of its 72 RPC
methods is exposed.

* `Trades.TakeOfferByHash` was added for v1.10.13. An older daemon answers
  `UNIMPLEMENTED`. Upgrade the daemon and client together when taking offers.
* `Trades.TakeOffer` is deprecated in v1.10.13 and rejects ID-only takes. It
  remains exposed for older daemons.
* `offer_payload_hash` was added to offer lookup, offer category requests,
  `OfferInfo` and take-offer requests. Older daemons ignore some unknown
  protobuf fields, so callers that require exact-offer selection must verify the
  returned offer hash themselves.
* The bundled `CloneOffer` and `SendBtcFromAddresses` extensions require a
  matching custom daemon and return `UNIMPLEMENTED` on an official release. See
  [CUSTOM_RPC.md](CUSTOM_RPC.md).

Do not silently retry a state-changing method against a different RPC. In
particular, a failed `takeOfferByHash()` does not imply that `takeOffer()` is
safe or equivalent.
