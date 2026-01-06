import { useState, useContext, createContext } from "react";
import api from "../API/api";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

function AuthProvider({ children }) {
    const navigate = useNavigate();

    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    async function login(email, password) {
        const res = await api.post("/user/login", { email, password });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setUser(res.data.user);
        navigate("/tasks");
    }

    async function register(data) {
        await api.post("/user/register", data);
    }

    function logout() {
        localStorage.clear();
        setUser(null);
        delete api.defaults.headers.common.Authorization;
        navigate("/login");
    }

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

function useAuth() {
    return useContext(AuthContext);
}

export { AuthProvider, useAuth };
