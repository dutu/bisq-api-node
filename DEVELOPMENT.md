# Development

Use Node.js 22.13.0 or later and npm. No build step is required.

## Setup and testing

```sh
npm ci
npm test
npm run test:types
npm run test:package
```

- `npm test`: offline unit tests, including RPC coverage.
- `npm run test:types`: verifies generated TypeScript declarations and compiles the consumer tests.
- `npm run test:package`: verifies the published file list and installation in a clean npm project.

## Integration testing

The optional integration tests make read-only calls against a running Bisq daemon.

```sh
BISQ_GRPC_URL=127.0.0.1:9998 \
BISQ_API_PASSWORD='<daemon password>' \
npm run test:integration
```

The tests are skipped if `BISQ_GRPC_URL` is unset. Do not commit credentials.

## Updating protobuf definitions

The RPC methods and TypeScript declarations are derived from the bundled protobuf definitions. To update them:

1. Obtain all three protobuf files from the same upstream Bisq revision. See [proto/README.md](proto/README.md) for their original paths.
2. Preserve upstream license notices and SPDX identifiers. Reapply the local RPC extensions and record the upstream revision, modifications and dates in `proto/README.md`.
3. Review RPC and message changes and update the official RPC inventory in `test/unit/rpc-coverage.test.js`.
4. Run `npm run generate:types` to regenerate `src/index.d.ts`. Preserve its AGPL license notice and attribution.
5. Update the API reference version and coverage in the main README and run all checks.

The published package includes the protobuf files and the declaration generator. To regenerate declarations from a published package, unpack its npm tarball, run `npm install --include=dev` and then `npm run generate:types` in the unpacked package.

## Releases

Update the version in `package.json` and `package-lock.json`, run the checks above, publish to npm and document the changes in [GitHub Releases](https://github.com/dutu/bisq-api-node/releases).
