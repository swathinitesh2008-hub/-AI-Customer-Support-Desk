
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CustomerDashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        subject: "",
        description: "",
        priority: "Medium"
    });

    const fetchMyTickets = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                "https://ai-customer-support-desk.onrender.com/api/tickets"
            );

            setTickets(response.data.tickets || []);

        } catch (err) {
            console.error(err);
            setError("Unable to load your tickets.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyTickets();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            await axios.post(
                "https://ai-customer-support-desk.onrender.com/api/tickets",
                formData
            );

            setMessage("Your support ticket was created successfully!");

            setFormData({
                subject: "",
                description: "",
                priority: "Medium"
            });

            fetchMyTickets();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create ticket. Please try again."
            );
        }
    };

    return (
        <div className="customer-dashboard">

            <div className="customer-welcome">
                <div>
                    <h1>Welcome, {user?.name || "Customer"}!</h1>
                    <p>How can we help you today?</p>
                </div>

                <button onClick={() => navigate("/assistant")}>
                    ✦ Ask AI Assistant
                </button>
            </div>

            <div className="customer-stats">
                <div className="customer-stat-card">
                    <span>My Total Tickets</span>
                    <h2>{tickets.length}</h2>
                </div>

                <div className="customer-stat-card">
                    <span>Open Tickets</span>
                    <h2>
                        {tickets.filter(t => t.status === "Open").length}
                    </h2>
                </div>

                <div className="customer-stat-card">
                    <span>Resolved Tickets</span>
                    <h2>
                        {tickets.filter(t => t.status === "Resolved").length}
                    </h2>
                </div>
            </div>

            <div className="customer-content-grid">

                <div className="customer-form-card">
                    <h2>Create Support Ticket</h2>
                    <p>Describe your issue and our team will help you.</p>

                    <form onSubmit={handleSubmit}>

                        <label>Subject</label>
                        <input
                            type="text"
                            name="subject"
                            placeholder="Enter your issue"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />

                        <label>Description</label>
                        <textarea
                            name="description"
                            placeholder="Explain your problem..."
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                            required
                        />

                        <label>Priority</label>
                        <select
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>

                        <button type="submit">
                            Submit Ticket
                        </button>

                    </form>

                    {message && (
                        <p className="success-message">{message}</p>
                    )}

                    {error && (
                        <p className="error-message">{error}</p>
                    )}
                </div>

                <div className="customer-ticket-card">
                    <div className="customer-ticket-heading">
                        <div>
                            <h2>My Tickets</h2>
                            <p>Track your submitted support requests.</p>
                        </div>

                        <button onClick={fetchMyTickets}>
                            ↻ Refresh
                        </button>
                    </div>

                    {loading ? (
                        <p>Loading your tickets...</p>
                    ) : tickets.length === 0 ? (
                        <div className="customer-empty">
                            <h3>No tickets yet</h3>
                            <p>Create your first support ticket.</p>
                        </div>
                    ) : (
                        <div className="customer-ticket-list">

                            {tickets.map(ticket => (
                                <div
                                    className="customer-ticket-item"
                                    key={ticket._id}
                                >
                                    <h3>{ticket.subject}</h3>

                                    <p>{ticket.description}</p>

                                    <div className="customer-ticket-meta">
                                        <span className="customer-status">
                                            {ticket.status}
                                        </span>

                                        <span>
                                            {ticket.priority} Priority
                                        </span>
                                    </div>

                                    <small>
                                        Created: {
                                            new Date(ticket.createdAt)
                                                .toLocaleDateString()
                                        }
                                    </small>
                                </div>
                            ))}

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}

export default CustomerDashboard;
