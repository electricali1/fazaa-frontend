import { useEffect, useState } from "react";
import { Link } from "react-router";
import * as categoryService from "../../services/categoryService";
import "./Landing.css";

function Landing() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await categoryService.index();
        setCategories(data);
      } catch {
        setCategories([]);
      }
    }

    loadCategories();
  }, []);

  return (
    <main className="container">
      <section className="landing-hero">
        <h1>Need a hand? Post it on Fazaa</h1>
        <p className="muted">
          Post a task you need help with, or help others and get paid.
        </p>

        <div className="landing-buttons">
          <Link to="/tasks" className="landing-link">
            Browse tasks
          </Link>
          <Link to="/tasks/new" className="landing-post">
            Post a task
          </Link>
        </div>
      </section>

      {categories.length > 0 && (
        <section>
          <h2 className="landing-subtitle">Browse by category</h2>
          <div className="landing-chips">
            {categories.map((category) => (
              <Link
                key={category._id}
                to={`/tasks?category=${category._id}`}
                className="landing-chip"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default Landing;
