import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const entry = resolve(root, 'src/slides.md')
const outDir = resolve(root, 'exports')
const cli = resolve(root, 'node_modules/@slidev/cli/bin/slidev.mjs')
const target = process.argv[2] || 'all'
const generatedIndex = resolve(root, 'src/index.html')

const targets = {
  pdf: {
    label: 'PDF',
    output: resolve(outDir, 'botticelli-venus.pdf'),
    args: [
      'export',
      entry,
      '--output',
      resolve(outDir, 'botticelli-venus.pdf'),
      '--per-slide',
      '--wait',
      '1000',
    ],
  },
  pptx: {
    label: 'PPTX',
    output: resolve(outDir, 'botticelli-venus.pptx'),
    args: [
      'export',
      entry,
      '--format',
      'pptx',
      '--output',
      resolve(outDir, 'botticelli-venus.pptx'),
      '--wait',
      '1000',
    ],
  },
}

if (!['all', 'pdf', 'pptx'].includes(target)) {
  console.error(`Unknown export target: ${target}`)
  console.error('Use one of: all, pdf, pptx')
  process.exit(1)
}

if (!existsSync(cli)) {
  console.error('Slidev CLI is missing. Run `npm ci` first.')
  process.exit(1)
}

mkdirSync(outDir, { recursive: true })

function removeGeneratedIndex() {
  if (existsSync(generatedIndex)) {
    rmSync(generatedIndex, { force: true })
  }
}

removeGeneratedIndex()

const queue = target === 'all' ? [targets.pdf, targets.pptx] : [targets[target]]

for (const item of queue) {
  console.log(`\n> Exporting ${item.label} to ${item.output}`)
  const result = spawnSync(process.execPath, [cli, ...item.args], {
    cwd: root,
    stdio: 'inherit',
  })

  if (result.error) {
    console.error(result.error.message)
    process.exit(1)
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }

  removeGeneratedIndex()
}

console.log('\nExports are ready in ./exports')
