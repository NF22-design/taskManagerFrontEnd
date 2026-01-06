import { useState, useEffect } from "react";
import api from "../API/api";
import { useNavigate } from "react-router-dom";
import formatDate from "../functions/formatDates";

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
        <div>
            <h2>
                Due Tasks
            </h2>
            {tasks.map(task => (
                <div key={task.id}>
                    <strong>{task.task_title}</strong>
                    <p>{task.task_details}</p>
                    <ul>
                        <li>{formatDate(task.task_starts_on)}</li>
                        <li>{formatDate(task.task_ends_on)}</li>
                    </ul>
                    <button type="button" onClick={() => navigate(`/tasks/${task.id}/edit`)}>
                        Edit task
                    </button>
                    <button type="button" onClick={() => navigate(`/tasks/${task.id}`)}>
                        Details
                    </button>
                    <button type='button' onClick={() => deleteTask(task.id)}>
                        Delete task
                    </button>
                </div>
            ))}
        </div>
    );
}

export default TasksList;