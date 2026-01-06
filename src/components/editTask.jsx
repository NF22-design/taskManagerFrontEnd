import { useState, useEffect } from "react";
import api from "../API/api.js";
import { useParams } from "react-router-dom";
import formatDate from '../functions/formatDates.js';

function EditTask() {
    const [existingTask, setExistingTask] = useState({
        task_title: '',
        task_details: '',
        task_starts_on: '',
        task_ends_on: ''
    });
    const { id } = useParams();

    async function fetchExistingTask() {
        try {
            const response = await api.get(`/tasks/${id}`);
            setExistingTask({
                ...response.data,
                task_starts_on: formatDate(response.data.task_starts_on),
                task_ends_on: formatDate(response.data.task_ends_on)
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
        setExistingTask(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            await api.put(`/tasks/${id}`, existingTask);
            alert('Task updated successfully.');
        } catch (error) {
            console.log(error.message);
        }
    }

    function handleReset() {
        if (confirm("Are you sure you want to reset the form?")) {
            setExistingTask({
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
                placeholder="Task title"
                value={existingTask.task_title}
                onChange={handleExistingTaskChange}
            />

            <label>Details:</label>
            <input
                type="text"
                name="task_details"
                placeholder="Task details"
                value={existingTask.task_details}
                onChange={handleExistingTaskChange}
            />

            <label>Starts on:</label>
            <input
                type="datetime-local"
                name="task_starts_on"
                placeholder="Starts"
                value={existingTask.task_starts_on}
                onChange={handleExistingTaskChange}
            />

            <label>Ends on:</label>
            <input
                type="datetime-local"
                name="task_ends_on"
                placeholder="Ends"
                value={existingTask.task_ends_on}
                onChange={handleExistingTaskChange}
            />

            <button type="submit">
                Update
            </button>
            <button type="button" onClick={handleReset}>
                Reset
            </button>
        </form>
    );
}

export default EditTask;