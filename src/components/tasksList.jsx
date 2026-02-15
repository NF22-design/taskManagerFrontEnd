import { useState, useEffect } from "react";
import api from "../API/api";
import { useNavigate } from "react-router-dom";
import formatDate from "../functions/formatDates";
import LoggedInNavbar from "./loggedInNavbar";

function TasksList() {
    const [tasks, setTasks] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        api.get("/tasks").then(res => setTasks(res.data));
    }, []);
    async function deleteTask(id) {
        const message = 'Are you sure you want to delete the this task ?';
        if (confirm(message)) {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t.id !== id));
        }
    };
    return (
        <>
        < LoggedInNavbar />
        <div className="container mt-4">
    <h2 className="mb-4 text-center">Due Tasks</h2>

    {tasks.length === 0 && (
        <p className="text-center text-muted">No tasks available.</p>
    )}

    <div className="row">
        {tasks.map(task => (
            <div className="col-md-6 col-lg-4 mb-4" key={task.id}>
                <div className="card h-100 shadow-sm">
                    <div className="card-body">
                        <h5 className="card-title">
                            {task.task_title}
                        </h5>

                        <p className="card-text text-muted">
                            {task.task_details}
                        </p>

                        <ul className="list-unstyled small mb-3">
                            <li>
                                <strong>Starts:</strong> {formatDate(task.task_starts_on)}
                            </li>
                            <li>
                                <strong>Ends:</strong> {formatDate(task.task_ends_on)}
                            </li>
                        </ul>
                    </div>

                    <div className="card-footer bg-white border-0 d-flex justify-content-between">
                        <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => navigate(`/tasks/${task.id}/edit`)}
                        >
                            Edit
                        </button>

                        <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => navigate(`/tasks/${task.id}`)}
                        >
                            Details
                        </button>

                        <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => deleteTask(task.id)}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        ))}
    </div>
</div>

   </> );
}

export default TasksList;