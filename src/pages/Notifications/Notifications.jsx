import { useEffect, useState } from "react";
import { Link } from "react-router";
import * as notificationService from "../../services/notificationService";
import { timeAgo } from "../../utils/format";
import "./Notifications.css";

function Notifications({ user }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    async function loadNotifications() {
      try {
        const data = await notificationService.index();
        setNotifications(data);
      } catch (err) {
        setError(err.response?.data?.err || "Could not load notifications.");
      } finally {
        setLoading(false);
      }
    }

    loadNotifications();
  }, [user]);

  async function handleRead(notification) {
    if (notification.isRead) return;

    try {
      await notificationService.markRead(notification._id);
      setNotifications(
        notifications.map((n) =>
          n._id === notification._id ? { ...n, isRead: true } : n
        )
      );
    } catch (err) {
      setError(err.response?.data?.err || "Could not update the notification.");
    }
  }

  async function handleReadAll() {
    try {
      await notificationService.markAllRead();
      setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      setError(err.response?.data?.err || "Could not update notifications.");
    }
  }

  if (!user) {
    return (
      <main className="container">
        <p className="muted">
          Please <Link to="/sign-in">sign in</Link> to see your notifications.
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

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <main className="container">
      <div className="notifications-header">
        <h1>Notifications</h1>
        {unreadCount > 0 && (
          <button
            type="button"
            className="notifications-read-all"
            onClick={handleReadAll}
          >
            Mark all as read
          </button>
        )}
      </div>

      {error && <p className="error">{error}</p>}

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
              onClick={() => handleRead(notification)}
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
