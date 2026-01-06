import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../authentication/authContext";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            await login(email, password);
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
            setMessage('');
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