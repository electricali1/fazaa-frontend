import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import * as taskService from "../../services/taskService";
import { formatPrice, formatTime } from "../../utils/format";
import "./TaskDetails.css";

function TaskDetails({ user }) {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTask() {
      try {
        const data = await taskService.show(taskId);
        setTask(data);
      } catch (err) {
        setError(err.response?.data?.err || "Could not load the task.");
      } finally {
        setLoading(false);
      }
    }

    loadTask();
  }, [taskId]);

  async function handleDelete() {
    if (!window.confirm("Delete this task?")) return;

    try {
      await taskService.deleteTask(taskId);
      navigate("/my-tasks");
    } catch (err) {
      setError(err.response?.data?.err || "Could not delete the task.");
    }
  }

  async function handleMarkDone() {
    try {
      const updated = await taskService.markDone(taskId);
      setTask({ ...task, status: updated.status });
    } catch (err) {
      setError(err.response?.data?.err || "Could not update the task.");
    }
  }

  if (loading) {
    return (
      <main className="container">
        <p className="muted">Loading...</p>
      </main>
    );
  }

  if (!task) {
    return (
      <main className="container">
        <p className="muted">{error || "Task not found."}</p>
        <Link to="/tasks">Back to tasks</Link>
      </main>
    );
  }

  const isOwner = user && user._id === task.owner._id;

  return (
    <main className="container task-details">
      {error && <p className="error">{error}</p>}

      {isOwner && (
        <div className="task-details-actions">
          <Link to={`/tasks/${task._id}/edit`} className="task-details-edit">
            Edit
          </Link>
          {task.status !== "done" && (
            <button type="button" onClick={handleMarkDone}>
              Mark as done
            </button>
          )}
          <button type="button" className="task-details-delete" onClick={handleDelete}>
            Delete
          </button>
        </div>
      )}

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
