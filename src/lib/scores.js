import { addDoc, collection, getDocs, orderBy, query, limit, where } from "firebase/firestore";
import { db, firebaseReady } from "./firebase";

const LOCAL_KEY = "neuroforge_local_scores";

function readLocalScores() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY)) ?? [];
  } catch {
    return [];
  }
}

function writeLocalScore(entry) {
  const scores = readLocalScores();
  scores.push(entry);
  localStorage.setItem(LOCAL_KEY, JSON.stringify(scores));
}

// Saves to Firestore when a project is configured, otherwise falls back
// to localStorage so the game is fully playable without Firebase set up.
export async function saveScore({ game, value, userId }) {
  const entry = { game, value, userId: userId ?? "anonymous", createdAt: Date.now() };

  if (!firebaseReady) {
    writeLocalScore(entry);
    return { local: true };
  }

  await addDoc(collection(db, "scores"), entry);
  return { local: false };
}

export async function fetchTopScores(game, count = 10) {
  if (!firebaseReady) {
    return readLocalScores()
      .filter((s) => s.game === game)
      .sort((a, b) => a.value - b.value)
      .slice(0, count);
  }

  const q = query(
    collection(db, "scores"),
    where("game", "==", game),
    orderBy("value", "asc"),
    limit(count)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data());
}
