import { useEffect, useRef, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { NowPlayingPlayer } from '../components/NowPlayingPlayer'
import { SaveSongButton } from '../components/SaveSongButton'
import { SongCard } from '../components/SongCard'
import { SwipeCarousel } from '../components/SwipeCarousel'
import { hasCascadeRoom } from '../logic/ratingCascade'
import { songLabel } from '../logic/songLabel'
import { useIsTouchDevice } from '../logic/useIsTouchDevice'
import { getCurrentRoundSongs, useGameStore } from '../state/gameStore'
import { useThemeStore } from '../state/themeStore'
import type { Player, Song } from '../types'

interface Answer {
  guessedPlayerId: string | null
  rating: number | null
}

interface AnswerFormProps {
  isOwnSong: boolean
  visiblePlayers: Player[]
  assignedElsewhere: Map<string, string>
  ratingScale: number[]
  // "Triple Down" (CLAUDE.md): value -> already taken by another of my
  // songs in this category? Absent = free. true = taken but pickable (will
  // cascade the holder down). false = taken with no room to cascade into -
  // genuinely blocked.
  takenRatings: Map<number, boolean>
  initialAnswer: Answer | undefined
  onSubmit: (guessedPlayerId: string, rating: number | null) => void
}

// Confirmation flash + a quick pop stay visible on the button after a
// submit/update - the view no longer jumps away the moment you're done
// (see the comment on handleSubmit), so there's time to actually notice it.
const SAVED_FLASH_MS = 1400
const SAVED_POP_MS = 180
// From the wrap-up overview only: how long the "✓ Saved" state shows
// before automatically returning to the overview table.
const RETURN_TO_OVERVIEW_DELAY_MS = 1000

// Keyed by `song.id` from the parent, so React remounts this (and resets
// guessedPlayerId/rating from initialAnswer) whenever the song changes.
function AnswerForm({
  isOwnSong,
  visiblePlayers,
  assignedElsewhere,
  ratingScale,
  takenRatings,
  initialAnswer,
  onSubmit,
}: AnswerFormProps) {
  const isLight = useThemeStore((s) => s.resolvedTheme === 'light')
  const [guessedPlayerId, setGuessedPlayerId] = useState(initialAnswer?.guessedPlayerId ?? null)
  const [rating, setRating] = useState(initialAnswer?.rating ?? null)
  const [justSaved, setJustSaved] = useState(false)
  const [popped, setPopped] = useState(false)
  const savedTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const popTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (savedTimeoutRef.current) clearTimeout(savedTimeoutRef.current)
      if (popTimeoutRef.current) clearTimeout(popTimeoutRef.current)
    }
  }, [])

  const maxRating = ratingScale.length > 0 ? ratingScale[ratingScale.length - 1] : 0
  // Blocked only when taken AND there's no room to cascade into - a taken-
  // but-cascadable value still counts as available to pick.
  const ratingAvailable = ratingScale.some((v) => takenRatings.get(v) !== false)

  function handleSubmitClick() {
    if (!guessedPlayerId || (ratingAvailable && rating === null)) return
    onSubmit(guessedPlayerId, rating)
    setJustSaved(true)
    setPopped(true)
    if (savedTimeoutRef.current) clearTimeout(savedTimeoutRef.current)
    savedTimeoutRef.current = setTimeout(() => setJustSaved(false), SAVED_FLASH_MS)
    if (popTimeoutRef.current) clearTimeout(popTimeoutRef.current)
    popTimeoutRef.current = setTimeout(() => setPopped(false), SAVED_POP_MS)
  }

  return (
    <>
      {isOwnSong ? (
        <div className="mb-6 rounded-xl border border-border bg-surface-muted px-4 py-4 text-center text-text-secondary">
          This is your own song — you don't guess or rate it.
        </div>
      ) : (
        <>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-text-secondary">
            Whose song is it?
          </h2>
          <div className="mb-6 flex flex-wrap gap-2">
            {visiblePlayers.map((p) => {
              const assignedTo = assignedElsewhere.get(p.id)
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setGuessedPlayerId(p.id)}
                  className={`flex max-w-full items-baseline gap-1 rounded-full border px-3 py-1.5 text-sm transition ${
                    guessedPlayerId === p.id
                      ? isLight
                        ? 'border-primary bg-primary-soft text-primary'
                        : 'border-success bg-success/20 text-success'
                      : 'border-border-strong text-text-secondary hover:border-border-strong'
                  }`}
                >
                  <span className="max-w-[9rem] flex-shrink-0 truncate">{p.name}</span>
                  {assignedTo && (
                    <span className="min-w-0 truncate text-xs text-text-muted">· {assignedTo}</span>
                  )}
                </button>
              )
            })}
          </div>

          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-text-secondary">
            Rating (0–{maxRating})
          </h2>
          {takenRatings.size > 0 && (
            <p className="mb-2 text-xs text-text-muted">
              <span className="text-cyan">Dashed, cyan</span> numbers are already used on another of
              your songs — pick one to bump it down a notch.
            </p>
          )}
          {!ratingAvailable && (
            <p className="mb-2 text-xs text-text-muted">
              You've already used every rating on other songs in this category - this one won't get a
              score from you.
            </p>
          )}
          <div className="mb-6 flex flex-wrap gap-2">
            {ratingScale.map((value) => {
              const cascadeInfo = takenRatings.get(value)
              const isTaken = cascadeInfo !== undefined
              const blocked = cascadeInfo === false
              return (
                <button
                  key={value}
                  type="button"
                  disabled={blocked}
                  onClick={() => setRating(value)}
                  title={isTaken && !blocked ? 'Already used on another song - picks it up from there' : undefined}
                  className={`h-10 w-10 rounded-full border text-sm font-semibold transition ${
                    rating === value
                      ? 'border-rating bg-rating-soft text-rating'
                      : blocked
                        ? 'border-disabled-border text-disabled-text'
                        : isTaken
                          ? 'border-dashed border-cyan bg-cyan/10 text-cyan hover:border-cyan'
                          : 'border-border-strong text-text-secondary hover:border-border-strong'
                  }`}
                >
                  {value}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            disabled={!guessedPlayerId || (ratingAvailable && rating === null)}
            onClick={handleSubmitClick}
            className={`mb-6 w-full transform-gpu rounded-lg border px-4 py-2 font-semibold transition-all duration-150 disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled-bg disabled:text-disabled-text ${
              popped ? 'scale-105' : 'scale-100'
            } ${
              justSaved
                ? 'border-success bg-success/20 text-success'
                : 'border-primary bg-primary text-text-on-primary hover:bg-primary-hover active:bg-primary-active'
            }`}
          >
            {justSaved ? '✓ Saved' : initialAnswer ? 'Update Answer' : 'Submit'}
          </button>
        </>
      )}
    </>
  )
}

export function GuessAndRate() {
  const isTouchDevice = useIsTouchDevice()
  const songs = useGameStore(useShallow(getCurrentRoundSongs))
  const currentSongIndex = useGameStore((s) => s.currentSongIndex)
  const roundMode = useGameStore((s) => s.roundMode)
  const shortModeCapSeconds = useGameStore((s) => s.shortModeCapSeconds)
  const remotePlayEnabled = useGameStore((s) => s.remotePlayEnabled)
  const roundPlaythroughDone = useGameStore((s) => s.roundPlaythroughDone)
  const localPlayerId = useGameStore((s) => s.localPlayerId)
  const hostId = useGameStore((s) => s.hostId)
  const players = useGameStore((s) => s.players)
  const guesses = useGameStore((s) => s.guesses)
  const ratings = useGameStore((s) => s.ratings)
  const confirmedPlayerIds = useGameStore((s) => s.confirmedPlayerIds)
  const submitGuess = useGameStore((s) => s.submitGuess)
  const clearGuess = useGameStore((s) => s.clearGuess)
  const submitRating = useGameStore((s) => s.submitRating)
  const devSubmitGuessAs = useGameStore((s) => s.devSubmitGuessAs)
  const devSubmitRatingAs = useGameStore((s) => s.devSubmitRatingAs)
  const advanceGroup = useGameStore((s) => s.advanceGroup)
  const confirmFinalAnswers = useGameStore((s) => s.confirmFinalAnswers)
  const finishRound = useGameStore((s) => s.finishRound)

  const isHost = localPlayerId !== null && localPlayerId === hostId
  const hostPlayer = players.find((p) => p.id === hostId)
  const currentSong: Song | undefined = songs[currentSongIndex]

  // A song is "done for me" the moment I have a guess for it - the rating is
  // submitted together with the guess (or wasn't required), so a guess
  // always means a complete answer. Own songs never need answering.
  function isDoneForMe(s: Song): boolean {
    if (s.playerId === localPlayerId) return true
    return guesses.some((g) => g.songId === s.id && g.guesserId === localPlayerId)
  }
  function answeredComplete(s: Song): boolean {
    const required = players.filter((p) => p.id !== s.playerId)
    const answered = new Set(guesses.filter((g) => g.songId === s.id).map((g) => g.guesserId))
    return required.every((p) => answered.has(p.id))
  }

  // Which song this device is looking at. Follows the group's position only
  // while the player is caught up AND finished with the song they were on;
  // otherwise it sticks so they can keep working while the music moves on.
  const [viewIndex, setViewIndex] = useState(currentSongIndex)
  const wasTrackingRef = useRef(currentSongIndex)
  useEffect(() => {
    const previouslyTracked = wasTrackingRef.current
    wasTrackingRef.current = currentSongIndex
    setViewIndex((v) => {
      if (v !== previouslyTracked) return v
      const songThere = songs[v]
      if (songThere && !isDoneForMe(songThere)) return v
      return currentSongIndex
    })
    // isDoneForMe/songs are read fresh each run; only the index change matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSongIndex])

  // When the round finishes playing through, everyone lands on the overview
  // card (not straight into editing a song) - see wrapUpEditing below.
  const [wrapUpEditing, setWrapUpEditing] = useState(false)
  useEffect(() => {
    if (roundPlaythroughDone) setWrapUpEditing(false)
  }, [roundPlaythroughDone])

  // After submitting an answer from the overview, briefly show the "Saved"
  // confirmation on the button, then return to the overview automatically -
  // no need to hunt for the "Back to overview" button. Cleared if the
  // player navigates away (Prev/Next, another row, the button itself)
  // before it fires, so it can't yank them back out of a song they're now
  // actively looking at.
  const returnToOverviewRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  function clearReturnToOverview() {
    if (returnToOverviewRef.current !== null) {
      clearTimeout(returnToOverviewRef.current)
      returnToOverviewRef.current = null
    }
  }
  useEffect(() => clearReturnToOverview, [])

  // ---- Host-only: the single driver of group song progression ----
  const advancedForRef = useRef(-1)
  function doAdvance() {
    if (advancedForRef.current === currentSongIndex || roundPlaythroughDone) return
    advancedForRef.current = currentSongIndex
    advanceGroup()
  }
  // Timer mode: the song always plays for exactly shortModeCapSeconds,
  // whether or not everyone has answered - only a natural end (a shorter
  // video) or the host skipping cuts it off sooner. A current song with no
  // video can't be timed by the player, so a wall clock stands in.
  useEffect(() => {
    if (!isHost || roundPlaythroughDone || roundMode !== 'timer') return
    if (currentSong?.youtubeVideoId) return
    const cap = setTimeout(() => doAdvance(), shortModeCapSeconds * 1000)
    return () => clearTimeout(cap)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isHost,
    roundMode,
    roundPlaythroughDone,
    currentSongIndex,
    currentSong?.youtubeVideoId,
    shortModeCapSeconds,
  ])

  // "When Ready" mode ("auto"): skips the timer/full-song wait entirely and moves
  // on the instant everyone required has answered - re-checked every time a
  // guess syncs in from any player, live. Natural song-end (onEnded) and the
  // host's manual "Skip song" stay available underneath as fallbacks (e.g. a
  // videoless song, or someone who never answers), same as every other mode.
  useEffect(() => {
    if (!isHost || roundPlaythroughDone || roundMode !== 'auto') return
    if (currentSong && answeredComplete(currentSong)) doAdvance()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHost, roundMode, roundPlaythroughDone, currentSongIndex, currentSong?.id, guesses, players])

  // Browse the round's songs with a simple prev/next stepper. Neither button
  // moves the group - during play you can only step back as far as the song
  // that's currently playing; once the round has played through you can
  // range over every song to finish up.
  const maxReachableIndex = roundPlaythroughDone ? songs.length - 1 : currentSongIndex
  function goPrev() {
    clearReturnToOverview()
    setViewIndex((i) => Math.max(i - 1, 0))
  }
  function goNext() {
    clearReturnToOverview()
    setViewIndex((i) => Math.min(i + 1, maxReachableIndex))
  }
  function goToIndex(i: number) {
    if (i > maxReachableIndex) return
    clearReturnToOverview()
    setViewIndex(i)
  }
  // Builds the SongCard props for an arbitrary song index (not just the one
  // currently viewed) - SwipeCarousel needs the prev/next song's own card
  // rendered too, each with its own needsAnswer state, so it can peek them
  // in mid-drag. Returns null past either end of the song list.
  function songCardPropsFor(i: number) {
    const s = songs[i]
    if (!s) return null
    const isOwn = s.playerId === localPlayerId
    return {
      title: s.title,
      artist: s.artist,
      youtubeTitle: s.youtubeTitle,
      index: i,
      total: songs.length,
      needsAnswer: !isOwn && !isDoneForMe(s),
      action: <SaveSongButton song={s} />,
    }
  }
  // Shared by both places SongCard is rendered (mid-round and the wrap-up
  // edit view) - a single carousel definition, swapped in via {songCarousel}
  // below. canGoNext is capped at maxReachableIndex (not just songs.length)
  // so dragging past the song currently playing never peeks at - or lands
  // on - one that hasn't happened yet, same guard the old Next button had.
  const songCarousel = (
    <SwipeCarousel
      canGoPrev={viewIndex > 0}
      canGoNext={viewIndex < maxReachableIndex}
      onCommitPrev={goPrev}
      onCommitNext={goNext}
      renderPrev={() => {
        const p = songCardPropsFor(viewIndex - 1)
        return p && <SongCard {...p} />
      }}
      renderCurrent={() => {
        const p = songCardPropsFor(viewIndex)
        return p && <SongCard {...p} />
      }}
      renderNext={() => {
        const p = songCardPropsFor(viewIndex + 1)
        return p && <SongCard {...p} />
      }}
    />
  )
  // On a touch device, dots replace Prev/Next entirely (per host feedback,
  // once swipe covered the same ground) - one per song, filled for the one
  // being viewed, dimmed and unclickable past maxReachableIndex just like
  // the old Next button was disabled there. On a mouse/keyboard device
  // (no swipe gesture available), Prev/Next buttons come back instead - see
  // useIsTouchDevice.ts.
  const songNavControls = isTouchDevice ? (
    <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
      {songs.map((_, i) => {
        const reachable = i <= maxReachableIndex
        return (
          <button
            key={i}
            type="button"
            disabled={!reachable}
            aria-label={`Song ${i + 1}`}
            onClick={() => goToIndex(i)}
            className={`h-2 w-2 rounded-full transition ${
              i === viewIndex ? 'bg-primary' : reachable ? 'bg-border-strong' : 'bg-border-strong/30'
            }`}
          />
        )
      })}
    </div>
  ) : (
    <div className="mb-6 flex items-stretch gap-2">
      <button
        type="button"
        disabled={viewIndex === 0}
        onClick={goPrev}
        className="flex-1 rounded-xl border-2 border-border-strong px-3 py-3.5 text-sm font-semibold text-text-secondary transition hover:border-text-secondary hover:text-text disabled:cursor-not-allowed disabled:opacity-30"
      >
        ← Previous
      </button>
      <span className="flex-shrink-0 self-center text-xs text-text-muted">
        {viewIndex + 1}/{songs.length}
      </span>
      <button
        type="button"
        disabled={viewIndex >= maxReachableIndex}
        onClick={goNext}
        className="flex-1 rounded-xl border-2 border-border-strong px-3 py-3.5 text-sm font-semibold text-text-secondary transition hover:border-text-secondary hover:text-text disabled:cursor-not-allowed disabled:opacity-30"
      >
        Next →
      </button>
    </div>
  )

  if (!localPlayerId || songs.length === 0) {
    return (
      <div className="mx-auto max-w-md px-6 py-8 text-text-secondary">
        No songs — go back to the Lobby.
      </div>
    )
  }

  const song = songs[viewIndex] ?? songs[0]
  const isOwnSong = song.playerId === localPlayerId
  const isViewingCurrent = viewIndex === currentSongIndex
  const categorySongs = songs.filter((s) => s.categoryId === song.categoryId)
  const maxRating = Math.max(10, categorySongs.length - 2)
  const ratingScale = Array.from({ length: maxRating + 1 }, (_, i) => i)

  // How many players have weighed in on the song currently being viewed.
  const requiredResponders = players.filter((p) => p.id !== song.playerId)
  const answeredIds = new Set(guesses.filter((g) => g.songId === song.id).map((g) => g.guesserId))
  const answeredCount = requiredResponders.filter((p) => answeredIds.has(p.id)).length

  const visiblePlayers = players.filter((p) => p.id !== localPlayerId)

  const assignedElsewhere = new Map<string, string>()
  for (const g of guesses) {
    if (g.guesserId !== localPlayerId || g.songId === song.id) continue
    const assignedSong = categorySongs.find((s) => s.id === g.songId)
    if (assignedSong) assignedElsewhere.set(g.guessedPlayerId, songLabel(assignedSong).short)
  }

  const existingGuess = guesses.find((g) => g.songId === song.id && g.guesserId === localPlayerId)
  const existingRating = ratings.find((r) => r.songId === song.id && r.raterId === localPlayerId)
  // A guess can get cleared out from under a rating - guessing the same
  // player for two songs clears the earlier guess (see the conflict check
  // in handleSubmit) so a rating can survive alone. Keying this on "either
  // exists" (not just the guess) means that surviving rating still shows
  // pre-selected when the player comes back to fix the guess, instead of
  // silently reverting to unrated.
  const initialAnswer =
    existingGuess || existingRating
      ? { guessedPlayerId: existingGuess?.guessedPlayerId ?? null, rating: existingRating?.value ?? null }
      : undefined

  // "Triple Down" (see CLAUDE.md): a rating value already used on another of
  // my songs in this category isn't blocked outright - picking it bumps
  // that song (and any more, contiguously, below it) down by one each,
  // stopping at the first free value. Map each already-used value to
  // whether there's room below it to absorb that shift; a value with no
  // gap between it and 0 truly can't be picked (nowhere to push the lowest
  // holder) and stays disabled.
  const categoryValueToSongId = new Map<number, string>()
  for (const r of ratings) {
    if (r.raterId !== localPlayerId || r.songId === song.id) continue
    if (!categorySongs.some((s) => s.id === r.songId)) continue
    categoryValueToSongId.set(r.value, r.songId)
  }
  const takenRatings = new Map<number, boolean>()
  for (const value of categoryValueToSongId.keys()) {
    takenRatings.set(value, hasCascadeRoom(categoryValueToSongId, value))
  }

  const hasConfirmed = confirmedPlayerIds.includes(localPlayerId)
  const allConfirmed = players.length > 0 && confirmedPlayerIds.length >= players.length
  const myUnanswered = songs.filter((s) => s.playerId !== localPlayerId && !isDoneForMe(s)).length

  function openSongInOverview(index: number) {
    clearReturnToOverview()
    setViewIndex(index)
    setWrapUpEditing(true)
  }

  function closeOverviewEditing() {
    clearReturnToOverview()
    setWrapUpEditing(false)
  }

  function handleSubmit(guessedPlayerId: string, rating: number | null) {
    const conflictSong = categorySongs.find(
      (s) =>
        s.id !== song.id &&
        guesses.some((g) => g.songId === s.id && g.guesserId === localPlayerId && g.guessedPlayerId === guessedPlayerId)
    )
    if (conflictSong) clearGuess(conflictSong.id)
    submitGuess(song.id, guessedPlayerId)
    if (rating !== null) submitRating(song.id, rating)
    if (roundPlaythroughDone) {
      // Editing from the overview: let the "Saved" confirmation show for a
      // moment, then return there automatically - the overview IS the
      // place to pick the next thing to fix, no need to hunt for a button.
      clearReturnToOverview()
      returnToOverviewRef.current = setTimeout(() => {
        returnToOverviewRef.current = null
        setWrapUpEditing(false)
      }, RETURN_TO_OVERVIEW_DELAY_MS)
    }
    // Mid-round: stay put rather than jumping back to the current song -
    // reviewing/fixing several earlier answers in a row shouldn't mean
    // re-navigating back to where you were after every single one. Once a
    // song you were stuck on is done, the viewIndex-follow effect above
    // will pick you back up automatically next time the group advances.
  }

  function handleDevAutofillRest() {
    const missing = requiredResponders.filter((p) => !answeredIds.has(p.id))
    missing.forEach((player, i) => {
      const usedGuesses = new Set(
        guesses
          .filter((g) => g.guesserId === player.id && categorySongs.some((s) => s.id === g.songId))
          .map((g) => g.guessedPlayerId)
      )
      const candidates = players.filter((p) => p.id !== player.id && !usedGuesses.has(p.id))
      const guessedPlayerId = (candidates[i % candidates.length] ?? players.find((p) => p.id !== player.id))?.id
      if (!guessedPlayerId) return
      devSubmitGuessAs(player.id, song.id, guessedPlayerId)

      const usedRatings = new Set(
        ratings
          .filter((r) => r.raterId === player.id && r.songId !== song.id && categorySongs.some((s) => s.id === r.songId))
          .map((r) => r.value)
      )
      const ratingValue = ratingScale.find((v) => !usedRatings.has(v))
      if (ratingValue !== undefined) devSubmitRatingAs(player.id, song.id, ratingValue)
    })
  }

  return (
    <div className="mx-auto min-h-screen max-w-md px-6 pb-12 pt-16">
      {/* Everyone gets the video so people playing remotely can follow
          along. Only the host's player drives progression (cap/ended) and
          plays with sound by default; a follower starts muted. */}
      <NowPlayingPlayer
        videoId={roundPlaythroughDone ? null : (currentSong?.youtubeVideoId ?? null)}
        capSeconds={
          isHost && roundMode === 'timer' && !roundPlaythroughDone ? shortModeCapSeconds : null
        }
        onCap={() => {
          if (isHost && roundMode === 'timer') doAdvance()
        }}
        onEnded={() => {
          if (isHost) doAdvance()
        }}
        wrapUp={roundPlaythroughDone}
        follower={!isHost}
        remotePlayEnabled={remotePlayEnabled}
      />

      {roundPlaythroughDone ? (
        wrapUpEditing ? (
          <>
            <button
              type="button"
              onClick={closeOverviewEditing}
              className="mb-4 w-full rounded-lg border border-cyan/40 bg-cyan/10 px-4 py-2 text-sm text-cyan transition hover:border-cyan"
            >
              ← Back to overview
            </button>

            <div className="mb-4">{songCarousel}</div>

            {songNavControls}

            <AnswerForm
              key={song.id}
              isOwnSong={isOwnSong}
              visiblePlayers={visiblePlayers}
              assignedElsewhere={assignedElsewhere}
              ratingScale={ratingScale}
              takenRatings={takenRatings}
              initialAnswer={initialAnswer}
              onSubmit={handleSubmit}
            />

            <p className="mb-4 text-center text-sm text-text-secondary">
              {answeredCount}/{requiredResponders.length} have answered this song
            </p>

            {!answeredComplete(song) && import.meta.env.DEV && (
              <button
                type="button"
                onClick={handleDevAutofillRest}
                className="mb-4 w-full rounded-lg border border-border-strong px-4 py-2 text-sm text-text-secondary hover:border-border-strong"
              >
                Answer for everyone else on this song (dev only, to test the flow)
              </button>
            )}
          </>
        ) : (
          <>
            <div className="mb-6 text-center">
              <h1 className="text-lg font-bold text-text">All songs played!</h1>
              <p className="mt-1 text-sm text-text-secondary">
                {myUnanswered > 0
                  ? `You still have ${myUnanswered} song${myUnanswered === 1 ? '' : 's'} to answer below.`
                  : "Check your answers below, then confirm when you're ready."}
              </p>
            </div>

            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-text-secondary">
              Your answers this round
            </h2>
            <div className="mb-6 overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-text-secondary">
                    <th className="px-3 py-2 text-left font-medium">Song</th>
                    <th className="px-3 py-2 text-left font-medium">Your guess</th>
                    <th className="px-3 py-2 text-center font-medium">Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {songs.map((s, i) => {
                    const isOwn = s.playerId === localPlayerId
                    const rowNeedsAnswer = !isOwn && !isDoneForMe(s)
                    const rowGuess = guesses.find((g) => g.songId === s.id && g.guesserId === localPlayerId)
                    const guessedPlayer = rowGuess
                      ? players.find((p) => p.id === rowGuess.guessedPlayerId)
                      : undefined
                    const rowRating = ratings.find((r) => r.songId === s.id && r.raterId === localPlayerId)
                    return (
                      <tr
                        key={s.id}
                        onClick={() => openSongInOverview(i)}
                        className={`cursor-pointer border-b border-border transition last:border-0 hover:bg-surface-muted ${
                          rowNeedsAnswer ? 'bg-pink/10' : ''
                        }`}
                      >
                        <td
                          className={`max-w-[8rem] truncate px-3 py-2 ${
                            rowNeedsAnswer ? 'font-semibold text-pink' : 'text-text'
                          }`}
                        >
                          {songLabel(s).short}
                        </td>
                        <td
                          className={`max-w-[6rem] truncate px-3 py-2 ${
                            rowNeedsAnswer ? 'font-semibold text-pink' : 'text-text-secondary'
                          }`}
                        >
                          {isOwn ? 'Your song' : (guessedPlayer?.name ?? (rowNeedsAnswer ? 'Tap to answer' : '—'))}
                        </td>
                        <td className="px-3 py-2 text-center text-text-secondary">
                          {isOwn ? '—' : (rowRating?.value ?? '—')}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              disabled={hasConfirmed}
              onClick={confirmFinalAnswers}
              className="w-full rounded-xl border border-primary bg-primary px-5 py-3 font-semibold text-text-on-primary transition hover:bg-primary-hover active:bg-primary-active disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled-bg disabled:text-disabled-text"
            >
              {hasConfirmed ? '✓ Confirmed — waiting for others' : 'Confirm final answers'}
            </button>

            <div className="mt-6 overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-text-secondary">
                    <th className="px-3 py-2 text-left font-medium">Player</th>
                    <th className="px-3 py-2 text-center font-medium">Confirmed</th>
                  </tr>
                </thead>
                <tbody>
                  {players.map((p) => (
                    <tr
                      key={p.id}
                      className={`border-b border-border last:border-0 ${
                        p.id === localPlayerId ? 'bg-success/10' : ''
                      }`}
                    >
                      <td
                        className={`max-w-[8rem] truncate px-3 py-2 ${
                          p.id === localPlayerId ? 'font-semibold text-success' : 'text-text'
                        }`}
                      >
                        {p.name}
                      </td>
                      <td className="px-3 py-2 text-center">
                        {confirmedPlayerIds.includes(p.id) ? (
                          <span className="text-success">✓</span>
                        ) : (
                          <span className="text-text-muted">·</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Only reachable once EVERY player has confirmed - the host
                doesn't get to move on while someone's guesses/ratings are
                still unsettled. No automatic timer either way: the host
                still clicks it themself once it appears. */}
            {allConfirmed && (
              <button
                type="button"
                disabled={!isHost}
                onClick={finishRound}
                className="mt-4 w-full rounded-xl border border-primary bg-primary px-5 py-3 font-semibold text-text-on-primary transition hover:bg-primary-hover active:bg-primary-active disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled-bg disabled:text-disabled-text"
              >
                {isHost ? 'See Results →' : `Waiting for ${hostPlayer?.name ?? 'the host'} to see results`}
              </button>
            )}
          </>
        )
      ) : (
        <>
          <div className="mb-6 text-center text-sm text-text-secondary">
            Now playing: <span className="font-semibold text-text">Song {currentSongIndex + 1}</span>
          </div>

          <div className="mb-4">{songCarousel}</div>

          {!isViewingCurrent && (
            <button
              type="button"
              onClick={() => setViewIndex(currentSongIndex)}
              className="mb-4 w-full rounded-lg border border-cyan/40 bg-cyan/10 px-4 py-2 text-sm text-cyan transition hover:border-cyan"
            >
              Reviewing an earlier song — jump back to the one playing now →
            </button>
          )}

          {/* Dots (touch) or Prev/Next (mouse/keyboard), right under the song
              card, so browsing back and forth to review or fix an earlier
              answer doesn't mean hunting further down the page - swipe
              (drag the card itself) works here too on a touch device. */}
          {songNavControls}

          <AnswerForm
            key={song.id}
            isOwnSong={isOwnSong}
            visiblePlayers={visiblePlayers}
            assignedElsewhere={assignedElsewhere}
            ratingScale={ratingScale}
            takenRatings={takenRatings}
            initialAnswer={initialAnswer}
            onSubmit={handleSubmit}
          />

          <p className="mb-4 text-center text-sm text-text-secondary">
            {answeredCount}/{requiredResponders.length} have answered this song
          </p>

          {!answeredComplete(song) && import.meta.env.DEV && (
            <button
              type="button"
              onClick={handleDevAutofillRest}
              className="mb-4 w-full rounded-lg border border-border-strong px-4 py-2 text-sm text-text-secondary hover:border-border-strong"
            >
              Answer for everyone else on this song (dev only, to test the flow)
            </button>
          )}

          {isHost && (
            <button
              type="button"
              onClick={doAdvance}
              className="w-full rounded-xl border border-border-strong px-5 py-3 text-sm font-semibold text-text-secondary transition hover:border-border-strong"
            >
              Skip song →
            </button>
          )}
        </>
      )}
    </div>
  )
}
