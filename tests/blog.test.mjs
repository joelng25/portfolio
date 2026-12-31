import assert from 'node:assert/strict'
import { test } from 'node:test'
import { blogPosts } from '../src/blog.ts'
import { LANGS, projects } from '../src/content.ts'

test('blog drafts link to the two existing projects with unique stable anchors', () => {
  assert.deepEqual(blogPosts.map(({ repo }) => repo).sort(), ['Task-Tracker', 'lingua-check'])
  assert.equal(new Set(blogPosts.map(({ slug }) => slug)).size, blogPosts.length)
  for (const post of blogPosts) {
    assert.match(post.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.ok(projects.some(({ repo }) => repo === post.repo))
  }
})

test('each draft has complete short translations without pending placeholders', () => {
  for (const post of blogPosts) {
    assert.deepEqual(Object.keys(post.text).sort(), [...LANGS].sort())
    assert.equal(new Set(LANGS.map((lang) => post.text[lang].title)).size, LANGS.length)
    for (const lang of LANGS) {
      const { title, paragraphs } = post.text[lang]
      assert.ok(title.trim())
      assert.equal(paragraphs.length, 3)
      assert.ok(paragraphs.every((paragraph) => paragraph.trim()))
      assert.ok(paragraphs.join(' ').split(/\s+/).length <= 150)
      assert.doesNotMatch(JSON.stringify(post.text[lang]), /\[(?:PENDENT|PENDING|PENDIENTE):/)
    }
  }
})
