# NeuroForge

Cognitive-training mini-games with optional Firebase-backed accounts and
score sync.

## Status

This is an early scaffold: a Vite + React app with one playable game
(reaction time test) and Firebase integration points wired in but not
yet configured against a live project.

**No Firebase project is required to run or develop this app.** When
`.env` has no Firebase config, the app runs in "local mode": auth is
disabled and scores save to `localStorage` instead of Firestore. This
keeps Firebase credentials from being a blocker for scaffolding,
building games, or testing UI — accounts and cloud sync are purely
additive once a project is connected.

## Getting started

```bash
npm install
npm run dev
```

## Connecting Firebase (optional)

1. Create a project at https://console.firebase.google.com
2. Enable **Authentication** (Email/Password) and **Firestore**.
3. Copy `.env.example` to `.env` and fill in the config values from
   Project settings > General > Your apps > SDK setup and configuration.
4. Restart `npm run dev`. The "local mode" badge disappears and
   login/signup + cloud-synced scores become available.

## Project structure

- `src/lib/firebase.js` — Firebase init; exports `firebaseReady` so the
  rest of the app can detect local-mode vs. connected.
- `src/lib/scores.js` — score persistence, Firestore when connected,
  `localStorage` fallback otherwise.
- `src/context/AuthContext.jsx` — auth state + login/signup/logout.
- `src/games/` — individual mini-games.
