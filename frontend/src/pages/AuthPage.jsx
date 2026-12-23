
import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Notice from "../components/Notice.jsx";

export default function AuthPage({ mode }) {
  const isSignup = mode === "signup";
  const { user, login, signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate to="/dashboard" replace />;

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      if (isSignup) await signup(name, email, password);
      else await login(email, password);

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-intro">
        <div className="brand brand-light">
          <span className="brand-mark">✓</span> TaskFlow
        </div>

        <div>
          <p className="eyebrow">MAKE SPACE FOR WHAT MATTERS</p>
          <h1>Small steps.<br />Big progress.</h1>
          <p className="intro-copy">
            A clear place to plan your day, keep track of your tasks, and finish what matters.
          </p>
        </div>

        <p className="intro-foot">Plan simply. Get things done.</p>
      </section>

      <section className="auth-panel">
        <form className="auth-form" onSubmit={submit}>
          <p className="eyebrow">{isSignup ? "GET STARTED" : "WELCOME BACK"}</p>
          <h2>{isSignup ? "Create your account" : "Sign in to TaskFlow"}</h2>
          <p className="muted">
            {isSignup ? "Start organizing your tasks today." : "Enter your details to continue."}
          </p>

          <Notice message={error} onClose={() => setError("")} />

          {isSignup && (
            <label>
              Full name
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                minLength="2"
                maxLength="60"
                required
                autoComplete="name"
                placeholder="Your name"
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength="8"
              required
              autoComplete={isSignup ? "new-password" : "current-password"}
              placeholder="At least 8 characters"
            />
          </label>

          <button className="primary-button full-button" disabled={busy}>
            {busy ? "Please wait…" : isSignup ? "Create account" : "Sign in"}
          </button>

          <p className="auth-switch">
            {isSignup ? "Already have an account?" : "New to TaskFlow?"}{" "}
            <Link to={isSignup ? "/login" : "/signup"}>
              {isSignup ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
