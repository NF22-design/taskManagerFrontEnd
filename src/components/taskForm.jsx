import { useState, useEffect } from "react";
import api from "../API/api.js";
import { useParams } from "react-router-dom";
import LoggedInNavbar from "../components/loggedInNavbar.jsx";

function TaskForm({ mode, initialTask = null }) {
  const [task, setTask] = useState({
    task_title: "",
    task_details: "",
    task_starts_on: "",
    task_ends_on: "",
  });

  function formatDate(date) {
    return new Date(date).toISOString().slice(0, 16);
  }

  useEffect(() => {
    if (mode === "update" && initialTask) {
      setTask({
        ...initialTask,
        task_starts_on: formatDate(initialTask.task_starts_on),
        task_ends_on: formatDate(initialTask.task_ends_on),
      });
    }
  }, [mode, initialTask]);

  function handleTaskChange(e) {
    const { name, value } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (mode === "create") {
        await api.post("/tasks", task);
        alert("Task created successfully");
      } else if (mode === "edit") {
        const { id } = useParams();
        try {
          const res = await api.get(`/tasks/${id}`);
          setTask(res.data);
        } catch (error) {
          console.log(error);
        }
        await api.put(`/tasks/${task.id}`, task);
        alert("Task updated successfully");
      }
    } catch (error) {
      console.error(error);
      alert("Operation failed");
    }
  }

  function handleReset() {
    if (confirm("Are you sure you want to reset the form?")) {
      setTask({
        task_title: "",
        task_details: "",
        task_starts_on: "",
        task_ends_on: "",
      });
    }
  }

  return (
    <>
      <LoggedInNavbar />
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm">
              <div className="card-body">
                <h4 className="card-title mb-4 text-center">
                  {mode === "create" ? "Create New Task" : "Update Task"}
                </h4>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      name="task_title"
                      placeholder="Enter task title"
                      value={task.task_title}
                      onChange={handleTaskChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Details</label>
                    <input
                      type="text"
                      className="form-control"
                      name="task_details"
                      placeholder="Describe the task"
                      value={task.task_details}
                      onChange={handleTaskChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Starts on</label>
                    <input
                      type="datetime-local"
                      className="form-control"
                      name="task_starts_on"
                      value={task.task_starts_on}
                      onChange={handleTaskChange}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Ends on</label>
                    <input
                      type="datetime-local"
                      className="form-control"
                      name="task_ends_on"
                      value={task.task_ends_on}
                      onChange={handleTaskChange}
                    />
                  </div>

                  <div className="d-flex justify-content-between">
                    <button type="submit" className="btn btn-primary">
                      {mode === "create" ? "Create Task" : "Update Task"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={handleReset}
                    >
                      Reset
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TaskForm;
