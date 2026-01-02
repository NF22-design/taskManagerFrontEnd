import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import ProtectedRoute from "./authentication/protectedRoute.jsx";
import Task from "./pages/task.jsx";
import Dashboard from "./pages/dashboard.jsx";
import LoggedInDashboard from "./pages/loggedInDashboard.jsx";

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Dashboard />}/>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/tasks" element={
                <ProtectedRoute>
                    <LoggedInDashboard />
                </ProtectedRoute>
            } />
        </Routes>
    </BrowserRouter>
  );
}

export default App;
