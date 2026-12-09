import { Link } from "react-router";
import "./NotFound.css";

// shows when the url doesn't match any route
function NotFound() {
  return (
    <main className="container">
      <h1>404 - Page not found</h1>
      <p className="muted">Sorry, we couldn't find the page you are looking for.</p>

      <Link to="/" className="not-found-link">
        Back to home
      </Link>
    </main>
  );
}

export default NotFound;
