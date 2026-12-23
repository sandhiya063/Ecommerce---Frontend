import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Login({ defaultRole = "user" }) {
    const navigate = useNavigate();
    const [role, setRole] = useState(defaultRole);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setRole(defaultRole);
    }, [defaultRole]);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const user = JSON.parse(localStorage.getItem("user") || "null");
        if (token && user) {
            navigate(user.role === "admin" ? "/admin" : "/", { replace: true });
        }
    }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const endpoint =
            role === "admin"
                ? "https://ecommerce-backend-q66w.vercel.app/

  admin-login"
                : "https://ecommerce-backend-q66w.vercel.app/

  login";

        try {
            const res = await axios.post(endpoint, { email, password });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            window.dispatchEvent(new Event("authChanged"));

            navigate(
                res.data.user?.role === "admin" ? "/admin" : "/",
                { replace: true }
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                (role === "admin"
                    ? "Invalid admin credentials."
                    : "Login failed. Please check your email and password.")
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">
                    <img
                        src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
                        alt="ShoppingZone"
                    />
                    <h1>ShoppingZone</h1>
                    <p>Sign in to continue to your account</p>
                </div>

                <div className="role-tabs">
                    <button
                        type="button"
                        className={`role-tab ${role === "user" ? "active" : ""}`}
                        onClick={() => {
                            setRole("user");
                            setError("");
                        }}
                    >
                        User Login
                    </button>
                    <button
                        type="button"
                        className={`role-tab ${role === "admin" ? "active" : ""}`}
                        onClick={() => {
                            setRole("admin");
                            setError("");
                        }}
                    >
                        Admin Login
                    </button>
                </div>

                <form className="auth-form" onSubmit={handleLogin}>
                    <div className="auth-field">
                        <label>
                            {role === "admin" ? "Admin Email" : "Email Address"}
                        </label>
                        <input
                            type="email"
                            placeholder={
                                role === "admin"
                                    ? "Enter admin email"
                                    : "Enter your email"
                            }
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <div className="auth-error">{error}</div>}

                    <button className="auth-btn" type="submit" disabled={loading}>
                        {loading
                            ? "Signing in..."
                            : role === "admin"
                            ? "Login as Admin"
                            : "Login as User"}
                    </button>
                </form>

                {role === "user" && (
                    <div className="auth-footer">
                        Don't have an account? <Link to="/register">Register</Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Login;
