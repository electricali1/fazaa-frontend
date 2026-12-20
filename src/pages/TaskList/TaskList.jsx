import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import TaskCard from "../../components/TaskCard";
import TaskFilters from "../../components/TaskFilters";
import * as taskService from "../../services/taskService";
import "./TaskList.css";

function TaskList() {
  const [searchParams] = useSearchParams();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    search: "",
    category: searchParams.get("category") || "",
    paymentType: "",
    area: "",
    sort: "newest",
  });

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await taskService.index(filters);
        setTasks(data);
        setError("");
      } catch (err) {
        setError(err.response?.data?.err || "Could not load tasks.");
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, [filters]);

  function handleFiltersChange(newFilters) {
    setLoading(true);
    setFilters(newFilters);
  }

  return (
    <main className="container">
      <h1>Tasks</h1>

      <TaskFilters filters={filters} onChange={handleFiltersChange} />

      {loading ? (
        <p className="muted">Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : tasks.length === 0 ? (
        <p className="muted">No tasks found.</p>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </div>
      )}
    </main>
  );
}

export default TaskList;
