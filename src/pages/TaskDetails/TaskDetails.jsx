import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import * as taskService from "../../services/taskService";
import * as applicationService from "../../services/applicationService";
import ApplicationForm from "../../components/ApplicationForm";
import ApplicantsList from "../../components/ApplicantsList";
import ReviewForm from "../../components/ReviewForm";
import { formatPrice, formatTime, whatsappLink } from "../../utils/format";
import "./TaskDetails.css";

async function findMyApplication(taskId) {
  try {
    const applications = await applicationService.mine();
    return applications.find((a) => a.task?._id === taskId) || null;
  } catch {
    return null;
  }
}

function TaskDetails({ user }) {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [myApplication, setMyApplication] = useState(null);
  const [editingApplication, setEditingApplication] = useState(false);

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

  useEffect(() => {
    async function loadMyApplication() {
      if (!user) return;
      setMyApplication(await findMyApplication(taskId));
    }

    loadMyApplication();
  }, [user, taskId]);

  async function handleApply(applicationData) {
    await applicationService.apply(taskId, applicationData);
    setMyApplication(await findMyApplication(taskId));
  }

  async function handleUpdateApplication(applicationData) {
    await applicationService.update(myApplication._id, applicationData);
    setMyApplication(await findMyApplication(taskId));
    setEditingApplication(false);
  }

  async function handleWithdraw() {
    if (!window.confirm("Withdraw your application?")) return;

    try {
      await applicationService.withdraw(myApplication._id);
      setMyApplication(null);
    } catch (err) {
      setError(err.response?.data?.err || "Could not withdraw the application.");
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this task?")) return;

    try {
      await taskService.deleteTask(taskId);
      navigate("/my-tasks");
    } catch (err) {
      setError(err.response?.data?.err || "Could not delete the task.");
    }
  }

  async function reloadTask() {
    try {
      const data = await taskService.show(taskId);
      setTask(data);
    } catch (err) {
      setError(err.response?.data?.err || "Could not load the task.");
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
        {task.locationLink && (
          <a
            className="task-details-map"
            href={task.locationLink}
            target="_blank"
            rel="noreferrer"
          >
            📍 Open location in Google Maps
          </a>
        )}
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

      {isOwner && (
        <ApplicantsList
          taskId={task._id}
          workersNeeded={task.workersNeeded}
          taskStatus={task.status}
          onAccepted={reloadTask}
        />
      )}

      {!isOwner && (
        <section className="task-details-apply">
          <h2>Apply for this task</h2>

          {!user && (
            <p>
              <Link to="/sign-in">Sign in</Link> to apply for this task.
            </p>
          )}

          {user && !myApplication && task.status === "open" && (
            <ApplicationForm submitLabel="Apply" onSubmit={handleApply} />
          )}

          {user && !myApplication && task.status !== "open" && (
            <p className="muted">This task is not taking applications.</p>
          )}

          {user && myApplication && (
            <div>
              <p>
                Your application:{" "}
                <span className={`application-status application-status-${myApplication.status}`}>
                  {myApplication.status}
                </span>
              </p>
              {myApplication.message && <p>{myApplication.message}</p>}
              {myApplication.proposedPrice !== undefined && (
                <p className="muted">Your price: {myApplication.proposedPrice} BD</p>
              )}

              {myApplication.status === "pending" && !editingApplication && (
                <div className="task-details-actions">
                  <button type="button" onClick={() => setEditingApplication(true)}>
                    Edit
                  </button>
                  <button type="button" className="task-details-delete" onClick={handleWithdraw}>
                    Withdraw
                  </button>
                </div>
              )}

              {myApplication.status === "pending" && editingApplication && (
                <ApplicationForm
                  initialMessage={myApplication.message || ""}
                  initialPrice={myApplication.proposedPrice ?? ""}
                  submitLabel="Save"
                  onSubmit={handleUpdateApplication}
                  onCancel={() => setEditingApplication(false)}
                />
              )}

              {myApplication.status === "accepted" && myApplication.task.owner?.whatsappNumber && (
                <a
                  className="task-details-whatsapp"
                  href={whatsappLink(myApplication.task.owner.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Message the owner on WhatsApp
                </a>
              )}

              {myApplication.status === "accepted" && task.status === "done" && (
                <ReviewForm
                  taskId={task._id}
                  reviewee={task.owner._id}
                  revieweeName={task.owner.username}
                />
              )}
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default TaskDetails;
