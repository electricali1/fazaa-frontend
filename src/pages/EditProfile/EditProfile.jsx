import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import * as userService from "../../services/userService";
import "./EditProfile.css";

const areas = [
  "Manama",
  "Muharraq",
  "Riffa",
  "Isa Town",
  "Hamad Town",
  "Sitra",
  "Budaiya",
  "Juffair",
  "Seef",
  "Other",
];

function EditProfile({ user }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    accountType: "individual",
    bio: "",
    skills: "",
    area: "",
    whatsappNumber: "",
    companyName: "",
    crNumber: "",
  });

  useEffect(() => {
    if (!user) return;

    async function loadProfile() {
      try {
        const profile = await userService.show(user._id);
        setFormData({
          accountType: profile.accountType,
          bio: profile.bio || "",
          skills: (profile.skills || []).join(", "),
          area: profile.area || "",
          whatsappNumber: profile.whatsappNumber || "",
          companyName: profile.companyName || "",
          crNumber: profile.crNumber || "",
        });
      } catch (err) {
        setError(err.response?.data?.err || "Could not load your profile.");
      }
    }

    loadProfile();
  }, [user]);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const profileData = {
      bio: formData.bio,
      skills: formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      area: formData.area,
      whatsappNumber: formData.whatsappNumber,
    };

    if (formData.accountType === "company") {
      profileData.companyName = formData.companyName;
      profileData.crNumber = formData.crNumber;
    }

    try {
      await userService.update(user._id, profileData);
      navigate(`/profile/${user._id}`);
    } catch (err) {
      setError(err.response?.data?.err || "Could not save your profile.");
      setSubmitting(false);
    }
  }

  if (!user) {
    return (
      <main className="container">
        <p className="muted">
          Please <Link to="/sign-in">sign in</Link> to edit your profile.
        </p>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>Edit profile</h1>

      {error && <p className="error">{error}</p>}

      <form className="edit-profile-form" onSubmit={handleSubmit}>
        <label htmlFor="bio">Bio</label>
        <textarea
          id="bio"
          name="bio"
          rows="4"
          placeholder="Tell people a little about yourself"
          value={formData.bio}
          onChange={handleChange}
        />

        <label htmlFor="skills">Skills (separate with commas)</label>
        <input
          type="text"
          id="skills"
          name="skills"
          placeholder="electronics, driving, english"
          value={formData.skills}
          onChange={handleChange}
        />

        <label htmlFor="area">Area</label>
        <select id="area" name="area" value={formData.area} onChange={handleChange}>
          <option value="">Choose an area</option>
          {areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>

        <label htmlFor="whatsappNumber">WhatsApp number</label>
        <input
          type="tel"
          id="whatsappNumber"
          name="whatsappNumber"
          placeholder="3XXXXXXX"
          value={formData.whatsappNumber}
          onChange={handleChange}
        />

        {formData.accountType === "company" && (
          <>
            <label htmlFor="companyName">Company name</label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
            />

            <label htmlFor="crNumber">CR number</label>
            <input
              type="text"
              id="crNumber"
              name="crNumber"
              value={formData.crNumber}
              onChange={handleChange}
              required
            />
          </>
        )}

        <div className="edit-profile-actions">
          <button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Save"}
          </button>
          <Link to={`/profile/${user._id}`}>Cancel</Link>
        </div>
      </form>
    </main>
  );
}

export default EditProfile;
