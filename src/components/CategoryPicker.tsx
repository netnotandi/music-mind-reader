import { useState } from 'react'
import { accentColorFor } from '../logic/accentColors'
import { useIsTouchDevice } from '../logic/useIsTouchDevice'
import { MAX_SELECTED_CATEGORIES } from '../state/gameStore'
import { useThemeStore } from '../state/themeStore'
import type { Category } from '../types'
import { SwipeCarousel } from './SwipeCarousel'

interface CategoryPickerProps {
  categories: Category[]
  selectedCategoryIds: string[]
  onToggle?: (categoryId: string) => void
  // Called by the "Random" button with the category id it landed on -
  // always a direct "select exactly this one" (02b-GameSetup.tsx wires it
  // to chooseCategories([id])), not routed through onToggle: toggling a
  // category that happens to already be selected would deselect it, which
  // isn't what a "give me something new" button should ever do.
  onRandomPick?: (categoryId: string) => void
  // Non-host view: everyone can browse the categories (to shout out
  // suggestions to the host) but can't pick. No Random button, tiles aren't
  // clickable, and the host's pick isn't shown - the group decides out loud
  // together, so guests already know what was chosen.
  readOnly?: boolean
  // Shown in the read-only header ("Alex is picking...").
  hostName?: string
}

// Game Setup is a screen of its own now with room to spare, so more
// categories fit per page than the old cramped-into-the-Lobby days.
const PAGE_SIZE = 10

// How long a category counts as "new" after its addedAt date (~3 months).
const NEW_CATEGORY_DAYS = 90

function isNewCategory(c: Category): boolean {
  if (!c.addedAt) return false
  const added = new Date(`${c.addedAt}T00:00:00`).getTime()
  if (Number.isNaN(added)) return false
  return Date.now() - added < NEW_CATEGORY_DAYS * 24 * 60 * 60 * 1000
}

