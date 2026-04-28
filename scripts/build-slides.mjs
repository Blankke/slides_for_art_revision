import { existsSync, rmSync } from 'node:fs'
import { dirname, resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const entry = resolve(root, 'src/slides.md')
const cli = resolve(root, 'node_modules/@slidev/cli/bin/slidev.mjs')
const rootDist = resolve(root, 'dist')
const tempDist = resolve(root, 'src/dist')
const generatedIndex = resolve(root, 'src/index.html')

function assertInsideRoot(path) {
  const rel = relative(root, path)
  if (rel.startsWith('..') || rel === '' || /^[a-zA-Z]:/.test(rel)) {
    throw new Error(`Refusing to remove path outside project root: ${path}`)
  }
}

function removePath(path, { required = true } = {}) {
  assertInsideRoot(path)
  try {
    rmSync(path, {
      recursive: true,
      force: true,
      maxRetries: 8,
      retryDelay: 250,
    })
  }
  catch (error) {
    if (required) {
      throw error
    }

    console.warn(`Could not remove temporary path yet: ${path}`)
  }
}

if (!existsSync(cli)) {
  console.error('Slidev CLI is missing. Run `npm ci` first.')
  process.exit(1)
}

removePath(rootDist)
removePath(tempDist)
removePath(generatedIndex)

const result = spawnSync(process.execPath, [cli, 'build', entry, '--out', '../dist'], {
  cwd: root,
  encoding: 'utf8',
  stdio: 'pipe',
})

if (result.error) {
  console.error(result.error.message)
  process.exit(1)
}

if (result.status !== 0) {
  process.stdout.write(result.stdout || '')
  process.stderr.write(result.stderr || '')
  process.exit(result.status ?? 1)
}

removePath(tempDist, { required: false })
removePath(generatedIndex, { required: false })

console.log('\nStatic site is ready in ./dist')
