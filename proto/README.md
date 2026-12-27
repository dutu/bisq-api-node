# Bisq protobuf definitions

The upstream portions of these files are pinned to Bisq `v1.10.13`, commit
[`acdcc1dc6f80b473f53e7b3879e64f4b26fcd5ae`](https://github.com/bisq-network/bisq/tree/acdcc1dc6f80b473f53e7b3879e64f4b26fcd5ae):

| Bundled file | Upstream path |
| --- | --- |
| `grpc.proto` | `proto/src/main/proto/grpc.proto` |
| `grpc_services.proto` | `proto-grpc/src/main/proto/grpc_services.proto` |
| `pb.proto` | `proto/src/main/proto/pb.proto` |

The schema files are licensed under [AGPL-3.0-or-later](../LICENSES/AGPL-3.0-or-later.txt) and retain
their upstream license headers. On 2026-10-09, this project modified
`grpc.proto` and `grpc_services.proto` to add two local daemon extensions:

- `Offers.CloneOffer`
- `Wallets.SendBtcFromAddresses`

`CloneOfferRequest` uses proto3 optional fields. Omitted overrides inherit source
values under the daemon's pricing rules, while explicit `false` and `0` retain
their presence. These extensions require a daemon built with matching support;
an official daemon returns `UNIMPLEMENTED`. Keep the extensions separate from
the upstream definitions when refreshing this directory.
