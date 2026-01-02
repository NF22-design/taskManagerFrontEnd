import { Link } from "react-router-dom";

function LoggedInNavbar({ logout }) {
    return (
        <nav>
            <ul>
                <li>
                    <Link to={"/create"}>New Task</Link>
                </li>
                <li>
                    <Link to={'/tasks'}>Due Tasks</Link>
                </li>
                <li onClick={logout}>
                    Log-out
                </li>
            </ul>
        </nav>
    );
}

export default LoggedInNavbar;