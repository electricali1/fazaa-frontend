import { useState } from "react";
import { useParams } from "react-router";
import "./TaskForm.css";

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

function TaskForm() {
  const { taskId } = useParams();
  const isEdit = Boolean(taskId);

  const [categories] = useState([]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    tags: "",
    paymentType: "per_task",
    price: "",
    hours: "",
    minutes: "",
    workersNeeded: 1,
    area: "",
    scheduledFor: "",
    deadline: "",
  });

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const estimatedTime =
      Number(formData.hours) * 60 + Number(formData.minutes);

    if (estimatedTime < 1) {
      setError("Please enter the estimated time.");
      return;
    }

    const taskData = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      paymentType: formData.paymentType,
      price: Number(formData.price),
      estimatedTime: estimatedTime,
      workersNeeded: Number(formData.workersNeeded),
      area: formData.area,
      scheduledFor: formData.scheduledFor,
      deadline: formData.deadline,
    };

    console.log(taskData);
  }

  return (
    <main className="container">
      <h1>{isEdit ? "Edit task" : "Post a task"}</h1>

      {error && <p className="error">{error}</p>}

      <form className="task-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        <label htmlFor="tags">Tags (separate with commas)</label>
        <input
          type="text"
          id="tags"
          name="tags"
          placeholder="circuit, arduino, 5v"
          value={formData.tags}
          onChange={handleChange}
        />

        <p className="task-form-label">Payment type</p>
        <div className="task-form-radios">
          <label>
            <input
              type="radio"
              name="paymentType"
              value="per_task"
              checked={formData.paymentType === "per_task"}
              onChange={handleChange}
            />
            Per task
          </label>
          <label>
            <input
              type="radio"
              name="paymentType"
              value="per_hour"
              checked={formData.paymentType === "per_hour"}
              onChange={handleChange}
            />
            Per hour
          </label>
        </div>

        <label htmlFor="price">
          {formData.paymentType === "per_hour"
            ? "Price per hour (BD)"
            : "Price (BD)"}
        </label>
        <input
          type="number"
          id="price"
          name="price"
          min="0"
          step="0.5"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <p className="task-form-label">Estimated time</p>
        <div className="task-form-row">
          <input
            type="number"
            name="hours"
            min="0"
            placeholder="Hours"
            value={formData.hours}
            onChange={handleChange}
          />
          <input
            type="number"
            name="minutes"
            min="0"
            max="59"
            placeholder="Minutes"
            value={formData.minutes}
            onChange={handleChange}
          />
        </div>

        <label htmlFor="workersNeeded">Helpers needed</label>
        <input
          type="number"
          id="workersNeeded"
          name="workersNeeded"
          min="1"
          value={formData.workersNeeded}
          onChange={handleChange}
          required
        />
        <small className="muted">1 = only one person</small>

        <label htmlFor="area">Area</label>
        <select
          id="area"
          name="area"
          value={formData.area}
          onChange={handleChange}
        >
          <option value="">Choose an area</option>
          {areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>

        <label htmlFor="scheduledFor">When do you need it?</label>
        <input
          type="datetime-local"
          id="scheduledFor"
          name="scheduledFor"
          value={formData.scheduledFor}
          onChange={handleChange}
        />

        <label htmlFor="deadline">Deadline</label>
        <input
          type="date"
          id="deadline"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
        />

        <button type="submit">{isEdit ? "Save changes" : "Post task"}</button>
      </form>
    </main>
  );
}

export default TaskForm;
