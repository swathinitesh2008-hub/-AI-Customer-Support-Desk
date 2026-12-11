
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Tickets() {
    const navigate = useNavigate();

    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchTickets = async () => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "https://ai-customer-support-desk.onrender.com/api/tickets",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = response.data;

            const allTickets = Array.isArray(data)
                ? data
                : data.tickets || [];

            const openTickets = allTickets.filter(
                ticket => ticket.status === "Open"
            );

            setTickets(openTickets);

        } catch (err) {
            console.error("Error fetching tickets:", err);
            setError("Unable to load tickets. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, []);

    // Send selected ticket details to AI Copilot
    const handleGenerateReply = (ticket) => {
        navigate("/agent-assistant", {
            state: {
                ticket: {
                    subject: ticket.subject,
                    description: ticket.description,
                    customerName: ticket.customerName,
                    customerEmail: ticket.customerEmail
                }
            }
        });
    };

    return (
        <div className="tickets-page">

            <div className="tickets-heading">
                <div>
                    <h1>Available Tickets</h1>
                    <p>Browse customer issues that need support.</p>
                </div>

                <button onClick={fetchTickets}>
                    ↻ Refresh
                </button>
            </div>

            <div className="available-ticket-count">
                <span>Available Support Tickets</span>
                <strong>{tickets.length}</strong>
            </div>

            {loading ? (
                <p className="ticket-message">Loading tickets...</p>
            ) : error ? (
                <p className="ticket-error">{error}</p>
            ) : tickets.length === 0 ? (
                <div className="no-tickets">
                    <h2>No Open Tickets</h2>
                    <p>
                        There are currently no tickets waiting for support.
                    </p>
                </div>
            ) : (
                <div className="ticket-cards">

                    {tickets.map(ticket => (
                        <div className="ticket-card" key={ticket._id}>

                            <div className="ticket-card-top">
                                <span className="open-status">
                                    ● Open
                                </span>

                                <span className={`ticket-badge priority-${ticket.priority?.toLowerCase()}`}>
                                    {ticket.priority} Priority
                                </span>
                            </div>

                            <h2>{ticket.subject}</h2>

                            <p className="ticket-description">
                                {ticket.description}
                            </p>

                            <div className="ticket-customer">
                                <strong>Customer</strong>
                                <span>{ticket.customerName}</span>
                                <small>{ticket.customerEmail}</small>
                            </div>

                            <div className="ticket-card-bottom">
                                <span>
                                    Created: {
                                        new Date(ticket.createdAt).toLocaleDateString()
                                    }
                                </span>

                                <button
                                    onClick={() => handleGenerateReply(ticket)}
                                >
                                    Generate AI Reply →
                                </button>
                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default Tickets;
