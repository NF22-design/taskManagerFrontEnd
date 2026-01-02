import Navbar from "../components/navBar.jsx";
import { Outlet } from "react-router-dom";

function PublicLayout() {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    );
}

export default PublicLayout;