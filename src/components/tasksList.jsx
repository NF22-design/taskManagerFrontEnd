import { useState, useEffect } from "react";
import api from "../API/api";
import { useNavigate } from "react-router-dom";

function TasksList() {
    const [tasks, setTasks] = useState([]);
    useEffect(() => {
        api.get("/tasks").then(res => setTasks(res.data));
    }, []);
    return (
        <div>
            <h2>
                Due Tasks
            </h2>
            {tasks.map(task => (
                <div key={task.id} onClick={useNavigate(`/task/${task.id}`)}>
                    <strong>{task.task_title}</strong>
                    <p>{task.task_details}</p>
                    <ul>
                        <li>{task.starts_on}</li>
                        <li>{task.ends_on}</li>
                    </ul>
                </div>
            ))}
        </div>
    );
}

export default TasksList;