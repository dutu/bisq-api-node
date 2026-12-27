# Bisq protobuf definitions

Based on Bisq `v1.10.13`, commit [`acdcc1dc6f80b473f53e7b3879e64f4b26fcd5ae`](https://github.com/bisq-network/bisq/tree/acdcc1dc6f80b473f53e7b3879e64f4b26fcd5ae).

| File | Upstream path |
| --- | --- |
| `grpc.proto` | `proto/src/main/proto/grpc.proto` |
| `grpc_services.proto` | `proto-grpc/src/main/proto/grpc_services.proto` |
| `pb.proto` | `proto/src/main/proto/pb.proto` |

## Local modifications

On 2026-10-09, `grpc.proto` and `grpc_services.proto` were modified to add:

- `Offers.CloneOffer`
- `Wallets.SendBtcFromAddresses`

## License

The protobuf files are licensed under [AGPL-3.0-or-later](../LICENSES/AGPL-3.0-or-later.txt) and retain their upstream license notices.
