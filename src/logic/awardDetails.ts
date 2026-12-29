import type { GameSongRecord, Player } from '../types'
import { songLabel } from './songLabel'

// The "why" under each end-of-game award card - which songs earned the
// title, and the number behind it. Built from gameSongHistory (the per-song
// snapshot applyRoundScoresIfNeeded keeps for each scored round) plus the
// same cumulative Player counters computeCumulativeTitles decides the
// titles from, so the summary line always agrees with who won.

export interface AwardDetailRow {
  label: string
  stat: string
}

export interface AwardDetail {
  playerName: string
  summary: string
  rows: AwardDetailRow[]
  // Rows left out past MAX_ROWS ("+N more").
  moreCount: number
}

const MAX_ROWS = 5

function formatNumber(n: number): string {
  return n.toFixed(1).replace(/\.0$/, '')
}

function plural(n: number, singular: string, pluralForm = `${singular}s`): string {
  return `${n} ${n === 1 ? singular : pluralForm}`
}

function capRows(rows: AwardDetailRow[]): { rows: AwardDetailRow[]; moreCount: number } {
  return { rows: rows.slice(0, MAX_ROWS), moreCount: Math.max(rows.length - MAX_ROWS, 0) }
}

export function buildAwardDetails(
  title: string,
  playerIds: string[],
  history: GameSongRecord[],
  players: Player[],
): AwardDetail[] {
  const playerById = new Map(players.map((p) => [p.id, p]))
  const nameOf = (id: string) => playerById.get(id)?.name ?? '?'
  const songName = (s: GameSongRecord) => songLabel(s).short

  return playerIds.map((playerId) => {
    const player = playerById.get(playerId)
    const ownSongs = history.filter((s) => s.playerId === playerId)
    const base = { playerName: nameOf(playerId) }

    switch (title) {
      case 'Musical Criminal':
      case 'Best Taste': {
        const count = player?.cumulativeOwnedSongCount ?? 0
        const avg = count === 0 ? 0 : (player?.cumulativeRatingSum ?? 0) / count
        const lowestFirst = title === 'Musical Criminal'
        const sorted = [...ownSongs].sort((a, b) =>
          lowestFirst ? a.avgRating - b.avgRating : b.avgRating - a.avgRating,
        )
        return {
          ...base,
          summary: `Average rating ${formatNumber(avg)}`,
          ...capRows(sorted.map((s) => ({ label: songName(s), stat: `avg ${formatNumber(s.avgRating)}` }))),
        }
      }

      case 'Master of Disguise':
      case 'Most Predictable': {
        const timesGuessed = player?.cumulativeGuessedByOthersCount ?? 0
        const sorted = [...ownSongs].sort((a, b) =>
          title === 'Master of Disguise'
            ? a.correctGuesserIds.length - b.correctGuesserIds.length
            : b.correctGuesserIds.length - a.correctGuesserIds.length,
        )
        return {
          ...base,
          summary:
            timesGuessed === 0
              ? 'Nobody guessed any of their songs'
              : `Their songs were guessed ${plural(timesGuessed, 'time')}`,
          ...capRows(
            sorted.map((s) => ({
              label: songName(s),
              stat:
                s.correctGuesserIds.length === 0
                  ? 'Nobody guessed it'
                  : `Guessed by ${s.correctGuesserIds.map(nameOf).join(', ')}`,
            })),
          ),
        }
      }

      case 'Music Mind Reader': {
        const correct = history.filter((s) => s.correctGuesserIds.includes(playerId))
        const count = player?.cumulativeCorrectGuesses ?? correct.length
        return {
          ...base,
          summary: plural(count, 'correct guess', 'correct guesses'),
          ...capRows(correct.map((s) => ({ label: songName(s), stat: `${nameOf(s.playerId)}'s song` }))),
        }
      }

      case 'Game Winner':
        return { ...base, summary: `${formatNumber(player?.totalScore ?? 0)} points`, rows: [], moreCount: 0 }

      default:
        return { ...base, summary: '', rows: [], moreCount: 0 }
    }
  })
}
