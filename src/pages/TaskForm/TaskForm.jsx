import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import * as taskService from "../../services/taskService";
import * as categoryService from "../../services/categoryService";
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

function toDateTimeInput(date) {
  if (!date) return "";
  const local = new Date(date);
  local.setMinutes(local.getMinutes() - local.getTimezoneOffset());
  return local.toISOString().slice(0, 16);
}

function TaskForm({ user }) {
  const { taskId } = useParams();
  const isEdit = Boolean(taskId);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [notAllowed, setNotAllowed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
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
    locationLink: "",
    scheduledFor: "",
    deadline: "",
  });
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await categoryService.index();
        setCategories(data);
      } catch {
        setError("Could not load categories.");
      }
    }

    loadCategories();
  }, []);

  useEffect(() => {
    if (!isEdit || !user) return;

    async function loadTask() {
      try {
        const task = await taskService.show(taskId);

        if (task.owner._id !== user._id) {
          setNotAllowed(true);
          return;
        }

        setFormData({
          title: task.title,
          description: task.description,
          category: task.category._id,
          tags: task.tags.join(", "),
          paymentType: task.paymentType,
          price: task.price,
          hours: task.estimatedTime ? Math.floor(task.estimatedTime / 60) : "",
          minutes: task.estimatedTime ? task.estimatedTime % 60 : "",
          workersNeeded: task.workersNeeded,
          area: task.area || "",
          locationLink: task.locationLink || "",
          scheduledFor: toDateTimeInput(task.scheduledFor),
          deadline: task.deadline ? task.deadline.slice(0, 10) : "",
        });
      } catch (err) {
        setError(err.response?.data?.err || "Could not load the task.");
      }
    }

    loadTask();
  }, [isEdit, taskId, user]);

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  // asks the browser for the user's location and turns it into a Google Maps link
  function handleUseMyLocation() {
    if (!navigator.geolocation) {
      setError("Your browser does not support location.");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData((current) => ({
          ...current,
          locationLink: `https://www.google.com/maps?q=${latitude},${longitude}`,
        }));
        setLocating(false);
      },
      () => {
        setError("Could not get your location. Please allow location access.");
        setLocating(false);
      }
    );
  }

  async function handleSubmit(event) {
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
      locationLink: formData.locationLink.trim(),
      scheduledFor: formData.scheduledFor || null,
      deadline: formData.deadline || null,
    };

    try {
      setSubmitting(true);
      const savedTask = isEdit
        ? await taskService.update(taskId, taskData)
        : await taskService.create(taskData);
      navigate(`/tasks/${savedTask._id}`);
    } catch (err) {
      setError(err.response?.data?.err || "Could not save the task.");
      setSubmitting(false);
    }
  }

  if (!user) {
    return (
      <main className="container">
        <p className="muted">
          Please <Link to="/sign-in">sign in</Link> to post a task.
        </p>
      </main>
    );
  }

  if (notAllowed) {
    return (
      <main className="container">
        <p className="error">You can only edit your own tasks.</p>
        <Link to={`/tasks/${taskId}`}>Back to the task</Link>
      </main>
    );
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

        <label htmlFor="locationLink">Location (Google Maps link, optional)</label>
        <div className="task-form-location">
          <input
            type="url"
            id="locationLink"
            name="locationLink"
            placeholder="https://www.google.com/maps?q=..."
            value={formData.locationLink}
            onChange={handleChange}
          />
          <button
            type="button"
            className="task-form-location-button"
            onClick={handleUseMyLocation}
            disabled={locating}
          >
            {locating ? "Finding you..." : "Use my current location"}
          </button>
        </div>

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

        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : isEdit ? "Save changes" : "Post task"}
        </button>
      </form>
    </main>
  );
}

export default TaskForm;
