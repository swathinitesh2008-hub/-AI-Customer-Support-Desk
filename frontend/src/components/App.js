
import React from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    NavLink,
    Outlet,
    useNavigate
} from "react-router-dom";

import axios from "axios";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import CustomerDashboard from "../pages/CustomerDashboard";
import Assistant from "../pages/Assistant";
import AgentAssistant from "../pages/AgentAssistant";
import Tickets from "../pages/Tickets";

import "../App.css";

// Check whether the user is logged in and has the correct role
function ProtectedRoute({ allowedRole, children }) {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRole && user.role !== allowedRole) {
        return (
            <Navigate
                to={
                    user.role === "customer"
                        ? "/customer-dashboard"
                        : "/agent-dashboard"
                }
                replace
            />
        );
    }

    return children;
}

// Common layout for logged-in users
function MainLayout() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const isCustomer = user?.role === "customer";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        delete axios.defaults.headers.common["Authorization"];

        navigate("/login");
    };

    return (
        <div className="app-layout">

            <aside className="sidebar">

                <div className="sidebar-brand">
                    <div className="brand-icon">CS</div>

                    <div>
                        <h2>SupportDesk</h2>
                        <span>AI Powered Platform</span>
                    </div>
                </div>

                <div className="sidebar-section">

                    <p className="sidebar-heading">MAIN MENU</p>

                    {isCustomer ? (
                        <NavLink
                            to="/customer-dashboard"
                            className="sidebar-link"
                        >
                            <span>▦</span>
                            My Dashboard
                        </NavLink>
                    ) : (
                        <>
                            <NavLink
                                to="/agent-dashboard"
                                className="sidebar-link"
                            >
                                <span>▦</span>
                                Dashboard
                            </NavLink>

                            <NavLink
                                to="/tickets"
                                className="sidebar-link"
                            >
                                <span>▤</span>
                                Available Tickets
                            </NavLink>
                        </>
                    )}

                    <NavLink
                        to="/assistant"
                        className="sidebar-link"
                    >
                        <span>✦</span>
                        AI Assistant
                    </NavLink>

                </div>

                <div className="sidebar-bottom">

                    <div className="profile-card">

                        <div className="profile-avatar">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <div className="profile-info">
                            <strong>{user?.name || "User"}</strong>
                            <span>
                                {isCustomer ? "Customer" : "Support Agent"}
                            </span>
                        </div>

                    </div>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        ↪ Logout
                    </button>

                </div>

            </aside>

            <main className="main-content">

                <header className="topbar">

                    <div>
                        <h3>Customer Support Workspace</h3>
                        <p>
                            {isCustomer
                                ? "Welcome to your customer support portal"
                                : "Manage your support activities"}
                        </p>
                    </div>

                    <div className="topbar-user">
                        <div className="online-dot"></div>
                        Online
                    </div>

                </header>

                <div className="page-content">
                    <Outlet />
                </div>

            </main>

        </div>
    );
}


function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                {/* CUSTOMER ROUTES */}
                <Route
                    element={
                        <ProtectedRoute allowedRole="customer">
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route
                        path="/customer-dashboard"
                        element={<CustomerDashboard />}
                    />
                </Route>

                {/* AGENT ROUTES */}
<Route
    element={
        <ProtectedRoute allowedRole="agent">
            <MainLayout />
        </ProtectedRoute>
    }
>
    <Route
        path="/agent-dashboard"
        element={<Dashboard />}
    />

    <Route
        path="/tickets"
        element={<Tickets />}
    />

    <Route
        path="/agent-assistant"
        element={<AgentAssistant />}
    />
</Route>

                {/* SHARED AI ASSISTANT */}
                <Route
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route
                        path="/assistant"
                        element={<Assistant />}
                    />
                </Route>

                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}
export default App;