export function CategoryPicker({
  categories,
  selectedCategoryIds,
  onToggle,
  onRandomPick,
  readOnly = false,
  hostName,
}: CategoryPickerProps) {
  const isTouchDevice = useIsTouchDevice()
  // Local to this component instance - paged browsing is a pure UI concern,
  // and resets naturally to page 0 each time the picker (re)mounts (e.g. the
  // next round's fresh category choice).
  const [page, setPage] = useState(0)
  // Both themes use the same per-category rotating accent color on
  // selection (accentColorFor) - only the palette differs (see
  // accentColors.ts), so picking a category still feels colorful/on-brand
  // in light instead of collapsing every selection to one flat green tint.
  const resolvedTheme = useThemeStore((s) => s.resolvedTheme)
  const isLight = resolvedTheme === 'light'
  const totalPages = Math.max(Math.ceil(categories.length / PAGE_SIZE), 1)

  // At MAX_SELECTED_CATEGORIES === 1, other buttons stay enabled - clicking
  // one swaps the selection (see toggleCategorySelection) instead of
  // requiring the current pick to be deselected first.
  const atMax = MAX_SELECTED_CATEGORIES > 1 && selectedCategoryIds.length >= MAX_SELECTED_CATEGORIES

  function goToPage(next: number) {
    setPage(Math.min(Math.max(next, 0), totalPages - 1))
  }

  // Pulled out so SwipeCarousel can render the adjacent pages too (needed to
  // peek them mid-drag) - identical to what used to be inlined directly for
  // just the current page.
  function renderPageGrid(pageIndex: number) {
    const items = categories.slice(pageIndex * PAGE_SIZE, pageIndex * PAGE_SIZE + PAGE_SIZE)
    return (
      // pt-2 / px-2: keep the corner badges (NEW top-left, checkmark
      // top-right) inside their own page. Otherwise SwipeCarousel clips them
      // on the top row, and the adjacent pages it renders for peeking poke
      // their badges into the visible edge. The wrapper's -mx-2 below cancels
      // the px-2 so the grid still lines up with the header.
      <div className="grid grid-cols-2 gap-3 px-2 pt-2">
        {items.map((c, i) => {
          // Global index (not the page-relative one) so a category's accent
          // color stays the same regardless of which page it's shown on.
          const globalIndex = pageIndex * PAGE_SIZE + i
          const selected = !readOnly && selectedCategoryIds.includes(c.id)
          const disabled = !readOnly && !selected && atMax
          const accent = accentColorFor(globalIndex, resolvedTheme)
          return (
            <button
              key={c.id}
              type="button"
              disabled={disabled}
              aria-disabled={readOnly || undefined}
              aria-pressed={selected}
              onClick={readOnly ? undefined : () => onToggle?.(c.id)}
              className={`relative rounded-xl border-2 px-3 py-3 text-center text-sm font-medium leading-snug transition ${
                readOnly ? 'cursor-default' : ''
              } ${
                selected
                  ? `${accent.border} ${accent.bg} ${accent.text}`
                  : disabled
                    ? `cursor-not-allowed border-disabled-border text-disabled-text ${isLight ? 'bg-disabled-bg' : ''}`
                    : `border-border text-text-secondary ${readOnly ? '' : 'hover:border-border-strong'} ${isLight ? 'bg-surface' : ''}`
              }`}
            >
              {selected && (
                <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-gradient-to-r from-cyan to-violet text-text-on-accent">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3 w-3"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
              )}
              {/* Top-left, opposite the selected checkmark (top-right). */}
              {isNewCategory(c) && (
                <span className="absolute -left-1.5 -top-2 rounded-full bg-pink px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wide text-text-on-accent">
                  New
                </span>
              )}
              {c.name}
            </button>
          )
        })}
      </div>
    )
  }

  // Excludes whatever's already selected (when there's more than one
  // category to choose from) so the button always visibly does something,
  // rather than occasionally re-picking the current category and looking
  // like a dead click. Also jumps the page to wherever the new pick landed,
  // since it could be on a page the host isn't currently looking at.
  function handleRandom() {
    const pool = categories.filter((c) => !selectedCategoryIds.includes(c.id))
    const candidates = pool.length > 0 ? pool : categories
    const choice = candidates[Math.floor(Math.random() * candidates.length)]
    if (!choice) return
    const globalIndex = categories.findIndex((c) => c.id === choice.id)
    setPage(Math.floor(globalIndex / PAGE_SIZE))
    onRandomPick?.(choice.id)
  }

  return (
    <div>
      {readOnly ? (
        <p className="mb-4 text-sm text-text-secondary">
          <span className="font-semibold text-text">{hostName ?? 'The host'}</span> is picking the
          category. Tell them which one you want!
        </p>
      ) : (
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-text-secondary">
          {MAX_SELECTED_CATEGORIES === 1
            ? 'Pick a category'
            : `Pick up to ${MAX_SELECTED_CATEGORIES} categories (${selectedCategoryIds.length}/${MAX_SELECTED_CATEGORIES} selected)`}
        </p>
        <button
          type="button"
          onClick={handleRandom}
          className={`flex-shrink-0 rounded-full border border-border-strong px-3 py-1.5 text-xs font-semibold text-text-secondary transition hover:border-primary hover:text-primary ${isLight ? 'bg-surface' : ''}`}
        >
          🎲 Random
        </button>
      </div>
      )}
      <div className="-mx-2">
        {totalPages > 1 ? (
          <SwipeCarousel
            canGoPrev={page > 0}
            canGoNext={page < totalPages - 1}
            onCommitPrev={() => goToPage(page - 1)}
            onCommitNext={() => goToPage(page + 1)}
            renderPrev={() => (page > 0 ? renderPageGrid(page - 1) : null)}
            renderCurrent={() => renderPageGrid(page)}
            renderNext={() => (page < totalPages - 1 ? renderPageGrid(page + 1) : null)}
          />
        ) : (
          renderPageGrid(page)
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-4">
          {/* Touch devices already have swipe (see SwipeCarousel above) and
              get the dots as a position indicator; mouse/keyboard devices
              have no gesture to reach for, so they get the arrows back
              instead - see useIsTouchDevice.ts. */}
          {!isTouchDevice && (
            <button
              type="button"
              disabled={page === 0}
              onClick={() => goToPage(page - 1)}
              aria-label="Previous categories"
              className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border border-border-strong text-text-secondary transition hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-30 ${isLight ? 'bg-surface' : ''}`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          )}

          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-text-secondary">
              {page + 1} / {totalPages}
            </span>
            {isTouchDevice && (
              <div className="flex gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goToPage(i)}
                    aria-label={`Go to page ${i + 1}`}
                    className={`h-1.5 w-1.5 rounded-full transition ${i === page ? 'bg-cyan' : 'bg-border-strong'}`}
                  />
                ))}
              </div>
            )}
          </div>

          {!isTouchDevice && (
            <button
              type="button"
              disabled={page === totalPages - 1}
              onClick={() => goToPage(page + 1)}
              aria-label="Next categories"
              className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border border-border-strong text-text-secondary transition hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-30 ${isLight ? 'bg-surface' : ''}`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
