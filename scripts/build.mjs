import { createHash } from 'node:crypto'
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { build, context } from 'esbuild'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from '../src/App.tsx'

const dev = process.argv.includes('--dev')
const bundle = {
  entryPoints: ['src/client.tsx'],
  outfile: 'assets/portfolio.js',
  format: 'esm',
  target: 'es2022',
  bundle: true,
  minify: !dev,
  define: { __DEV__: JSON.stringify(dev) },
  legalComments: 'eof',
}

if (dev) {
  // Serve in-memory builds so local edits never overwrite the production bundle.
  const server = await context({ ...bundle, write: false })
  const { port } = await server.serve({ servedir: '.', host: '127.0.0.1', port: 5173 })
  console.log('Portfolio at http://127.0.0.1:' + port)
} else {
  await build(bundle)
  await mkdir('assets/fonts', { recursive: true })
  for (const [name, file] of [
    ['@fontsource-variable/geist', 'geist-latin-wght-normal'],
    ['@fontsource/instrument-serif', 'instrument-serif-latin-400-italic'],
    ['@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-500-normal'],
  ]) {
    const path = 'node_modules/' + name
    await copyFile(path + '/files/' + file + '.woff2', 'assets/fonts/' + file + '.woff2')
    await copyFile(path + '/LICENSE', 'assets/fonts/' + name.split('/')[1] + '-LICENSE.txt')
  }

  const hash = async path => createHash('sha256').update(await readFile(path)).digest('hex').slice(0, 12)
  const page = (await readFile('src/page.html', 'utf8'))
    .replace('CSS_HASH', await hash('styles.css'))
    .replace('JS_HASH', await hash('assets/portfolio.js'))
    .replace('<!--APP-->', () => renderToString(createElement(App)))
  await writeFile('index.html', page)
}
