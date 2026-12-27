// SPDX-License-Identifier: MIT

import * as grpc from '@grpc/grpc-js'
import { GrpcTransport, loadBisqDefinition } from './grpc.js'

const defaultTimeout = 10_000
const bisqDefinition = loadBisqDefinition()

const lowerFirst = (value) => value.charAt(0).toLowerCase() + value.slice(1)

function validateOptions(options) {
  if (options === null || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError('Bisq constructor options must be an object')
  }

  const { ipAddress, password, timeout = defaultTimeout } = options

  if (typeof ipAddress !== 'string' || ipAddress.trim() === '') {
    throw new TypeError('ipAddress must be a non-empty string')
  }
  if (typeof password !== 'string') {
    throw new TypeError('password must be a string')
  }
  if (typeof timeout !== 'number' || !Number.isFinite(timeout) || timeout <= 0) {
    throw new TypeError('timeout must be a positive finite number')
  }

  return { ipAddress, password, timeout }
}

function serviceDefinitionNames() {
  return Object.keys(bisqDefinition).filter((name) => {
    return typeof bisqDefinition[name] === 'function' && bisqDefinition[name].service
  })
}

export class Bisq {
  #transport

  constructor(options) {
    const { ipAddress, password, timeout } = validateOptions(options)
    const metadata = new grpc.Metadata()
    metadata.add('password', password)

    this.#transport = new GrpcTransport({
      definition: bisqDefinition,
      target: ipAddress,
      metadata,
      timeout,
    })

    for (const serviceName of serviceDefinitionNames()) {
      const service = {}
      for (const methodName of Object.keys(bisqDefinition[serviceName].service)) {
        service[lowerFirst(methodName)] = (parameters) => {
          return this.#transport.call(serviceName, methodName, parameters)
        }
      }
      this[lowerFirst(serviceName)] = service
    }
  }

  close() {
    this.#transport.close()
  }
}

export default Bisq
