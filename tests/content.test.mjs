import assert from 'node:assert/strict'
import { test } from 'node:test'
import { copy, LANGS, projects, GITHUB, resolveLanguage } from '../src/content.ts'

test('Catalan is the default and only supported stored languages are accepted', () => {
  for (const value of [null, '', 'fr', 'CA', '<script>']) assert.equal(resolveLanguage(value), 'ca')
  for (const lang of LANGS) assert.equal(resolveLanguage(lang), lang)
})

test('every project has distinct source, technologies and translated descriptions', () => {
  assert.equal(new Set(projects.map((project) => project.repo)).size, projects.length)
  for (const project of projects) {
    assert.ok(project.name.trim())
    assert.ok(project.tags.length > 0)
    assert.equal(new URL(`${GITHUB}/${project.repo}`).protocol, 'https:')
    for (const lang of LANGS) assert.ok(project.desc[lang].trim())
    for (const url of [project.demo, project.extra?.href].filter(Boolean)) {
      assert.equal(new URL(url).protocol, 'https:')
    }
  }
})

test('all supported languages have the same nonempty interface labels', () => {
  for (const lang of LANGS) {
    assert.deepEqual(Object.keys(copy[lang]).sort(), Object.keys(copy.en).sort())
    for (const value of Object.values(copy[lang])) assert.ok(value.trim())
  }
})
