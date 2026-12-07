import express from "express";
import { protect } from "../middleware/authMiddleware.js"
import {
    createTicket,
    getMyTickets,
    getTicketById,
    updateTicket,
    deleteTicket
} from "../controllers/ticketController.js"
const router = express.Router();

// Protect all routes after this middleware
router.use(protect);

router.post("/", createTicket);
router.get("/", getMyTickets);
router.get("/:id", getTicketById);
router.put("/:id", updateTicket);
router.delete("/:id", deleteTicket);

export default router;