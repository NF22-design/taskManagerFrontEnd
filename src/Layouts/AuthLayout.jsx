import { Outlet } from "react-router-dom";
import { useAuth } from '../authentication/authContext.jsx'
import LoggedInNavbar from "../components/loggedInNavbar.jsx";
import { use } from "react";

function AuthLayout() {
    const { user,  logout} = useAuth();

    return (
        <>
            <LoggedInNavbar logout={logout} />
            <h1>Welcome {user.username}</h1>
            <Outlet />
        </>
    );
}

export default AuthLayout;