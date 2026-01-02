import { useState, useEffect } from "react";
import api from "../API/api";

function TaskForm({ mode = "create", initialTask = null }) {
    const [task, setTask] = useState({
        task_title: '',
        task_details: '',
        task_starts_on: '',
        task_ends_on: ''
    });

    useEffect(() => {
        if (mode === "update" && initialTask) {
            setTask(initialTask);
        }
    }, [mode, initialTask]);

    function handleTaskChange(e) {
        const { name, value } = e.target;
        setTask(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            if (mode === "create") {
                await api.post("/tasks", task);
                alert("Task created successfully");
            } else {
                await api.put(`/tasks/${task._id}`, task);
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
                task_title: '',
                task_details: '',
                task_starts_on: '',
                task_ends_on: ''
            });
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>Title:</label>
            <input
                type="text"
                name="task_title"
                value={task.task_title}
                onChange={handleTaskChange}
            />

            <label>Details:</label>
            <input
                type="text"
                name="task_details"
                value={task.task_details}
                onChange={handleTaskChange}
            />

            <label>Starts on:</label>
            <input
                type="datetime-local"
                name="task_starts_on"
                value={task.task_starts_on}
                onChange={handleTaskChange}
            />

            <label>Ends on:</label>
            <input
                type="datetime-local"
                name="task_ends_on"
                value={task.task_ends_on}
                onChange={handleTaskChange}
            />

            <button type="submit">
                {mode === "create" ? "Create" : "Update"}
            </button>
            <button type="button" onClick={handleReset}>
                Reset
            </button>
        </form>
    );
}

export default TaskForm;
