
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createTicket,
    getTickets,
    getTicketById,
    updateTicket,
    assignTicket,
    deleteTicket
} = require("../controllers/ticketController");

// All ticket routes require login
router.use(protect);

router.post("/", createTicket);
router.get("/", getTickets);
router.get("/:id", getTicketById);
router.put("/:id", updateTicket);
router.put("/:id/assign", assignTicket);
router.delete("/:id", deleteTicket);

module.exports = router;
