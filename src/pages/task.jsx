import api from "../API/api.js";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import formatDate from "../functions/formatDates.js";
import LoggedInNavbar from "../components/loggedInNavbar.jsx";

function Task() {
    const { id } = useParams();
    const [task, setTask] = useState({
        task_title: '',
        task_details: '',
        task_starts_on: '',
        task_ends_on: ''
    });

    async function fetchTask() {
        try {
            const response = await api.get(`/tasks/${id}`);
            setTask(response.data);
        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        fetchTask();
    }, []);
    return (
        <>
            <LoggedInNavbar />
            <div className="card shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">Task Details</h5>
                </div>
                <div className="card-body">
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item">
                            <strong>Title:</strong> {task.task_title}
                        </li>

                        <li className="list-group-item">
                            <strong>Description:</strong> {task.task_details}
                        </li>

                        <li className="list-group-item">
                            <strong>Starts on:</strong> {formatDate(task.task_starts_on)}
                        </li>

                        <li className="list-group-item">
                            <strong>Ends on:</strong> {formatDate(task.task_ends_on)}
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}

export default Task;