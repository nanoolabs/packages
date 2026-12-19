import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ogDefaults, ogPath, ogSlug } from '../dist/index.js'

const LOCALES = ['en', 'id']

const routes = {
  '/': '/og/home.png',
  '/id/': '/og/home.png',
  '/id': '/og/home.png',
  '/blog/': '/og/blog.png',
  '/blog/hello-world/': '/og/blog/hello-world.png',
  '/id/blog/hello-world/': '/og/blog/hello-world.png',
  '/terms': '/og/terms.png',
  '/identity': '/og/identity.png',
}

describe('ogPath', () => {
  it('maps route pathname -> emitted og path', () => {
    for (const [pathname, expected] of Object.entries(routes)) {
      expect(ogPath(pathname, LOCALES)).toBe(expected)
    }
  })

  it('strips nothing when no locales are passed', () => {
    expect(ogPath('/blog/x')).toBe('/og/blog/x.png')
    expect(ogPath('/id/blog/x')).toBe('/og/id/blog/x.png')
    expect(ogPath('/')).toBe('/og/home.png')
  })
})

describe('ogSlug', () => {
  it('keeps dots in slugs, unlike the library default getSlug', () => {
    expect(ogSlug('v2.0.0-notes')).toBe('v2.0.0-notes.png')
    expect(ogSlug('blog/hello-world')).toBe('blog/hello-world.png')
  })
})

describe('ogDefaults', () => {
  it('logo path is absolute and ships with the package', () => {
    const { logo } = ogDefaults
    expect(logo).toBeDefined()
    if (logo) {
      expect(logo.path).toMatch(/^\//)
      expect(existsSync(logo.path)).toBe(true)
    }
  })

  it('both font weights are declared, or bold silently renders as 400', () => {
    const fonts = ogDefaults.fonts ?? []
    expect(fonts).toHaveLength(2)
    expect(fonts[0]).toMatch(/400/)
    expect(fonts[1]).toMatch(/700/)
  })

  it('preset carries no title/description, those come from the page', () => {
    expect('title' in ogDefaults).toBe(false)
    expect('description' in ogDefaults).toBe(false)
  })
})
