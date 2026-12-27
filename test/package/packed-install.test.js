// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../../', import.meta.url))
const npmCli = process.env.npm_execpath

function npm(args, cwd) {
  assert.ok(npmCli, 'Run this test through an npm script')
  return execFileSync(process.execPath, [npmCli, ...args], {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}

test('the packed package installs and runs as native ESM without build artifacts', async (t) => {
  const directory = await mkdtemp(path.join(tmpdir(), 'bisq-api-node-package-'))
  t.after(() => rm(directory, { recursive: true, force: true }))

  const [{ filename, files }] = JSON.parse(npm([
    'pack',
    '--json',
    '--pack-destination',
    directory,
  ], root))
  const names = files.map(({ path: filePath }) => filePath)
  const allowed = new Set([
    'ADVANCED_USAGE.md',
    'CUSTOM_RPC.md',
    'DEVELOPMENT.md',
    'LICENSE',
    'LICENSES/AGPL-3.0-or-later.txt',
    'LICENSES/MIT.txt',
    'README.md',
    'TYPESCRIPT.md',
    'package.json',
    'proto/README.md',
    'proto/grpc.proto',
    'proto/grpc_services.proto',
    'proto/pb.proto',
    'scripts/generate-types.js',
    'src/grpc.js',
    'src/index.d.ts',
    'src/index.js',
  ])

  assert.deepEqual(
    [...names].sort(),
    [...allowed].sort(),
    'the tarball must match the publication allowlist',
  )

  const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'))
  assert.deepEqual(Object.keys(manifest.dependencies).sort(), [
    '@grpc/grpc-js',
    '@grpc/proto-loader',
  ])
  for (const lifecycle of ['install', 'postinstall', 'prepare', 'prepack']) {
    assert.equal(manifest.scripts[lifecycle], undefined, `${lifecycle} must not run during installation`)
  }

  const consumer = path.join(directory, 'consumer')
  await mkdir(consumer)
  await writeFile(path.join(consumer, 'package.json'), '{"type":"module"}\n')

  npm([
    'install',
    '--ignore-scripts',
    '--omit=dev',
    '--no-audit',
    '--no-fund',
    path.join(directory, filename),
  ], consumer)

  const installedPackage = path.join(consumer, 'node_modules/bisq-api-node')
  const installedManifest = JSON.parse(await readFile(path.join(installedPackage, 'package.json'), 'utf8'))
  assert.deepEqual(Object.keys(installedManifest.dependencies).sort(), [
    '@grpc/grpc-js',
    '@grpc/proto-loader',
  ])
  assert.equal(installedManifest.type, 'module')
  assert.equal(installedManifest.license, 'MIT AND AGPL-3.0-or-later')
  assert.equal(installedManifest.exports['.'].types, './src/index.d.ts')
  assert.equal(installedManifest.exports['.'].require, undefined)
  for (const licensePath of ['LICENSE', 'LICENSES/MIT.txt', 'LICENSES/AGPL-3.0-or-later.txt']) {
    assert.deepEqual(
      await readFile(path.join(installedPackage, licensePath)),
      await readFile(path.join(root, licensePath)),
    )
  }
  const declarations = await readFile(path.join(installedPackage, 'src/index.d.ts'), 'utf8')
  assert.match(declarations, /^\/\/ SPDX-License-Identifier: AGPL-3\.0-or-later\n/)

  execFileSync(process.execPath, ['--input-type=module', '--eval', `
    import assert from 'node:assert/strict'
    import { createRequire } from 'node:module'
    import BisqDefault, { Bisq } from 'bisq-api-node'

    assert.equal(BisqDefault, Bisq)
    const require = createRequire(import.meta.url)
    assert.equal(require('bisq-api-node').Bisq, Bisq)
    const client = new Bisq({ ipAddress: '127.0.0.1:1', password: 'fixture-password' })
    assert.equal(typeof client.offers.getOffers, 'function')
    assert.equal(typeof client.offers.cloneOffer, 'function')
    assert.equal(typeof client.trades.takeOfferByHash, 'function')
    assert.equal(typeof client.wallets.sendBtcFromAddresses, 'function')
    client.close()
    await assert.rejects(client.getVersion.getVersion(), /closed/)
  `], { cwd: consumer, stdio: 'inherit' })

  const typeCheck = path.join(consumer, 'consumer.mts')
  await writeFile(typeCheck, `
    import BisqDefault, {
      Bisq,
      type BisqOptions,
      type GetOfferReply,
      type TakeOfferRequest,
    } from 'bisq-api-node'

    const options: BisqOptions = {
      ipAddress: '127.0.0.1:50051',
      password: 'fixture-password',
      timeout: 10000,
    }
    const client: Bisq = new BisqDefault(options)
    const reply: GetOfferReply = await client.offers.getOffer({
      id: 'fixture-offer',
      offer_payload_hash: 'fixture-hash',
    })
    const amount: string | undefined = reply.offer?.amount
    const request: TakeOfferRequest = {
      offer_id: 'fixture-offer',
      offer_payload_hash: 'fixture-hash',
    }
    await client.trades.takeOfferByHash(request)
    client.close()
  `)
  execFileSync(process.execPath, [
    path.join(root, 'node_modules/typescript/bin/tsc'),
    '--noEmit',
    '--strict',
    '--exactOptionalPropertyTypes',
    '--target',
    'ES2022',
    '--module',
    'NodeNext',
    '--moduleResolution',
    'NodeNext',
    typeCheck,
  ], { cwd: consumer, stdio: 'inherit' })
})
