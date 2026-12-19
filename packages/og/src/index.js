import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)

/**
 * absolute path to logomark.
 * astro-og-canvas reads logo.path via fs.readFile; bundlers inline this module.
 * package-relative path breaks at consumer cwd at runtime.
 */
export const logoPath = join(
  dirname(require.resolve('@nanoo-kit/og/package.json')),
  'assets',
  'nanoo.png',
)

/**
 * shared preset for astro-og-canvas getImageOptions.
 * spread and add title/description from page.
 *
 * no @nanoo-kit/css dep: satori cannot parse oklch(), hex conversion adds dep for zero gain.
 * Geist 400+700 only: missing 700 silently falls back to 400, title never renders bold.
 * no kaomoji in text: Geist lacks U+2310/U+25A0; fallback font costs extra download.
 */
export const ogDefaults = {
  fonts: [
    'https://api.fontsource.org/v1/fonts/geist-sans/latin-400-normal.ttf',
    'https://api.fontsource.org/v1/fonts/geist-sans/latin-700-normal.ttf',
  ],
  // deeper than tokens so gradient depth survives downscaling.
  bgGradient: [
    [28, 28, 28],
    [5, 5, 5],
  ],
  // width 8: at ~300px thumbnails bar downscales to ~2px; w4 disappeared.
  border: { color: [215, 215, 215], width: 8, side: 'block-start' },
  padding: 60,
  // 144: below ~120 shrinks to speck at thumbnail size.
  logo: { path: logoPath, size: [144] },
  font: {
    title: {
      weight: 'Bold',
      color: [252, 252, 252],
      size: 70,
      lineHeight: 1.1,
    },
    description: {
      weight: 'Normal',
      color: [171, 171, 171],
      size: 40,
      lineHeight: 1.3,
    },
  },
}

/** route key for site root, matching endpoint pages entry. */
const HOME = 'home'

/**
 * output filename for a pages key.
 * built-in default strips after last dot (v2.0.0-notes -> v2.0.png).
 * ogPath builds return from this so HTML tag and emitted file stay in sync.
 * @param {string} key
 */
export function ogSlug(key) {
  return `${key}.png`
}

/**
 * map page pathname to emitted OG image path.
 * must match what consumer endpoint actually generates, else og:image 404s.
 * locales = every locale route prefix consumer router uses (incl default if prefixed).
 * defaults to [] for single-language sites - no routing assumptions.
 * @param {string} pathname
 * @param {readonly string[]} [locales]
 */
export function ogPath(pathname, locales = []) {
  let p = pathname.replace(/\/+$/, '')
  for (const locale of locales) {
    if (p === `/${locale}`) return `/og/${ogSlug(HOME)}`
    if (p.startsWith(`/${locale}/`)) p = p.slice(locale.length + 1)
  }
  return `/og/${ogSlug(p === '' ? HOME : p.slice(1))}`
}
