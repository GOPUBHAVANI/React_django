
import { useEffect, useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch todos on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/todos`);
        if (!res.ok) throw new Error("Failed to load todos");
        const data = await res.json();
        setTodos(data);
      } catch (e) {
        setError(e.message || "Error loading todos");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function addTodo(e) {
    e.preventDefault();
    const trimmed = task.trim();
    if (!trimmed) return;
    try {
      const res = await fetch(`${API_BASE}/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: trimmed }),
      });
      if (!res.ok) throw new Error("Failed to add todo");
      const created = await res.json();
      setTodos((prev) => [...prev, created]);
      setTask("");
    } catch (e) {
      setError(e.message || "Error adding todo");
    }
  }

  async function deleteTodo(id) {
    try {
      const res = await fetch(`${API_BASE}/todos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete todo");
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      setError(e.message || "Error deleting todo");
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="logo">✓</span>
          <h1>React + FastAPI Todo</h1>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2 className="card-title">Add a task</h2>
          <form className="form" onSubmit={addTodo}>
            <input
              className="input"
              type="text"
              placeholder="e.g., Review PR, write tests…"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button className="btn" type="submit">Add</button>
          </form>
          {error && <p className="error">{error}</p>}
        </section>

        <section className="card">
          <h2 className="card-title">Your tasks</h2>
          {loading ? (
            <p className="muted">Loading…</p>
          ) : todos.length === 0 ? (
            <p className="muted">No tasks yet. Add your first one!</p>
          ) : (
            <ul className="list">
              {todos.map((t) => (
                <li className="list-item" key={t.id}>
                  <span className="task">{t.task}</span>
                  <button className="icon-btn" title="Delete" onClick={() => deleteTodo(t.id)}>✕</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>Built with React & FastAPI • Responsive UI</p>
      </footer>
    </div>
  );
}
