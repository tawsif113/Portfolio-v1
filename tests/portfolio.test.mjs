import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import test from 'node:test'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from '../src/App.tsx'
import { projects, incidents, resume, email } from '../src/content.ts'

const html = readFileSync('index.html', 'utf8')
const css = readFileSync('styles.css', 'utf8')

test('published HTML matches React and references the latest CSS and JS', () => {
  const rendered = renderToString(createElement(App))
  assert.ok(html.includes('<div id="root">' + rendered + '</div>'), 'Run npm run build after editing React')
  for (const asset of ['styles.css', 'assets/portfolio.js']) {
    const hash = createHash('sha256').update(readFileSync(asset)).digest('hex').slice(0, 12)
    assert.ok(html.includes(asset + '?v=' + hash), 'Stale reference to ' + asset)
  }
})

test('legacy deep links and all navigation targets resolve to unique IDs', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1])
  assert.equal(ids.length, new Set(ids).size)
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(match => match[1])
  for (const id of ['experience', 'case-study', 'projects', 'capabilities', 'background', ...anchors]) {
    assert.ok(ids.includes(id), 'Missing anchor #' + id)
  }
})

test('all local assets exist and the résumé is a PDF', () => {
  const files = [
    ...html.matchAll(/(?:href|src)="([^"?#:]+)(?:\?[^"]*)?"/g),
    ...css.matchAll(/url\("([^"]+)"\)/g),
  ]
  for (const [, path] of files) assert.ok(statSync(path).isFile(), path)
  assert.equal(readFileSync(resume).toString('ascii', 0, 5), '%PDF-')
  assert.ok(html.includes('href="' + resume + '" download'))
  assert.ok(html.includes('mailto:' + email))
})

test('all projects and six incident reports are accessible without client JavaScript', () => {
  assert.ok(projects.some(p => p.category === 'Full-stack' && p.stack.includes('React')))
  assert.equal(new Set(projects.map(p => p.url)).size, projects.length)
  for (const project of projects) assert.ok(html.includes('href="' + project.url + '"'), project.title)
  assert.equal(incidents.length, 6)
  for (const issue of incidents) assert.ok(html.includes('/incidents/' + issue.report + '.md"'), issue.report)
})

test('the LoanDesk card includes the three walkthrough paths and source links', () => {
  const repo = 'https://github.com/tawsif113/LoanDesk'
  assert.ok(html.includes('id="loandesk"'))
  assert.ok(html.includes('href="https://loandesk-tawsif113.vercel.app/"'))
  assert.ok(html.includes('href="https://loandesk-tawsif113.vercel.app/#studio"'))
  for (const label of ['Open studio', 'BPMN', 'DMN', 'CMMN', 'Follow a loan', 'BDT 500,000', 'BDT 500,001', 'Decline']) {
    assert.ok(html.includes(label))
  }
  for (const path of ['docs/studio.md', 'docs/architecture.md', 'docs/api.md', 'backend/src/main/resources/processes/loan-origination.bpmn20.xml']) {
    assert.ok(html.includes(repo + '/blob/main/' + path))
  }
})
