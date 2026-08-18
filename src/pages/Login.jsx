import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login, signup, firebaseReady } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  if (!firebaseReady) {
    return (
      <section>
        <h1>Accounts unavailable</h1>
        <p>
          This deployment has no Firebase project configured, so
          authentication is disabled. Add credentials to <code>.env</code>{" "}
          (see <code>.env.example</code>) to enable login.
        </p>
      </section>
    );
  }

  async function handleSubmit(e, mode) {
    e.preventDefault();
    setError("");
    try {
      if (mode === "login") await login(email, password);
      else await signup(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h1>Log in / Sign up</h1>
      <form>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="actions">
          <button onClick={(e) => handleSubmit(e, "login")}>Log in</button>
          <button onClick={(e) => handleSubmit(e, "signup")}>Sign up</button>
        </div>
        {error && <p className="error">{error}</p>}
      </form>
    </section>
  );
}
