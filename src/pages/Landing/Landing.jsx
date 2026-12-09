import { Link } from "react-router";
import "./Landing.css";

function Landing() {
  return (
    <main className="container">
      <h1>Need a hand? Post it on Fazaa</h1>
      <p className="muted">
        Post a task you need help with, or help others and get paid.
      </p>

      <Link to="/tasks" className="landing-link">
        Browse tasks
      </Link>
    </main>
  );
}

export default Landing;
