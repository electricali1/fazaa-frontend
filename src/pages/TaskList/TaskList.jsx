import { useState } from "react";
import TaskCard from "../../components/TaskCard";
import "./TaskList.css";

function TaskList() {
  const [tasks] = useState([]);

  return (
    <main className="container">
      <h1>Tasks</h1>

      {tasks.length === 0 ? (
        <p className="muted">No tasks yet.</p>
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
