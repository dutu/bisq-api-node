# Bisq protobuf definitions

The upstream portions of these files are pinned to Bisq `v1.10.13`, commit
[`8de1c9ea5f7a52313e2bb688e722d6c0fe856cb7`](https://github.com/bisq-network/bisq/tree/8de1c9ea5f7a52313e2bb688e722d6c0fe856cb7):

| Bundled file | Upstream path |
| --- | --- |
| `grpc.proto` | `proto/src/main/proto/grpc.proto` |
| `grpc_services.proto` | `proto-grpc/src/main/proto/grpc_services.proto` |
| `pb.proto` | `proto/src/main/proto/pb.proto` |

The upstream license headers are retained in all three files. `grpc.proto` and
`grpc_services.proto` also carry two local daemon extensions:

- `Offers.CloneOffer`
- `Wallets.SendBtcFromAddresses`

`CloneOfferRequest` uses proto3 optional fields. Omitted overrides inherit source
values under the daemon's pricing rules, while explicit `false` and `0` retain
their presence. These extensions require a daemon built with matching support;
an official daemon returns `UNIMPLEMENTED`. Keep the extensions separate from
the upstream definitions when refreshing this directory.
