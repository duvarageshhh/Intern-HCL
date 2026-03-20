import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://52.66.206.158:5000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchTasks = async () => {
    const res = await axios.get(`${API}/tasks`);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async () => {
    if (!title.trim()) return;

    if (editId) {
      await axios.put(`${API}/tasks/${editId}`, { title });
      setEditId(null);
    } else {
      await axios.post(`${API}/tasks`, { title });
    }

    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/tasks/${id}`);
    fetchTasks();
  };

  const editTask = (task) => {
    setTitle(task.title);
    setEditId(task._id);
  };

  return (
    <div className="app">
      <div className="card">
        <h1>✨ Task Manager</h1>
        <p className="subtitle">Stay organized. Stay productive.</p>

        <div className="input-box">
          <input
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={handleSubmit}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <div className="task-list">
          {tasks.map((task) => (
            <div className="task" key={task._id}>
              <span>{task.title}</span>
              <div className="actions">
                <button onClick={() => editTask(task)}>✏️</button>
                <button onClick={() => deleteTask(task._id)}>❌</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
