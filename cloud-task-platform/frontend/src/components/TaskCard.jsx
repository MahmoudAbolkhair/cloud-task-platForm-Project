export default function TaskCard({ task, onToggle, onDelete }) {
  return <article className={`task ${task.completed ? "done" : ""}`}>
    <label><input type="checkbox" checked={task.completed} onChange={() => onToggle(task)} /><span><b>{task.title}</b>{task.description && <small>{task.description}</small>}</span></label>
    <button className="danger" onClick={() => onDelete(task.id)}>Delete</button>
  </article>;
}
