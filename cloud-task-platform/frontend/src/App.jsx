import { useState } from "react";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import { api, clearToken, getToken, setToken } from "./services/api";

export default function App() {
  const [token, setCurrentToken] = useState(getToken());
  const [email, setEmail] = useState(localStorage.getItem("user_email") || "");
  async function authenticate(mode, userEmail, password) {
    const result = mode === "register" ? await api.register(userEmail, password) : await api.login(userEmail, password);
    setToken(result.access_token); localStorage.setItem("user_email", userEmail);
    setEmail(userEmail); setCurrentToken(result.access_token);
  }
  function logout() { clearToken(); localStorage.removeItem("user_email"); setCurrentToken(null); setEmail(""); }
  return token ? <Dashboard email={email} onLogout={logout}/> : <Auth onAuth={authenticate}/>;
}
