import { useState, useContext, createContext } from "react";
import api from "../API/api.js";

const AuthContext = createContext();

function AuthProvider({ children }) {
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );
    async function login(email, password) {
        const res = await api.post("/user/login", { email, password });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setUser(res.data.user);
    }
    async function register(data) {
        await api.post("/user/register", data);
    }
    function logout() {
        localStorage.clear();
        setUser(null);
    }
    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            { children }
        </AuthContext.Provider>
    );
}

function useAuth() {
    useContext(AuthContext);
}

export { AuthProvider, useAuth };