import { useState } from "react";
import { Link } from "react-router";
import { formatPrice } from "../../utils/format";
import "./MyTasks.css";

function MyTasks() {
  const [tasks] = useState([]);

  return (
    <main className="container">
      <div className="my-tasks-header">
        <h1>My tasks</h1>
        <Link to="/tasks/new" className="my-tasks-new">
          + Post a task
        </Link>
      </div>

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
