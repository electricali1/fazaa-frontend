import { useState } from "react";
import { Link } from "react-router";
import { formatPrice } from "../../utils/format";
import "./MyApplications.css";

function MyApplications() {
  const [applications] = useState([]);

  return (
    <main className="container">
      <h1>My applications</h1>

      {applications.length === 0 ? (
        <p className="muted">
          You haven't applied to any tasks yet. <Link to="/tasks">Find a task</Link>
        </p>
      ) : (
        <ul className="my-apps-list">
          {applications.map((application) => (
            <li key={application._id} className="my-apps-card">
              {application.task.isDeleted ? (
                <p className="muted">Task deleted</p>
              ) : (
                <Link
                  to={`/tasks/${application.task._id}`}
                  className="my-apps-title"
                >
                  {application.task.title}
                </Link>
              )}

              <p>
                {formatPrice(
                  application.proposedPrice ?? application.task.price,
                  application.task.paymentType
                )}
              </p>

              <span className={`my-apps-status app-${application.status}`}>
                {application.status}
              </span>

              {application.status === "accepted" &&
                application.task.owner.whatsappNumber && (
                  <a
                    href={`https://wa.me/973${application.task.owner.whatsappNumber.slice(-8)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="my-apps-whatsapp"
                  >
                    WhatsApp {application.task.owner.username}
                  </a>
                )}

              {application.status === "pending" && (
                <button type="button" className="my-apps-withdraw">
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
