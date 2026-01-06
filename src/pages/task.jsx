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
            <ul>
                <li>
                    Task title: { task.task_title }
                </li>
                <li>
                    Task title: { task.task_details }
                </li>
                <li>
                    Task title: { formatDate(task.task_starts_on) }
                </li>
                <li>
                    Task title: { formatDate(task.task_ends_on) }
                </li>
            </ul>
        </>
    );
}

export default Task;