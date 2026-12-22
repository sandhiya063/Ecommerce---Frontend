
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/login",
                { email, password }
            );

            localStorage.setItem("token", res.data.token);

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            alert("Login successful!");

            navigate("/");

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Login failed"
            );

        }
    };

    return (

        <div style={{
            maxWidth: "400px",
            margin: "60px auto",
            padding: "30px",
            boxShadow: "0 0 10px #ccc",
            borderRadius: "12px"
        }}>

            <h1>User Login</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={inputStyle}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={inputStyle}
                />

                <button type="submit" style={buttonStyle}>
                    Login
                </button>

            </form>

            <p>
                Don't have an account?
                <Link to="/register"> Register</Link>
            </p>

            <p>
                <Link to="/admin-login">
                    Admin Login
                </Link>
            </p>

        </div>
    );
}

const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    boxSizing: "border-box"
};

const buttonStyle = {
    width: "100%",
    padding: "12px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer"
};

export default Login;
