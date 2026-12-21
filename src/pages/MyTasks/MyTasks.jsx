import { useEffect, useState } from "react";
import { Link } from "react-router";
import * as taskService from "../../services/taskService";
import { formatPrice } from "../../utils/format";
import "./MyTasks.css";

function MyTasks({ user }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    async function loadMyTasks() {
      try {
        const data = await taskService.mine();
        setTasks(data);
      } catch (err) {
        setError(err.response?.data?.err || "Could not load your tasks.");
      } finally {
        setLoading(false);
      }
    }

    loadMyTasks();
  }, [user]);

  if (!user) {
    return (
      <main className="container">
        <p className="muted">
          Please <Link to="/sign-in">sign in</Link> to see your tasks.
        </p>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="container">
        <p className="muted">Loading...</p>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="my-tasks-header">
        <h1>My tasks</h1>
        <Link to="/tasks/new" className="my-tasks-new">
          + Post a task
        </Link>
      </div>

      {error && <p className="error">{error}</p>}

      {tasks.length === 0 ? (
        <p className="muted">You haven't posted any tasks yet.</p>
      ) : (
        <ul className="my-tasks-list">
          {tasks.map((task) => (
            <li key={task._id} className="my-tasks-item">
              <div>
                <Link to={`/tasks/${task._id}`} className="my-tasks-title">
                  {task.title}
                </Link>
                <p className="muted">
                  {formatPrice(task.price, task.paymentType)}
                </p>
              </div>

              <span className={`my-tasks-status status-${task.status}`}>
                {task.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default MyTasks;
