import { useState } from "react";
export default function Auth({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await onAuth(mode, email, password); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <main className="auth-wrap"><form className="panel auth" onSubmit={submit}>
    <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
    <p>Manage your tasks from one simple workspace.</p>
    <label>Email<input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
    <label>Password<input type="password" required minLength="8" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" /></label>
    {error && <p className="error">{error}</p>}
    <button disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Login" : "Register"}</button>
    <p className="switch">{mode === "login" ? "New here?" : "Already registered?"} <button type="button" className="link" onClick={() => {setMode(mode === "login" ? "register" : "login"); setError("");}}>{mode === "login" ? "Create account" : "Login"}</button></p>
  </form></main>;
}
