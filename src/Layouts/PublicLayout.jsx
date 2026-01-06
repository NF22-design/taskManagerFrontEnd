import Navbar from "../components/navBar.jsx";
import { Outlet } from "react-router-dom";

function PublicLayout() {
    return (
        <>
            <Navbar />
            <h1>Welcome to the task managing app!</h1>
            <p>Where you can effectively manage your tasks.</p>
            <Outlet />
        </>
    );
}

export default PublicLayout;