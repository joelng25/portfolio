import assert from 'node:assert/strict'
import { test } from 'node:test'
import { openSource } from '../src/openSource.ts'
import { LANGS } from '../src/content.ts'

test('published PRs match the verified public GitHub snapshot', () => {
  const prs = openSource.flatMap((project) => project.contributions)
  assert.deepEqual(
    prs.map(({ number, author, status, url }) => ({ number, author, status, url })),
    [{ number: 49604, author: 'joelng25', status: 'merged', url: 'https://github.com/mui/material-ui/pull/49604' }],
  )
  for (const project of openSource) {
    for (const pr of project.contributions) {
      assert.equal(pr.url, `${project.repository}/pull/${pr.number}`)
      for (const lang of LANGS) assert.ok(pr.summary[lang].trim())
    }
  }
  assert.equal(openSource.find(({ name }) => name === 'WinUtil').contributions.length, 0)
})
