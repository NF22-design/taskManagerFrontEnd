import { useState } from "react";
import api from "../API/api";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const response = await api.post("/user/login", {
                email,
                password
            });
            const { token, user } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            setMessage('Logged in successfully.');
        } catch (error) {
            if (error.response) {
                setMessage(error.response.data.message);
            } else {
                setMessage('Internal server error.');
            }
        }
    }

    function handleReset() {
        const message = 'Are you sure you want to reset the form ?';
        if (confirm(message)) {
            setEmail('');
            setPassword('');
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="email">Enter your email: </label>
            <input type='email' name="email" id="email" value={email} onChange={e => setEmail(e.target.value)} />
            <br />
            <label htmlFor="password">Enter your password: </label>
            <input type="password" name="password" id="password" value={password} onChange={e => setPassword(e.target.value)} />
            <br />
            <button type="submit">Login</button>
            <button type="reset" onClick={handleReset}>Reset</button>
            { message && <p> {message} </p> }
        </form>
    );
}

export default Login;