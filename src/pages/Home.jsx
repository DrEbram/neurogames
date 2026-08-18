import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { GAMES } from "../games/registry.js";

export default function Home() {
  const { firebaseReady } = useAuth();

  return (
    <section>
      <h1>NeuroForge</h1>
      <p>Cognitive training mini-games with score tracking.</p>

      {!firebaseReady && (
        <p className="notice">
          Running in local mode — scores save to this browser only. Add
          Firebase credentials to <code>.env</code> (see{" "}
          <code>.env.example</code>) to enable accounts and cloud-synced
          leaderboards.
        </p>
      )}

      <ul>
        {GAMES.map((game) => (
          <li key={game.id}>
            <Link to={game.route}>{game.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
