import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ setIsLoggedIn }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errer, setErre] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (email === "admin@admin.com" && password === "123") {
            setIsLoggedIn(true);
            navigate("/dashboard");
        } else {
            setErre("Invalid email or password");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h2>Login</h2>

                <form onSubmit={handleLogin}>

                    {errer && <p className="error-message">{errer}</p>}

                    <div className="form-groub">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email"
                        />
                    </div>

                    <div className="form-groub">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                        />
                    </div>

                    <button className="btn-login" type="submit">
                        Login
                    </button>

                </form>
            </div>
        </div>
    );

}

export default Login;