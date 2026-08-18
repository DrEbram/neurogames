// Weakness x staleness scheduler: picks which game a user should be
// nudged toward next.
//
// Pure and game-agnostic on purpose — it only ever sees the registry's
// list of game ids plus a stats map, so a new game is covered
// automatically the moment it's added to games/registry.js, with no
// separate wiring here.
//
// `weaknessScore` is 0 (mastered) .. 1 (struggling) and is expected to be
// computed elsewhere from a game's own scoring data (e.g. recent
// percentile vs. personal best); this module doesn't know what a "good"
// score looks like for any given game.

const DAY_MS = 24 * 60 * 60 * 1000;

// Hard cap: no game can go longer than this without being forced to the
// front of the queue, regardless of how strong the player is at it. This
// is what actually guarantees full coverage — weakness-weighting alone
// would let a strong game starve indefinitely.
export const MAX_DAYS_UNTOUCHED = 7;

/**
 * @param {Array<{id: string}>} games - e.g. GAMES from games/registry.js
 * @param {Record<string, {lastPlayedAt: number | null, weaknessScore: number}>} stats
 *   Missing entries are treated as never-played (max staleness, neutral weakness).
 * @param {number} [now]
 * @returns {{game: {id: string}, priority: number, overdue: boolean} | null}
 */
export function pickNextGame(games, stats, now = Date.now()) {
  if (games.length === 0) return null;

  const scored = games.map((game) => {
    const s = stats[game.id] ?? { lastPlayedAt: null, weaknessScore: 0.5 };
    const daysSince = s.lastPlayedAt == null ? Infinity : (now - s.lastPlayedAt) / DAY_MS;
    const staleness = Math.min(daysSince / MAX_DAYS_UNTOUCHED, 1);
    const overdue = daysSince >= MAX_DAYS_UNTOUCHED;

    // Overdue games always outrank non-overdue ones (the +1), then rank
    // among themselves by weakness. Non-overdue games rank by a blend
    // weighted toward weakness but still responsive to staleness.
    const priority = overdue
      ? 1 + s.weaknessScore
      : s.weaknessScore * 0.6 + staleness * 0.4;

    return { game, priority, overdue };
  });

  scored.sort((a, b) => b.priority - a.priority);
  return scored[0];
}

/**
 * Full ranking (most due first), for building a notification queue or a
 * "practice these next" list instead of just the single top pick.
 */
export function rankGames(games, stats, now = Date.now()) {
  const results = [];
  for (const game of games) {
    const pick = pickNextGame([game], stats, now);
    if (pick) results.push(pick);
  }
  return results.sort((a, b) => b.priority - a.priority);
}
