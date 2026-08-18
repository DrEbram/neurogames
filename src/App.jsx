import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import ReactionGame from "./games/ReactionGame.jsx";
import { useAuth } from "./context/AuthContext.jsx";

export default function App() {
  const { user, firebaseReady, logout } = useAuth();

  return (
    <div className="app">
      <header className="nav">
        <Link to="/" className="brand">NeuroForge</Link>
        <nav>
          <Link to="/games/reaction">Reaction Game</Link>
          {firebaseReady ? (
            user ? (
              <button onClick={logout}>Log out</button>
            ) : (
              <Link to="/login">Log in</Link>
            )
          ) : (
            <span className="badge" title="Add Firebase credentials to .env to enable accounts">
              local mode
            </span>
          )}
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/games/reaction" element={<ReactionGame />} />
        </Routes>
      </main>
    </div>
  );
}
