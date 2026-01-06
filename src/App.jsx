import { Route, Routes } from "react-router-dom";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import ProtectedRoute from "./authentication/protectedRoute.jsx";
import PublicLayout from "./Layouts/PublicLayout.jsx";
import AuthLayout from "./Layouts/AuthLayout.jsx";
import TaskForm from './components/taskForm.jsx'
import TasksList from "./components/tasksList.jsx";
import Task from "./pages/task.jsx";
import EditTask from "./components/editTask.jsx";

function App() {
  return (
    <Routes>
        <Route path="/" element={<PublicLayout />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/tasks" element={<ProtectedRoute />}>
          <Route index element={<AuthLayout />} />
          <Route path="list" element={<TasksList />} />
          <Route path=":id" element={<Task />} />
          <Route path="create" element={<TaskForm mode="create" />} />
          <Route path=":id/edit" element={<EditTask />} />
        </Route>
    </Routes>
  );
}

export default App;
