import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import { api, clearToken } from "../services/api";

export default function Dashboard({ email, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  async function load() { try { setTasks(await api.tasks()); } catch (e) { setError(e.message); } }
  useEffect(() => { load(); }, []);
  async function add(e) {
    e.preventDefault(); setError("");
    try { await api.createTask(title, description); setTitle(""); setDescription(""); await load(); }
    catch (e) { setError(e.message); }
  }
  async function toggle(task) {
    try { await api.updateTask(task.id, { completed: !task.completed }); await load(); }
    catch (e) { setError(e.message); }
  }
  async function remove(id) {
    try { await api.deleteTask(id); await load(); }
    catch (e) { setError(e.message); }
  }
  return <><Navbar email={email} onLogout={onLogout}/><main className="dashboard">
    <div className="heading"><div><h1>Your tasks</h1><p>Plan it. Track it. Get it done.</p></div><span className="count">{tasks.length} tasks</span></div>
    <form className="panel add-form" onSubmit={add}>
      <h2>Add a task</h2><input required maxLength="200" value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title"/>
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description (optional)"/>
      <button>Add task</button>
    </form>
    {error && <p className="error">{error}</p>}
    <section className="task-list">{tasks.length ? tasks.map(t => <TaskCard key={t.id} task={t} onToggle={toggle} onDelete={remove}/>) : <div className="empty">No tasks yet. Add your first task above.</div>}</section>
  </main></>;
}
