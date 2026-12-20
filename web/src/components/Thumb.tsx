import { useState } from 'react'
import type { Bookmark } from '../lib/api'
import { hueFor, initialsFor } from '../lib/format'

interface ThumbProps {
  bookmark: Bookmark
  className?: string
  /** Larger favicon chip and domain label, for the detail drawer. */
  size?: 'card' | 'large'
  /**
   * `smart` keeps the whole picture when its shape is far from the frame's.
   * `cover` always crops — right for thumbnails too small to read anyway.
   */
  fit?: 'smart' | 'cover'
  /**
   * Ignores the fetched preview and draws the generated card instead. Page
   * previews are busy by design — they are marketing images — and a wall of
   * them can be harder to scan than a wall of calm, uniform cards.
   */
  minimal?: boolean
}

/**
 * Crop this much of an image away and you start losing the thing that made it
 * worth showing. Sites publish og:images at 1.91:1, 2:1, square and portrait,
 * so a single frame cannot suit all of them; past this much mismatch the image
 * is letterboxed instead, against a blurred copy of itself.
 */
const MAX_CROP = 1.14

/**
 * Every card gets a picture. When the page publishes an og:image we show it;
 * otherwise we generate one from the site's own accent colour and favicon, so a
 * grid of link-only bookmarks still reads as a designed wall rather than a list
 * of grey boxes.
 */
export function Thumb({
  bookmark,
  className = '',
  size = 'card',
  fit = 'smart',
  minimal = false,
}: ThumbProps) {
  const [failed, setFailed] = useState(false)
  const [letterbox, setLetterbox] = useState(false)
  const showImage = bookmark.thumb && !failed && !minimal

  // The image's own shape is only known once it has loaded, and comparing it
  // against the rendered box rather than a hard-coded ratio keeps this right
  // wherever a Thumb is used.
  const measure = (image: HTMLImageElement) => {
    if (fit === 'cover' || !image.naturalWidth || !image.naturalHeight) return
    const picture = image.naturalWidth / image.naturalHeight
    const frame = image.clientWidth / image.clientHeight
    if (!Number.isFinite(picture) || !Number.isFinite(frame)) return
    setLetterbox(Math.max(picture / frame, frame / picture) > MAX_CROP)
  }

  if (showImage) {
    return (
      <div className={`relative overflow-hidden bg-[var(--color-surface-2)] ${className}`}>
        {/* A white og:image on a white card needs its own edge to read as artwork. */}
        <span aria-hidden className="thumb-ring pointer-events-none absolute inset-0 z-10" />
        {letterbox && (
          // A blurred, over-scaled copy fills the bars. Flat padding would read
          // as a broken image; this reads as depth and keeps the card's colour.
          <img
            src={bookmark.thumb!}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full scale-125 object-cover opacity-60 blur-xl saturate-150"
          />
        )}
        <img
          src={bookmark.thumb!}
          alt=""
          loading="lazy"
          decoding="async"
          // A cached image can finish before React attaches onLoad, so the ref
          // measures anything that is already decoded.
          ref={(node) => {
            if (node?.complete) measure(node)
          }}
          onLoad={(event) => measure(event.currentTarget)}
          onError={() => setFailed(true)}
          className={`relative size-full transition-transform duration-500 group-hover:scale-[1.03] ${
            letterbox ? 'object-contain' : 'object-cover'
          }`}
        />
      </div>
    )
  }

  const tint = bookmark.accent ?? `hsl(${hueFor(bookmark.domain)} 65% 55%)`
  const chip = size === 'large' ? 'size-20 rounded-2xl' : 'size-14 rounded-xl'
  const icon = size === 'large' ? 'size-11' : 'size-7'

  return (
    <div
      className={`thumb-ring relative flex flex-col items-center justify-center overflow-hidden bg-[var(--color-surface-2)] ${className}`}
      style={
        {
          '--tint': tint,
          backgroundImage: `
            radial-gradient(85% 115% at 20% 10%, color-mix(in oklab, ${tint} 42%, transparent), transparent 62%),
            radial-gradient(65% 85% at 88% 94%, color-mix(in oklab, ${tint} 24%, transparent), transparent 60%),
            linear-gradient(155deg, color-mix(in oklab, ${tint} 12%, transparent), transparent 72%)
          `,
        } as React.CSSProperties
      }
    >
      {/* Faint dot grid keeps large flat areas from looking empty. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, color-mix(in oklab, var(--color-ink) 12%, transparent) 1px, transparent 0)',
          backgroundSize: '14px 14px',
        }}
      />

      <div
        className={`relative flex ${chip} items-center justify-center border border-white/15 bg-white/10 shadow-lg shadow-black/20 backdrop-blur-sm`}
      >
        {bookmark.favicon ? (
          <img
            src={bookmark.favicon}
            alt=""
            loading="lazy"
            decoding="async"
            className={`${icon} object-contain drop-shadow`}
          />
        ) : (
          <span className="font-semibold tracking-tight text-[var(--color-ink)]/85">
            {initialsFor(bookmark.domain)}
          </span>
        )}
      </div>

      <span
        className={`relative mt-3 max-w-[85%] truncate font-mono uppercase tracking-[0.14em] text-[var(--color-ink)]/55 ${
          size === 'large' ? 'text-[11px]' : 'text-[9px]'
        }`}
      >
        {bookmark.domain}
      </span>
    </div>
  )
}
