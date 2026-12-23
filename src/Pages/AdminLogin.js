
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "https://ecommerce-backend-q66w.vercel.app/

  admin-login",
                { email, password }
            );

            localStorage.setItem("token", res.data.token);

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            alert("Admin login successful!");

            navigate("/admin");

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Invalid admin login"
            );

        }
    };

    return (

        <div style={containerStyle}>

            <h1>Admin Login</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Admin Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={inputStyle}
                />

                <input
                    type="password"
                    placeholder="Admin Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={inputStyle}
                />

                <button style={buttonStyle}>
                    Admin Login
                </button>

            </form>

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

export default AdminLogin;

