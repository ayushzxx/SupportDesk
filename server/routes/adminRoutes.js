
import express from "express";

import {
    protect,
    adminOnly
} from "../middleware/authMiddleware.js";

import {
    getAllTickets,
    getAdminTicketById,
    updateTicketStatus,
    getAdminDashboard
} from "../controllers/adminController.js";

const router = express.Router();

// Every admin route requires authentication and admin role
router.use(protect, adminOnly);

router.get("/dashboard", getAdminDashboard);
router.get("/tickets", getAllTickets);
router.get("/tickets/:id", getAdminTicketById);
router.patch("/tickets/:id/status", updateTicketStatus);

export default router;
