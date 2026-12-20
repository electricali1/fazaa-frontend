import { useEffect, useState } from "react";
import TaskCard from "../../components/TaskCard";
import * as taskService from "../../services/taskService";
import "./TaskList.css";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await taskService.index();
        setTasks(data);
      } catch (err) {
        setError(err.response?.data?.err || "Could not load tasks.");
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  return (
    <main className="container">
      <h1>Tasks</h1>

      {loading ? (
        <p className="muted">Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : tasks.length === 0 ? (
        <p className="muted">No tasks found.</p>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </div>
      )}
    </main>
  );
}

export default TaskList;
