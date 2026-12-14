import { useState } from "react";
import { Link } from "react-router";
import "./Profile.css";

function Profile() {
  const [profile] = useState(null);
  const [reviews] = useState([]);

  if (!profile) {
    return (
      <main className="container">
        <p className="muted">User not found.</p>
        <Link to="/tasks">Back to tasks</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <section className="profile-card">
        <h1>
          {profile.username}
          {profile.accountType === "company" && (
            <span className="profile-badge">Company</span>
          )}
        </h1>

        {profile.accountType === "company" && (
          <p className="muted">
            {profile.companyName} - CR {profile.crNumber}
          </p>
        )}

        <p className="profile-rating">
          {"★".repeat(Math.round(profile.ratingAvg))}
          {"☆".repeat(5 - Math.round(profile.ratingAvg))}
          <span className="muted">
            {" "}
            {profile.ratingAvg} ({profile.ratingCount} reviews)
          </span>
        </p>

        {profile.area && <p>Area: {profile.area}</p>}
        {profile.bio && <p className="profile-bio">{profile.bio}</p>}

        {profile.skills.length > 0 && (
          <div className="profile-skills">
            {profile.skills.map((skill) => (
              <span key={skill} className="profile-skill">
                {skill}
              </span>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2>Reviews</h2>

        {reviews.length === 0 ? (
          <p className="muted">No reviews yet.</p>
        ) : (
          <ul className="profile-reviews">
            {reviews.map((review) => (
              <li key={review._id} className="profile-review">
                <p className="profile-rating">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </p>
                {review.comment && <p>{review.comment}</p>}
                <p className="muted">
                  {review.reviewer.username} - {review.task.title} -{" "}
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default Profile;
