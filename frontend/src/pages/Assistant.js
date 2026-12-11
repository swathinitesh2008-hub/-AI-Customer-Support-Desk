
import React, { useState } from "react";
import axios from "axios";

function Assistant() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([
        {
            sender: "ai",
            text: "Hello! I'm your AI Support Assistant. How can I help you today?"
        }
    ]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async (e) => {
        e.preventDefault();

        if (!question.trim()) return;

        const userQuestion = question.trim();

        setMessages((prev) => [
            ...prev,
            { sender: "user", text: userQuestion }
        ]);

        setQuestion("");
        setLoading(true);

        try {
            const token = localStorage.getItem("token");

            const response = await axios.post(
                "https://ai-customer-support-desk.onrender.com/api/ai/chat",
                { question: userQuestion },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessages((prev) => [
                ...prev,
                {
                    sender: "ai",
                    text: response.data.answer
                }
            ]);

        } catch (error) {
            console.error("AI Assistant Error:", error);

            setMessages((prev) => [
                ...prev,
                {
                    sender: "ai",
                    text: "Sorry, I couldn't process your question. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="assistant-page">
            <div className="assistant-container">

                <div className="assistant-header">
                    <h2>Customer AI Assistant</h2>
<p>
    Get instant answers to your questions about orders,
    payments, refunds and account support.
</p>
                </div>

                <div className="chat-messages">
                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`chat-message ${message.sender}`}
                        >
                            <div className="message-label">
                                {message.sender === "ai" ? "AI Assistant" : "You"}
                            </div>

                            <div className="message-text">
                                {message.text}
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="chat-message ai">
                            <div className="message-label">AI Assistant</div>
                            <div className="message-text">
                                Thinking...
                            </div>
                        </div>
                    )}
                </div>

                <form className="chat-input-area" onSubmit={sendMessage}>
                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Type your question here..."
                        disabled={loading}
                    />

                    <button type="submit" disabled={loading || !question.trim()}>
                        {loading ? "Sending..." : "Send"}
                    </button>
                </form>

            </div>
        </div>
    );
}

export default Assistant;
