# Development

Use Node.js 22.13.0 or later and npm. The package is native ESM, has no build
step, and keeps generated TypeScript declarations in the working tree.

```sh
npm ci
npm test
npm run test:types
npm run test:package
```

## Project structure

| Path | Contents |
| --- | --- |
| `src/` | Runtime client, internal gRPC transport and generated declarations. |
| `proto/` | Bundled Bisq protobuf definitions and upstream provenance. |
| `LICENSES/` | Full MIT and AGPL license texts. |
| `scripts/` | Maintenance generator for `src/index.d.ts`. |
| `test/unit/` | Offline constructor, transport and RPC coverage tests. |
| `test/helpers/` | Loopback gRPC fixtures shared by unit tests. |
| `test/integration/` | Opt-in read-only live daemon tests. |
| `test/package/` | Packed tarball and clean-install verification. |
| `test/types/` | Strict TypeScript consumer checks. |
| `.github/workflows/` | Node.js CI and packed-package verification. |

The service objects are derived at runtime from the protobuf service
descriptors, so the 72 official methods cannot drift into a separate handwritten
list. The declaration generator is retained because it derives every typed RPC
signature and reachable request/response structure directly from the same
descriptors.

## Unit testing

`npm test` runs the offline suite with the native Node.js test runner. Transport
tests use an in-process loopback gRPC server and cover constructor validation,
authentication, forwarding, deadlines, errors, lazy reuse and closure. RPC
coverage compares the runtime surface with the bundled v1.10.13 method
inventory.

## Integration testing

The live suite is opt-in and calls only `GetVersion` and `GetNetwork`. It does
not create offers, take trades, send funds, modify wallets or stop the daemon.

```sh
BISQ_GRPC_URL=127.0.0.1:9998 \
BISQ_API_PASSWORD='<daemon password>' \
npm run test:integration
```

The test is reported as skipped when `BISQ_GRPC_URL` is unset and fails when the
URL is set without `BISQ_API_PASSWORD`. Do not commit either value.

## Updating protobuf definitions

The source revision and local extensions are recorded in
[proto/README.md](proto/README.md).

1. Select a released Bisq 1 version and record its exact commit.
2. Replace the shared portions of `proto/grpc.proto`,
   `proto/grpc_services.proto` and `proto/pb.proto` from that one revision.
3. Keep the upstream copyright and license notices and the
   `AGPL-3.0-or-later` SPDX identifiers. Reapply retained local extensions and
   document them and their modification dates in [proto/README.md](proto/README.md).
4. Compare message fields, field numbers, scalar types, response nesting and RPC
   deprecation options with the previous bundle.
5. Run `npm run generate:types` and review the generated diff, including the
   AGPL SPDX identifier and Bisq attribution at the top of `src/index.d.ts`.
   Update the official method inventory in `test/unit/rpc-coverage.test.js`.
6. Update affected API reference documentation, then run all checks.

All definitions must come from the same upstream commit. Do not mix protobuf
files from different tags. The two local extensions currently kept on top of the
official baseline are `Offers.CloneOffer` and `Wallets.SendBtcFromAddresses`; they
are not part of the 72-method official inventory.

## RPC coverage verification

`test/unit/rpc-coverage.test.js` pins the 72 official methods across the ten
services in Bisq v1.10.13. It verifies both their presence in the loaded service
descriptors and their lower-camel wrappers on `Bisq`. It separately verifies the
two local extensions.

`test/unit/take-offer-by-hash.test.js` verifies the official field numbers for
`offer_payload_hash`, direct routing for both take-offer methods, response
decoding and native gRPC error propagation.

## Type and package verification

`npm run test:types` first runs the declaration generator in `--check` mode and
then compiles the consumer with NodeNext and bundler module resolution.

`npm run test:package` packs the package, verifies the explicit publication
allowlist, and checks native ESM and CommonJS imports, protobuf loading, and
declarations in a clean npm consumer. It also checks that the tarball contains
the root license notice, both license texts, and the inputs for regenerating
declarations.

Each npm release includes the protobuf sources and `scripts/generate-types.js`.
To regenerate declarations from a release, unpack its npm tarball, run
`npm install --include=dev` in the unpacked package, then run
`npm run generate:types`. The generator restores the SPDX identifier and the
upstream attribution on every run.

## CI and releases

GitHub Actions runs `npm ci`, unit tests and TypeScript checks on Node.js 22, 24
and 26. A separate minimum-version job runs packed-package verification.

For a release, update `package.json` and `package-lock.json` together, run all
offline checks, optionally run the live integration suite, then publish through
npm and record migration notes in
[GitHub Releases](https://github.com/dutu/bisq-api-node/releases). Do not create
the release tag or publish until those release steps are explicitly requested.
