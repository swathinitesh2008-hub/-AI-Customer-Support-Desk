
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [selectedRole, setSelectedRole] = useState("");

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!selectedRole) {
            setError("Please select Customer or Agent.");
            return;
        }

        try {
            const response = await axios.post(
                "https://ai-customer-support-desk.onrender.com/api/auth/login",
                formData
            );

            const { token, user } = response.data;

            // Verify selected role against actual account role
            if (user.role !== selectedRole) {
                setError(
                    `This account is not registered as a ${selectedRole}. Please select the correct login type.`
                );
                return;
            }

            // Save login information
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            // Set authorization header
            axios.defaults.headers.common["Authorization"] =
                `Bearer ${token}`;

            // Redirect according to selected role
            if (user.role === "customer") {
                navigate("/customer-dashboard");
            } else if (user.role === "agent") {
                navigate("/agent-dashboard");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please check your credentials."
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>Welcome Back!</h1>

                <p>AI Customer Support Desk</p>

                <h3 className="role-heading">
                    Select Your Login Type
                </h3>

                <div className="login-role-options">

                    <div
                        className={`login-role-card ${
                            selectedRole === "customer" ? "selected" : ""
                        }`}
                        onClick={() => {
                            setSelectedRole("customer");
                            setError("");
                        }}
                    >
                        <div className="role-icon">👤</div>
                        <h3>Customer</h3>
                        <p>Get support and track your tickets.</p>
                    </div>

                    <div
                        className={`login-role-card ${
                            selectedRole === "agent" ? "selected" : ""
                        }`}
                        onClick={() => {
                            setSelectedRole("agent");
                            setError("");
                        }}
                    >
                        <div className="role-icon">🎧</div>
                        <h3>Support Agent</h3>
                        <p>Manage tickets and assist customers.</p>
                    </div>

                </div>

                <form onSubmit={handleSubmit}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Login as {selectedRole
                            ? selectedRole === "customer"
                                ? "Customer"
                                : "Agent"
                            : "..."}
                    </button>

                </form>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <p className="auth-link">
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
