import { bus } from '../events.ts'
import { normalizeUrl, urlHash } from './url.ts'

/**
 * Which URLs are open in Chrome right now, as last reported by the extension.
 *
 * Memory only: it is live state, worthless a second after Chrome closes, and
 * writing it to the database would just be a row to clean up at boot.
 */
let openUrls = new Set<string>()
let openHashes: string[] = []
let fingerprint = ''
let reportedAt = 0

/**
 * Past this the report is a guess, not a fact — the extension is gone, Chrome
 * is closed, or the machine slept. Better to highlight nothing than to
 * highlight tabs that were closed an hour ago.
 */
const STALE_MS = 5 * 60_000

export function recordOpenTabs(urls: string[]): void {
  const next = new Set(urls.map(normalizeUrl))
  reportedAt = Date.now()

  const signature = [...next].sort().join('\n')
  if (signature === fingerprint) return
  fingerprint = signature
  openUrls = next
  // bookmarks.url_hash is the sha1 of the same normalised form, so the list
  // query can filter on it instead of loading every row into JavaScript.
  openHashes = urls.map(urlHash)
  bus.emitEvent({ type: 'tabs', open: next.size })
}

export function isTabOpen(url: string): boolean {
  if (openUrls.size === 0 || Date.now() - reportedAt > STALE_MS) return false
  return openUrls.has(normalizeUrl(url))
}

/** Hashes of the open URLs, matching `bookmarks.url_hash`. Empty when stale. */
export function openTabHashes(): string[] {
  if (Date.now() - reportedAt > STALE_MS) return []
  return openHashes
}
