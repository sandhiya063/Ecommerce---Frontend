
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/register",
                { name, email, password }
            );

            alert(res.data.message);

            navigate("/login");

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Registration failed"
            );

        }
    };

    return (

        <div style={containerStyle}>

            <h1>Create Account</h1>

            <form onSubmit={handleRegister}>

                <input
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={inputStyle}
                />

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
                    minLength="6"
                    required
                    style={inputStyle}
                />

                <button style={buttonStyle}>
                    Register
                </button>

            </form>

            <p>
                Already have an account?
                <Link to="/login"> Login</Link>
            </p>

        </div>
    );
}

const containerStyle = {
    maxWidth: "400px",
    margin: "60px auto",
    padding: "30px",
    boxShadow: "0 0 10px #ccc",
    borderRadius: "12px"
};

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

export default Register;
