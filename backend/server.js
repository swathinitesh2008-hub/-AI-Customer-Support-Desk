
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("AI Customer Support Desk Backend Running");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Ticket routes
app.use("/api/tickets", ticketRoutes);

// AI Assistant routes
app.use("/api/ai", aiRoutes);

// Start server after database connection
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 3500;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();

module.exports = app;
