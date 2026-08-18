import reaction from "./reaction/index.js";

// Every game adds itself here once. Nav, routing, and the spaced-repetition
// engine all read from this list instead of hardcoding game names, so a new
// game is wired in everywhere the moment it's added to this array.
export const GAMES = [reaction];

export function getGame(id) {
  return GAMES.find((g) => g.id === id);
}
