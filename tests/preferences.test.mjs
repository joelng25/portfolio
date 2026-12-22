import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readPreference, writePreference } from '../src/preferences.ts'

test('preferences remain usable when browser storage is blocked', () => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get() {
      throw new DOMException('Storage blocked', 'SecurityError')
    },
  })
  assert.equal(readPreference('theme'), null)
  assert.doesNotThrow(() => writePreference('theme', 'light'))
  delete globalThis.localStorage
})

test('preferences can be saved and recovered', () => {
  const values = new Map()
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  }
  assert.equal(readPreference('lang'), null)
  writePreference('lang', 'ca')
  assert.equal(readPreference('lang'), 'ca')
  delete globalThis.localStorage
})
