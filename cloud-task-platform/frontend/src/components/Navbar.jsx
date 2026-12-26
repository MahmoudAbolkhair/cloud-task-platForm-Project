export default function Navbar({ email, onLogout }) {
  return <header className="navbar"><strong>☁ CloudTasks</strong><div><span>{email}</span><button className="secondary" onClick={onLogout}>Logout</button></div></header>;
}
