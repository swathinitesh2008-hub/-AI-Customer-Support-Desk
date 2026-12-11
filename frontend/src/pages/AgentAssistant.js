
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

function AgentAssistant() {
    const location = useLocation();

    // Receive ticket details from Tickets.js
    const ticket = location.state?.ticket;

    const [ticketSubject, setTicketSubject] = useState(
        ticket?.subject || ""
    );

    const [ticketDescription, setTicketDescription] = useState(
        ticket?.description || ""
    );

    const [suggestion, setSuggestion] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const generateReply = async (e) => {
        e.preventDefault();

        setLoading(true);
        setSuggestion("");
        setError("");

        try {
            const token = localStorage.getItem("token");

            const question = `
You are an AI assistant helping a customer support agent.

Generate a professional, polite and helpful reply to the customer.

Customer Name: ${ticket?.customerName || "Customer"}

Customer Email: ${ticket?.customerEmail || "Not provided"}

Ticket Subject: ${ticketSubject}

Customer Issue: ${ticketDescription}

Use the available FAQ information to guide your response.
Do not invent company policies, promises or unsupported information.
Write the response as a message that the agent can send to the customer.
If the FAQ does not contain enough information, clearly mention that the agent should verify the details.
`;

            const response = await axios.post(
                "https://ai-customer-support-desk.onrender.com/api/ai/chat",
                { question },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setSuggestion(response.data.answer);

        } catch (err) {
            console.error("AI Copilot Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to generate a reply. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="agent-assistant-page">

            <div className="agent-assistant-header">
                <h1>AI Agent Copilot</h1>

                <p>
                    Generate professional replies to customer
                    support tickets with AI assistance.
                </p>
            </div>

            {ticket && (
                <div className="selected-ticket-info">
                    <h3>Selected Customer Ticket</h3>

                    <p>
                        <strong>Customer:</strong>{" "}
                        {ticket.customerName}
                    </p>

                    <p>
                        <strong>Email:</strong>{" "}
                        {ticket.customerEmail}
                    </p>
                </div>
            )}

            <div className="agent-assistant-card">

                <form onSubmit={generateReply}>

                    <label>Ticket Subject</label>

                    <input
                        type="text"
                        value={ticketSubject}
                        onChange={(e) =>
                            setTicketSubject(e.target.value)
                        }
                        placeholder="Enter ticket subject"
                        required
                    />

                    <label>Customer Issue</label>

                    <textarea
                        value={ticketDescription}
                        onChange={(e) =>
                            setTicketDescription(e.target.value)
                        }
                        placeholder="Describe the customer's problem..."
                        rows="6"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Generating Reply..."
                            : "✦ Generate AI Reply"}
                    </button>

                </form>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {suggestion && (
                    <div className="ai-suggestion">
                        <h2>AI Suggested Reply</h2>

                        <p>{suggestion}</p>

                        <button
                            type="button"
                            onClick={() =>
                                navigator.clipboard.writeText(suggestion)
                            }
                        >
                            Copy Reply
                        </button>
                    </div>
                )}

            </div>

        </div>
    );
}

export default AgentAssistant;
