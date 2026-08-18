import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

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
        <li>
          <Link to="/games/reaction">Reaction Time Test</Link>
        </li>
      </ul>
    </section>
  );
}
