// SPDX-License-Identifier: MIT

import * as grpc from '@grpc/grpc-js'
import { loadSync } from '@grpc/proto-loader'
import { fileURLToPath } from 'node:url'

export const bisqDefinition = grpc.loadPackageDefinition(loadSync(
  fileURLToPath(new URL('../../proto/grpc_services.proto', import.meta.url)),
  {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  },
)).io.bisq.protobuffer

export async function startGrpcServer(t, service, handlers) {
  const server = new grpc.Server()
  server.addService(service, handlers)
  t.after(() => server.forceShutdown())

  const port = await new Promise((resolve, reject) => {
    server.bindAsync('127.0.0.1:0', grpc.ServerCredentials.createInsecure(), (error, port) => {
      if (error) {
        reject(error)
      } else {
        resolve(port)
      }
    })
  })

  return `127.0.0.1:${port}`
}
