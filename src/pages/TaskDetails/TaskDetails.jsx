import { useState } from "react";
import { Link } from "react-router";
import { formatPrice, formatTime } from "../../utils/format";
import "./TaskDetails.css";

function TaskDetails() {
  const [task] = useState(null);

  if (!task) {
    return (
      <main className="container">
        <p className="muted">Task not found.</p>
        <Link to="/tasks">Back to tasks</Link>
      </main>
    );
  }

  return (
    <main className="container task-details">
      <span className="task-details-category">{task.category.name}</span>
      <h1>{task.title}</h1>
      <p className="task-details-status">{task.status}</p>

      <section className="task-details-info">
        <p className="task-details-price">
          {formatPrice(task.price, task.paymentType)}
        </p>
        <p>Estimated time: {formatTime(task.estimatedTime)}</p>
        <p>Helpers needed: {task.workersNeeded}</p>
        <p>Area: {task.area}</p>
        {task.scheduledFor && (
          <p>When: {new Date(task.scheduledFor).toLocaleString()}</p>
        )}
        {task.deadline && (
          <p>Deadline: {new Date(task.deadline).toLocaleDateString()}</p>
        )}
      </section>

      <section>
        <h2>Description</h2>
        <p>{task.description}</p>
      </section>

      <section className="task-details-owner">
        <h2>Posted by</h2>
        <Link to={`/profile/${task.owner._id}`}>{task.owner.username}</Link>
        {task.owner.accountType === "company" && (
          <span className="task-details-badge">Company</span>
        )}
        <p className="muted">
          Rating: {task.owner.ratingAvg} ({task.owner.ratingCount} reviews)
        </p>
      </section>
    </main>
  );
}

export default TaskDetails;
