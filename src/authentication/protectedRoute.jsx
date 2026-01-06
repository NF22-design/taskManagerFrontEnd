import { Navigate } from "react-router-dom";
import { useAuth } from "./authContext.jsx";
import { Outlet } from "react-router-dom";

function ProtectedRoute() {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
