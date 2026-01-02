import { useState } from "react";
import api from "../API/api";

function Register() {
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPass, setConfirmPass] = useState('');
    const [passConfFailMessage, setPassConfFailMessage] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        if (password !== confirmPass) {
            const message = 'Does not match your password.';
            setPassConfFailMessage(message);
            return;
        }
        setPassConfFailMessage('');
        try {
            const response = await api.post("/user/register", {
                username: userName,
                email,
                password
            });
            setMessage('Registration successfull.');
            console.log(response.data);
        } catch (error) {
            if (error.response) {
                setMessage(error.response.data.message);
            } else {
                setMessage('Internal server error.');
            }
        }
    }

    function handleReset() {
        const message = 'Are you sure you want to reset the form ?'
        if (confirm(message)) {
            setUserName('');
            setEmail('');
            setPassword('');
            setConfirmPass('');
        }
    }

    return (
        <form>
            <label htmlFor="username">Enter your username:</label>
            <input type="text" name="username" id="username" value={userName} onChange={e => setUserName(e.target.value)} />
            <br />
            <label htmlFor="email">Enter your e-mail:</label>
            <input type="text" name="email" id="email" value={email} onChange={e => setEmail(e.target.value)} />
            <br />
            <label htmlFor="password">Enter your password:</label>
            <input type="password" name="password" id="password" value={password} onChange={e => setPassword(e.target.value)} />
            <br />
            <label htmlFor="confirmPassword">Confirm your password:</label>
            <input type="password" name="confirmPass" id="confirmPass" value={confirmPass} onChange={e => setConfirmPass(e.target.value)} />
            {passConfFailMessage}
            <br />
            <button type="submit" onClick={handleSubmit}>Register</button>
            <button type="reset" onClick={handleReset}>Reset</button>
            { message && <p> {message} </p> }
        </form>
    );

}

export default Register;