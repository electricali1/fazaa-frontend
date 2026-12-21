import { useEffect, useState } from "react";
import { Link } from "react-router";
import * as applicationService from "../../services/applicationService";
import { formatPrice, whatsappLink } from "../../utils/format";
import "./MyApplications.css";

function MyApplications({ user }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    async function loadMyApplications() {
      try {
        const data = await applicationService.mine();
        setApplications(data);
      } catch (err) {
        setError(err.response?.data?.err || "Could not load your applications.");
      } finally {
        setLoading(false);
      }
    }

    loadMyApplications();
  }, [user]);

  async function handleWithdraw(applicationId) {
    if (!window.confirm("Withdraw your application?")) return;

    try {
      await applicationService.withdraw(applicationId);
      setApplications(applications.filter((a) => a._id !== applicationId));
    } catch (err) {
      setError(err.response?.data?.err || "Could not withdraw the application.");
    }
  }

  if (!user) {
    return (
      <main className="container">
        <p className="muted">
          Please <Link to="/sign-in">sign in</Link> to see your applications.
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
      <h1>My applications</h1>

      {error && <p className="error">{error}</p>}

      {applications.length === 0 ? (
        <p className="muted">
          You haven't applied to any tasks yet. <Link to="/tasks">Find a task</Link>
        </p>
      ) : (
        <ul className="my-apps-list">
          {applications.map((application) => (
            <li key={application._id} className="my-apps-card">
              {!application.task || application.task.isDeleted ? (
                <p className="muted">Task deleted</p>
              ) : (
                <>
                  <Link
                    to={`/tasks/${application.task._id}`}
                    className="my-apps-title"
                  >
                    {application.task.title}
                  </Link>

                  <p>
                    {formatPrice(
                      application.proposedPrice ?? application.task.price,
                      application.task.paymentType
                    )}
                  </p>
                </>
              )}

              <span className={`my-apps-status app-${application.status}`}>
                {application.status}
              </span>

              {application.status === "accepted" &&
                application.task?.owner?.whatsappNumber && (
                  <a
                    href={whatsappLink(application.task.owner.whatsappNumber)}
                    target="_blank"
                    rel="noreferrer"
                    className="my-apps-whatsapp"
                  >
                    WhatsApp {application.task.owner.username}
                  </a>
                )}

              {application.status === "pending" && (
                <button
                  type="button"
                  className="my-apps-withdraw"
                  onClick={() => handleWithdraw(application._id)}
                >
                  Withdraw
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default MyApplications;
