
const Ticket = require("../models/Ticket");
const User = require("../models/User");

// CREATE TICKET - CUSTOMER ONLY
const createTicket = async (req, res) => {
    try {
        if (req.user.role !== "customer") {
            return res.status(403).json({
                message: "Only customers can create tickets"
            });
        }

        const { subject, description, priority } = req.body;

        if (!subject || !description) {
            return res.status(400).json({
                message: "Please provide subject and description"
            });
        }

        // Get customer details from the logged-in account
        const customer = await User.findById(req.user.id);

        if (!customer || customer.role !== "customer") {
            return res.status(403).json({
                message: "Customer account not found"
            });
        }

        const ticket = await Ticket.create({
            customerName: customer.name,
            customerEmail: customer.email,
            createdBy: customer._id,
            subject,
            description,
            priority: priority || "Medium"
        });

        res.status(201).json({
            message: "Ticket created successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create ticket",
            error: error.message
        });
    }
};


// GET TICKETS - ROLE BASED
const getTickets = async (req, res) => {
    try {
        let filter = {};

        if (req.user.role === "customer") {
            // Customers see only their own tickets
            filter.createdBy = req.user.id;

        } else if (req.user.role === "agent") {
            // Agents see open tickets
            filter.status = "Open";

        } else {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const tickets = await Ticket.find(filter)
            .populate("assignedTo", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: tickets.length,
            tickets
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch tickets",
            error: error.message
        });
    }
};


// GET SINGLE TICKET
const getTicketById = async (req, res) => {
    try {
        let filter = { _id: req.params.id };

        if (req.user.role === "customer") {
            filter.createdBy = req.user.id;
        } else if (req.user.role !== "agent") {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const ticket = await Ticket.findOne(filter)
            .populate("assignedTo", "name email");

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found or access denied"
            });
        }

        res.status(200).json(ticket);

    } catch (error) {
        res.status(400).json({
            message: "Invalid ticket ID"
        });
    }
};


// UPDATE TICKET - AGENT ONLY
const updateTicket = async (req, res) => {
    try {
        if (req.user.role !== "agent") {
            return res.status(403).json({
                message: "Only agents can update tickets"
            });
        }

        const updates = {};

        const allowedFields = ["status", "priority"];

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const ticket = await Ticket.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            message: "Ticket updated successfully",
            ticket
        });

    } catch (error) {
        res.status(400).json({
            message: "Ticket update failed",
            error: error.message
        });
    }
};


// ASSIGN TICKET TO LOGGED-IN AGENT
const assignTicket = async (req, res) => {
    try {
        if (req.user.role !== "agent") {
            return res.status(403).json({
                message: "Only agents can assign tickets"
            });
        }

        const agent = await User.findById(req.user.id);

        if (!agent || agent.role !== "agent") {
            return res.status(403).json({
                message: "Agent account not found"
            });
        }

        const ticket = await Ticket.findOneAndUpdate(
            {
                _id: req.params.id,
                status: "Open",
                assignedTo: null
            },
            {
                assignedTo: agent._id,
                status: "In Progress"
            },
            {
                new: true,
                runValidators: true
            }
        ).populate("assignedTo", "name email");

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket is unavailable or already assigned"
            });
        }

        res.status(200).json({
            message: "Ticket assigned successfully",
            ticket
        });

    } catch (error) {
        res.status(400).json({
            message: "Ticket assignment failed",
            error: error.message
        });
    }
};


// DELETE TICKET - AGENT ONLY
const deleteTicket = async (req, res) => {
    try {
        if (req.user.role !== "agent") {
            return res.status(403).json({
                message: "Only agents can delete tickets"
            });
        }

        const ticket = await Ticket.findByIdAndDelete(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            message: "Ticket deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid ticket ID"
        });
    }
};


module.exports = {
    createTicket,
    getTickets,
    getTicketById,
    updateTicket,
    assignTicket,
    deleteTicket
};
