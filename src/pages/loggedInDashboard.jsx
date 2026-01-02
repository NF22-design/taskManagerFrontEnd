import LoggedInNavbar from "../components/loggedInNavbar";
import { useAuth } from "../authentication/authContext.jsx";

function LoggedInDashboard() {
    const { user, logout } = useAuth();
    return (
        <>
            <LoggedInNavbar logout={logout} />
            <h1>
                Welcome { user.username }
            </h1>
        </>
    );
}

export default LoggedInDashboard;