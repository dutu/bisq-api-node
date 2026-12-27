// SPDX-License-Identifier: MIT

import * as grpc from '@grpc/grpc-js'
import { loadSync } from '@grpc/proto-loader'
import { fileURLToPath } from 'node:url'

const PROTO_PATH = fileURLToPath(new URL('../proto/grpc_services.proto', import.meta.url))

export const LOADER_OPTIONS = {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
}

export function loadBisqDefinition() {
  const packageDefinition = loadSync(PROTO_PATH, LOADER_OPTIONS)
  return grpc.loadPackageDefinition(packageDefinition).io.bisq.protobuffer
}

function validateParameters(serviceName, service, method, parameters) {
  if (parameters === undefined) {
    return {}
  }
  if (parameters === null || typeof parameters !== 'object' || Array.isArray(parameters)) {
    throw new TypeError('RPC parameters must be an object')
  }

  const fieldDescriptors = service.service[method].requestType.type.field
  const expectedKeys = fieldDescriptors.map((field) => field.name)
  const extraKeys = Object.keys(parameters).filter((key) => !expectedKeys.includes(key))

  if (extraKeys.length > 0) {
    const expectedKeysMessage = expectedKeys.length > 0
      ? `Expected parameters: ${expectedKeys.join(', ')}`
      : 'No parameters expected'
    throw new Error(
      `Unexpected parameters for method ${serviceName}.${method}: `
      + `${extraKeys.join(', ')}. ${expectedKeysMessage}`,
    )
  }

  return parameters
}

export class GrpcTransport {
  #closed = false
  #clients = new Map()
  #clientFactory
  #definition
  #metadata
  #target
  #timeout

  constructor({ definition, target, metadata, timeout, clientFactory }) {
    this.#definition = definition
    this.#target = target
    this.#metadata = metadata
    this.#timeout = timeout
    this.#clientFactory = clientFactory ?? ((Client, address, credentials) => {
      return new Client(address, credentials)
    })
  }

  call(serviceName, method, parameters) {
    if (this.#closed) {
      return Promise.reject(new Error('Bisq client is closed'))
    }

    const service = this.#definition[serviceName]
    const request = validateParameters(serviceName, service, method, parameters)

    let client = this.#clients.get(serviceName)
    if (!client) {
      const Client = service
      client = this.#clientFactory(
        Client,
        this.#target,
        grpc.credentials.createInsecure(),
      )
      this.#clients.set(serviceName, client)
    }

    return new Promise((resolve, reject) => {
      const options = {
        deadline: new Date(Date.now() + this.#timeout),
      }

      client[method](request, this.#metadata, options, (error, response) => {
        if (error) {
          reject(error)
        } else {
          resolve(response)
        }
      })
    })
  }

  close() {
    if (this.#closed) {
      return
    }

    this.#closed = true
    for (const client of this.#clients.values()) {
      client.close()
    }
    this.#clients.clear()
  }
}
