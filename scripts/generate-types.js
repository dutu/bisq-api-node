// SPDX-License-Identifier: MIT

import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import protobuf from 'protobufjs'

const protoFiles = ['pb.proto', 'grpc.proto', 'grpc_services.proto'].map((name) => {
  return fileURLToPath(new URL(`../proto/${name}`, import.meta.url))
})
const declarationPath = fileURLToPath(new URL('../src/index.d.ts', import.meta.url))
const packageName = 'io.bisq.protobuffer'

const scalarTypes = {
  double: 'number',
  float: 'number',
  int32: 'number',
  uint32: 'number',
  sint32: 'number',
  fixed32: 'number',
  sfixed32: 'number',
  int64: 'string',
  uint64: 'string',
  sint64: 'string',
  fixed64: 'string',
  sfixed64: 'string',
  bool: 'boolean',
  string: 'string',
  bytes: 'Uint8Array',
}

const lowerFirst = (value) => value.charAt(0).toLowerCase() + value.slice(1)

function declarationName(type, namespace) {
  const prefix = `${namespace.fullName}.`
  return type.fullName.slice(prefix.length).replaceAll('.', '_')
}

function enumType(type) {
  return Object.keys(type.values).map((name) => `'${name}'`).join(' | ')
}

function fieldType(field, namespace) {
  let type
  if (field.resolvedType instanceof protobuf.Enum) {
    type = enumType(field.resolvedType)
  } else if (field.resolvedType instanceof protobuf.Type) {
    type = declarationName(field.resolvedType, namespace)
  } else {
    type = scalarTypes[field.type]
  }

  if (!type) {
    throw new Error(`Unsupported protobuf field type: ${field.type}`)
  }

  if (field.map) {
    return `Record<string, ${type}>`
  }
  if (field.repeated) {
    return `Array<${type}>`
  }
  return type
}

function collectReferencedTypes(messageTypes) {
  const types = new Set(messageTypes)
  for (const type of types) {
    if (type instanceof protobuf.Type) {
      for (const field of type.fieldsArray) {
        if (field.resolvedType) {
          types.add(field.resolvedType)
        }
      }
    }
  }

  return types
}

function renderMessage(type, namespace, names, responseTypes) {
  const fields = type.fieldsArray.map((field) => {
    const name = names.get(field.resolvedType?.fullName)
    if (name === undefined && field.resolvedType) {
      throw new Error(`Referenced type was not collected: ${field.resolvedType.fullName}`)
    }
    // The loader defaults absent singular message fields to null outside oneofs.
    const nullable = responseTypes.has(type)
      && field.resolvedType instanceof protobuf.Type
      && !field.repeated && !field.map && !field.partOf
    const nullType = nullable ? ' | null' : ''
    return `  ${field.name}?: ${fieldType(field, namespace)}${nullType} | undefined`
  })

  const interfaceName = names.get(type.fullName)
  return [
    `export interface ${interfaceName} {`,
    ...fields,
    '}',
  ].join('\n')
}

export async function generateDeclarations() {
  const root = new protobuf.Root()
  for (const protoFile of protoFiles) {
    const source = await readFile(protoFile, 'utf8')
    protobuf.parse(source, root, { keepCase: true })
  }
  root.resolveAll()

  const namespace = root.lookup(packageName)
  const services = namespace.nestedArray
    .filter((entry) => entry instanceof protobuf.Service)
  const methods = services.flatMap((service) => service.methodsArray)
  const referencedTypes = collectReferencedTypes(
    methods.flatMap((method) => [method.resolvedRequestType, method.resolvedResponseType]),
  )
  const responseTypes = collectReferencedTypes(methods.map((method) => method.resolvedResponseType))
  const names = new Map()

  for (const type of referencedTypes) {
    const name = declarationName(type, namespace)
    if ([...names.values()].includes(name)) {
      throw new Error(`TypeScript declaration name collision: ${name}`)
    }
    names.set(type.fullName, name)
  }

  const sections = [
    '// SPDX-License-Identifier: AGPL-3.0-or-later',
    '// Derived from the Bisq protobuf definitions at https://github.com/bisq-network/bisq.',
    '// See proto/README.md for the pinned upstream revision and local modifications.',
    '// Generated from proto/grpc_services.proto by scripts/generate-types.js. Do not edit.',
    '',
    'export interface BisqOptions {',
    '  /** gRPC daemon target, for example 127.0.0.1:50051. */',
    '  ipAddress: string',
    '  /** Bisq daemon API password, sent as gRPC metadata. */',
    '  password: string',
    '  /** Request deadline in milliseconds. Defaults to 10000. */',
    '  timeout?: number | undefined',
    '}',
    '',
  ]

  for (const service of services) {
    const interfaceName = `${service.name}Service`
    const methods = service.methodsArray.flatMap((method) => {
      const deprecated = method.name === 'TakeOffer'
        ? ['  /** @deprecated Use takeOfferByHash with the offer_payload_hash. */']
        : []
      const requestType = names.get(method.resolvedRequestType.fullName)
      const responseType = names.get(method.resolvedResponseType.fullName)
      return [
        ...deprecated,
        `  ${lowerFirst(method.name)}(parameters?: ${requestType}): Promise<${responseType}>`,
      ]
    })
    sections.push(
      `export interface ${interfaceName} {`,
      ...methods,
      '}',
      '',
    )
  }

  for (const type of referencedTypes) {
    if (type instanceof protobuf.Enum) {
      sections.push(
        `export type ${names.get(type.fullName)} = ${enumType(type)}`,
        '',
      )
    } else {
      sections.push(renderMessage(type, namespace, names, responseTypes), '')
    }
  }

  sections.push(
    'export class Bisq {',
    '  constructor(options: BisqOptions)',
    '',
    '  /** Release all instantiated gRPC clients. Idempotent. */',
    '  close(): void',
    '',
    ...services.map((service) => {
      return `  readonly ${lowerFirst(service.name)}: ${service.name}Service`
    }),
    '}',
    '',
    'export default Bisq',
    '',
  )

  return sections.join('\n')
}

async function main() {
  const declarations = await generateDeclarations()
  if (process.argv.includes('--check')) {
    const current = await readFile(declarationPath, 'utf8')
    if (current !== declarations) {
      throw new Error('src/index.d.ts is stale. Run npm run generate:types.')
    }
    return
  }

  await writeFile(declarationPath, declarations)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main()
}
