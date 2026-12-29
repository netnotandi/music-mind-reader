// One "Final Scoretable" award card - now a host-supplied badge image
// (public/badges/*, each already a complete card: themed border, icon,
// title and subtitle baked in) with just the dynamic winning player's
// name(s) added underneath, since that's the one thing per-game that no
// static image could contain. Replaces an earlier version built from inline
// SVG icons + app-rendered title/subtitle text - the badge images already
// say all of that (in friendlier, more descriptive copy), so re-rendering
// title/subtitle here would just duplicate it in different words right
// next to the image.
import type { AwardDetail } from '../logic/awardDetails'

export type AwardIconKind =
  | 'music-mind-reader'
  | 'best-taste'
  | 'master-of-disguise'
  | 'most-predictable'
  | 'musical-criminal'
  | 'overall-winner'

interface AwardCardProps {
  icon: AwardIconKind
  // Kept for caller compatibility (Final Scoretable/game-stats plumbing
  // still carries these) but no longer rendered here - see module comment.
  title: string
  subtitle: string
  playerNames: string[]
  // The "why" under the winner's name - which songs earned the title and
  // the number behind it (see awardDetails.ts). One entry per winner.
  details?: AwardDetail[]
}

// public/ files are served at the site root - Vite doesn't rewrite these
// paths, so they're listed by hand (no build-time directory listing for a
// static host), same approach as winnerFanfare.ts's WINNER_SOUND_FILES.
const BADGE_IMAGE: Record<AwardIconKind, string> = {
  'music-mind-reader': '/badges/music_mind_reader.jpg',
  'best-taste': '/badges/best_taste.jpg',
  'master-of-disguise': '/badges/master_of_disguise.jpg',
  'most-predictable': '/badges/most_predictable.jpg',
  'musical-criminal': '/badges/musical-criminal-v3.png',
  'overall-winner': '/badges/game-winner-card-v3-corrected.png',
}

export function AwardCard({ icon, title, playerNames, details }: AwardCardProps) {
  const shownDetails = (details ?? []).filter((d) => d.summary || d.rows.length > 0)
  const showNames = shownDetails.length > 1
  return (
    <div className="flex flex-col items-center gap-4 px-2 py-4 text-center">
      {/* These images have an opaque near-black background outside their own
          rounded border art (no alpha channel) - overflow-hidden + rounded-2xl
          on the wrapper softens the image's own square outer corners. Looks
          right in dark mode; may read as a slightly boxy dark card on light
          theme until/unless these get redone with real transparency. */}
      <div className="w-full max-w-xs overflow-hidden rounded-2xl">
        <img src={BADGE_IMAGE[icon]} alt={title} className="block w-full" />
      </div>
      <p className="text-lg font-bold uppercase tracking-wide text-text">{playerNames.join(' & ')}</p>
      {shownDetails.length > 0 && (
        <div className="flex w-full max-w-xs flex-col gap-3 text-left">
          {shownDetails.map((d) => (
            <div key={d.playerName} className="rounded-xl border border-border bg-surface-muted px-3 py-2.5">
              {/* With a tie, each winner gets their own block, so name it. */}
              {showNames && <p className="text-xs font-bold uppercase tracking-wide text-text">{d.playerName}</p>}
              {d.summary && <p className="text-sm font-semibold text-text-secondary">{d.summary}</p>}
              {d.rows.length > 0 && (
                <ul className="mt-1.5 flex flex-col gap-1">
                  {d.rows.map((row, i) => (
                    <li key={i} className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="min-w-0 flex-1 truncate text-text" title={row.label}>
                        {row.label}
                      </span>
                      <span className="shrink-0 text-xs text-text-secondary">{row.stat}</span>
                    </li>
                  ))}
                  {d.moreCount > 0 && <li className="text-xs text-text-muted">+{d.moreCount} more</li>}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
