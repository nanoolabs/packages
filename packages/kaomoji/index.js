/**
 * @typedef {Object} Kaomoji
 * @property {string} value
 * @property {string} category
 * @property {string} description
 */

/** @type {{ default: Record<string, Kaomoji> }} */
const raw = await import('./kaomoji.json', { with: { type: 'json' } })

/** @type {Record<string, Kaomoji>} */
const store = raw.default

const fallback = '[ ?_? ]'

/**
 * @type {Record<string, string>}
 */
const log = new Proxy(
  {},
  {
    /** @param {string} key */
    get(_, key) {
      return store[key]?.value ?? fallback
    },
  },
)

export { log }
export default store
