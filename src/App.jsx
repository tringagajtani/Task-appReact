import { useState, useEffect } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./services/taskService.js";
import TaskItem from "./components/TaskItem.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const task = await createTask(newTitle.trim());
      setTasks((prev) => [...prev, task]);
      setNewTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(task) {
    try {
      const updated = await updateTask(task.id, { done: !task.done });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const tasksLeft = tasks.filter((t) => !t.done).length;

  return (
    <div className="app">
      <h1>TaskFlow</h1>
      <p className="counter">{tasksLeft} tasks left</p>

      <form onSubmit={handleAdd}>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New task..."
        />
        <button type="submit">Add</button>
      </form>

      {loading && <p>Duke ngarkuar...</p>}
      {error && <p className="error">Gabim: {error}</p>}
      {!loading && !error && tasks.length === 0 && <p>S'ka asnjë task.</p>}

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}