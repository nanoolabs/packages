import { describe, expect, it } from 'vitest'
import store, { log } from '../dist/index.js'

describe('kaomoji', () => {
  it('exports all kaomoji as default', () => {
    expect(store).toBeDefined()
    expect(typeof store).toBe('object')
    expect(Object.keys(store).length).toBeGreaterThan(0)
  })

  it('all kaomoji have value, category, description', () => {
    for (const [_key, entry] of Object.entries(store)) {
      expect(entry).toHaveProperty('value')
      expect(entry).toHaveProperty('category')
      expect(entry).toHaveProperty('description')
      expect(typeof entry.value).toBe('string')
      expect(entry.value.length).toBeGreaterThan(0)
    }
  })

  it('log proxy returns kaomoji value or fallback', () => {
    const keys = Object.keys(store)
    expect(keys.length).toBeGreaterThan(0)
    const firstKey = keys[0]
    expect(firstKey).toBeDefined()
    if (firstKey) {
      const firstEntry = store[firstKey]
      expect(firstEntry).toBeDefined()
      if (firstEntry) {
        expect(log[firstKey]).toBe(firstEntry.value)
      }
    }
    expect(log.nonexistent).toBe('[ ?_? ]')
  })

  it('all kaomoji values are strings', () => {
    const values = Object.values(store).map((e) => e.value)
    expect(values.every((v) => typeof v === 'string')).toBe(true)
  })
})
