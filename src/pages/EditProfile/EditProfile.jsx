import { useState } from "react";
import { Link } from "react-router";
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

function EditProfile() {
  const [formData, setFormData] = useState({
    accountType: "individual",
    bio: "",
    skills: "",
    area: "",
    whatsappNumber: "",
    companyName: "",
    crNumber: "",
  });

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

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

    console.log(profileData);
  }

  return (
    <main className="container">
      <h1>Edit profile</h1>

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
          <button type="submit">Save</button>
          <Link to="/">Cancel</Link>
        </div>
      </form>
    </main>
  );
}

export default EditProfile;
