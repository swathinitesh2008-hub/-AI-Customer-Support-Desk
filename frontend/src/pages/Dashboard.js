
import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "null");

    return (
        <div className="dashboard">

            <div className="agent-welcome">
                <div>
                    <h1>Welcome, {user?.name || "Agent"}!</h1>
                    <p>
                        Manage customer requests and resolve
                        support issues with the help of AI.
                    </p>
                </div>

                <div className="agent-avatar">
                    {user?.name?.charAt(0).toUpperCase() || "A"}
                </div>
            </div>

            <div className="agent-dashboard-cards">

                {/* SUPPORT TICKETS */}
                <div className="agent-card">
                    <h2>Support Tickets</h2>
                    <p>
                        View open customer complaints, accept
                        tickets and manage customer issues.
                    </p>

                    <button onClick={() => navigate("/tickets")}>
                        View Available Tickets →
                    </button>
                </div>

                {/* AI AGENT COPILOT */}
                <div className="agent-card">
                    <h2>AI Agent Copilot</h2>
                    <p>
                        Generate professional customer replies
                        and get AI-powered suggestions to resolve
                        support tickets faster.
                    </p>

                    <button onClick={() => navigate("/agent-assistant")}>
                        Open AI Copilot →
                    </button>
                </div>

            </div>

            <div className="agent-info">
                <h2>Your Responsibilities</h2>

                <ul>
                    <li>Review customer support tickets.</li>
                    <li>Accept and manage available tickets.</li>
                    <li>Update ticket status.</li>
                    <li>Use AI Copilot to generate helpful replies.</li>
                    <li>Resolve customer problems.</li>
                </ul>
            </div>

        </div>
    );
}

export default Dashboard;
