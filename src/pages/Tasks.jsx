import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../Tasks.css";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName") || "You";

  const loadTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      Swal.fire("Error", "Failed to load tasks", "error");
    }
  };

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) navigate("/");
    loadTasks();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();

    try {
      await api.post("/tasks", { title, description });
      setTitle("");
      setDescription("");

      Swal.fire({
        icon: "success",
        title: "Task Added!",
        text: "Your new task has been created.",
        timer: 1500,
        showConfirmButton: false
      });

      loadTasks();
    } catch (err) {
      Swal.fire("Error", "Failed to create task", "error");
    }
  };

  const completeTask = async (id) => {
    try {
      await api.patch(`/tasks/${id}/complete`);

      Swal.fire({
        icon: "success",
        title: "Task Completed!",
        timer: 1500,
        showConfirmButton: false
      });

      loadTasks();
    } catch {
      Swal.fire("Error", "Failed to complete task", "error");
    }
  };

  const deleteTask = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This task will be deleted permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Delete"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await api.delete(`/tasks/${id}`);

          Swal.fire("Deleted!", "Task has been removed.", "success");
          loadTasks();
        } catch {
          Swal.fire("Error", "Failed to delete task", "error");
        }
      }
    });
  };

  const logout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#c62828",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Logout"
    }).then((res) => {
      if (res.isConfirmed) {
        localStorage.clear();
        navigate("/");
      }
    });
  };

  return (
    <div className="tasks-container">

      {/* Header */}
      <div className="tasks-header">
        <h2>{userName}'s Tasks</h2>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      {/* Create Task Card */}
      <div className="task-form-card">
        <h3>Create a New Task</h3>
        <form onSubmit={createTask}>
          <input
            className="task-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task Title"
            required
          />

          <input
            className="task-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task Description"
          />

          <button className="add-btn" type="submit">Add Task</button>
        </form>
      </div>

      {/* Task List */}
      <ul className="task-list">
        {tasks.map((task) => (
          <li className="task-item" key={task.id}>
            <div style={{ display: "flex", alignItems: "center" }}>
              {task.isCompleted && <span className="check-icon">✔</span>}
              <div>
                <strong className={task.isCompleted ? "task-done" : ""}>
                  {task.title}
                </strong>
                <p className="task-desc">{task.description}</p>
              </div>
            </div>

            <div className="task-actions">
              {!task.isCompleted && (
                <button
                  className="complete-btn"
                  onClick={() => completeTask(task.id)}
                >
                  Complete
                </button>
              )}

              <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>

          </li>
        ))}
      </ul>
    </div>
  );
}
