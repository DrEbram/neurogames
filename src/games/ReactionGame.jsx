import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { saveScore } from "../lib/scores.js";

const STATE = {
  IDLE: "idle",
  WAITING: "waiting",
  READY: "ready",
  TOO_SOON: "too_soon",
  RESULT: "result",
};

export default function ReactionGame() {
  const { user } = useAuth();
  const [state, setState] = useState(STATE.IDLE);
  const [reactionMs, setReactionMs] = useState(null);
  const [saved, setSaved] = useState(false);
  const timeoutRef = useRef(null);
  const startRef = useRef(0);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const start = useCallback(() => {
    setState(STATE.WAITING);
    setReactionMs(null);
    setSaved(false);
    const delay = 1000 + Math.random() * 3000;
    timeoutRef.current = setTimeout(() => {
      startRef.current = performance.now();
      setState(STATE.READY);
    }, delay);
  }, []);

  const handleClick = useCallback(async () => {
    if (state === STATE.IDLE || state === STATE.RESULT || state === STATE.TOO_SOON) {
      start();
      return;
    }
    if (state === STATE.WAITING) {
      clearTimeout(timeoutRef.current);
      setState(STATE.TOO_SOON);
      return;
    }
    if (state === STATE.READY) {
      const ms = Math.round(performance.now() - startRef.current);
      setReactionMs(ms);
      setState(STATE.RESULT);
      await saveScore({ game: "reaction", value: ms, userId: user?.uid });
      setSaved(true);
    }
  }, [state, start, user]);

  const label = {
    [STATE.IDLE]: "Click to start",
    [STATE.WAITING]: "Wait for green...",
    [STATE.READY]: "Click now!",
    [STATE.TOO_SOON]: "Too soon! Click to retry",
    [STATE.RESULT]: `${reactionMs} ms — click to retry`,
  }[state];

  const color = state === STATE.READY ? "#2e7d32" : state === STATE.TOO_SOON ? "#c62828" : "#333";

  return (
    <section>
      <h1>Reaction Time Test</h1>
      <p>Click the box, wait for it to turn green, then click as fast as you can.</p>
      <div
        onClick={handleClick}
        style={{
          background: color,
          color: "white",
          height: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          cursor: "pointer",
          userSelect: "none",
          fontSize: "1.25rem",
        }}
      >
        {label}
      </div>
      {state === STATE.RESULT && (
        <p>{saved ? "Score saved." : "Saving score..."}</p>
      )}
    </section>
  );
}
