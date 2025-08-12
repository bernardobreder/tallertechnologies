import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/tasks");
      const data = await res.json();
      setTasks(data);
    } catch {
      setError("Error with loading tasks");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!title.trim()) {
      setError("Need title");
      return;
    }
    setError("");
    try {
      const res = await fetch("http://localhost:8080/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error(await res.text());
      setTitle("");
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h1> Task Manager </h1>
      <div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <button onClick={addTask}>Create</button>
      </div>
      <div>{error && <p className="error">{error}</p>}</div>
      <div>
        {loading ? (
          <p>Loading</p>
        ) : (
          <ul>
            {tasks.map((t) => (
              <li key={t.id}>
                {t.title} {t.completed ? "Completed" : ""}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
