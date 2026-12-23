import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import * as userService from "../../services/userService";
import * as reviewService from "../../services/reviewService";
import StarRating from "../../components/StarRating";
import { whatsappLink } from "../../utils/format";
import "./Profile.css";

function Profile({ user }) {
  const { userId } = useParams();
  const [profile, setProfile] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      try {
        const [profileData, reviewsData] = await Promise.all([
          userService.show(userId),
          reviewService.forUser(userId),
        ]);
        setProfile(profileData);
        setReviews(reviewsData);
      } catch {
        setProfile(null);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [userId]);

  if (loading) {
    return (
      <main className="container">
        <p className="muted">Loading...</p>
      </main>
    );
  }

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
          <StarRating value={profile.ratingAvg} />
          <span className="muted">
            {" "}
            {profile.ratingAvg} ({profile.ratingCount} reviews)
          </span>
        </p>

        {profile.area && <p>Area: {profile.area}</p>}
        {profile.bio && <p className="profile-bio">{profile.bio}</p>}

        {profile.skills?.length > 0 && (
          <div className="profile-skills">
            {profile.skills.map((skill) => (
              <span key={skill} className="profile-skill">
                {skill}
              </span>
            ))}
          </div>
        )}

        {user && user._id !== profile._id && profile.whatsappNumber && (
          <a
            className="profile-whatsapp"
            href={whatsappLink(profile.whatsappNumber)}
            target="_blank"
            rel="noreferrer"
          >
            Message on WhatsApp
          </a>
        )}

        {user && user._id === profile._id && (
          <Link to="/profile/edit" className="profile-edit">
            Edit profile
          </Link>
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
                  <StarRating value={review.rating} />
                </p>
                {review.comment && <p>{review.comment}</p>}
                <p className="muted">
                  {review.reviewer?.username} - {review.task?.title} -{" "}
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
