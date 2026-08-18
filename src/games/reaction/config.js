export const STATE = {
  IDLE: "idle",
  WAITING: "waiting",
  READY: "ready",
  TOO_SOON: "too_soon",
  RESULT: "result",
};

export const MIN_DELAY_MS = 1000;
export const MAX_DELAY_MS = 4000;

export function randomDelay() {
  return MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
}

export function labelFor(state, reactionMs) {
  switch (state) {
    case STATE.IDLE:
      return "Click to start";
    case STATE.WAITING:
      return "Wait for green...";
    case STATE.READY:
      return "Click now!";
    case STATE.TOO_SOON:
      return "Too soon! Click to retry";
    case STATE.RESULT:
      return `${reactionMs} ms — click to retry`;
    default:
      return "";
  }
}

export function colorFor(state) {
  if (state === STATE.READY) return "#2e7d32";
  if (state === STATE.TOO_SOON) return "#c62828";
  return "#333";
}
