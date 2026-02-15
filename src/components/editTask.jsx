import { useState, useEffect } from "react";
import api from "../API/api.js";
import { useParams } from "react-router-dom";
import formatDate from "../functions/formatDates.js";
import LoggedInNavbar from "../components/loggedInNavbar.jsx";

function EditTask() {
  const [existingTask, setExistingTask] = useState({
    task_title: "",
    task_details: "",
    task_starts_on: "",
    task_ends_on: "",
  });
  const { id } = useParams();

  async function fetchExistingTask() {
    try {
      const response = await api.get(`/tasks/${id}`);
      setExistingTask({
        ...response.data,
        task_starts_on: formatDate(response.data.task_starts_on),
        task_ends_on: formatDate(response.data.task_ends_on),
      });
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchExistingTask();
  }, []);

  function handleExistingTaskChange(e) {
    const { name, value } = e.target;
    setExistingTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api.put(`/tasks/${id}`, existingTask);
      alert("Task updated successfully.");
    } catch (error) {
      console.log(error.message);
    }
  }

  function handleReset() {
    if (confirm("Are you sure you want to reset the form?")) {
      setExistingTask({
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
                <h4 className="card-title mb-4 text-center">Edit Task</h4>

                <form onSubmit={handleSubmit}>
                  {/* Title */}
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      name="task_title"
                      placeholder="Task title"
                      value={existingTask.task_title}
                      onChange={handleExistingTaskChange}
                      required
                    />
                  </div>

                  {/* Details */}
                  <div className="mb-3">
                    <label className="form-label">Details</label>
                    <input
                      type="text"
                      className="form-control"
                      name="task_details"
                      placeholder="Task details"
                      value={existingTask.task_details}
                      onChange={handleExistingTaskChange}
                    />
                  </div>

                  {/* Starts On */}
                  <div className="mb-3">
                    <label className="form-label">Starts on</label>
                    <input
                      type="datetime-local"
                      className="form-control"
                      name="task_starts_on"
                      value={existingTask.task_starts_on}
                      onChange={handleExistingTaskChange}
                    />
                  </div>

                  {/* Ends On */}
                  <div className="mb-4">
                    <label className="form-label">Ends on</label>
                    <input
                      type="datetime-local"
                      className="form-control"
                      name="task_ends_on"
                      value={existingTask.task_ends_on}
                      onChange={handleExistingTaskChange}
                    />
                  </div>

                  {/* Buttons */}
                  <div className="d-flex justify-content-between">
                    <button type="submit" className="btn btn-warning">
                      Update Task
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

export default EditTask;
