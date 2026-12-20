import { useState } from "react";
import { Link } from "react-router";
import { timeAgo } from "../../utils/format";
import "./Notifications.css";

function Notifications() {
  const [notifications] = useState([]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <main className="container">
      <div className="notifications-header">
        <h1>Notifications</h1>
        {unreadCount > 0 && (
          <button type="button" className="notifications-read-all">
            Mark all as read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <p className="muted">No notifications yet.</p>
      ) : (
        <ul className="notifications-list">
          {notifications.map((notification) => (
            <li
              key={notification._id}
              className={
                notification.isRead
                  ? "notification"
                  : "notification notification-unread"
              }
            >
              {!notification.isRead && <span className="notification-dot" />}

              <div>
                <p>{notification.message}</p>
                {notification.task && (
                  <Link to={`/tasks/${notification.task._id}`}>
                    {notification.task.title}
                  </Link>
                )}
                <p className="muted notification-time">
                  {timeAgo(notification.createdAt)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default Notifications;
