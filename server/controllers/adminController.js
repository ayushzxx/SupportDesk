
import mongoose from "mongoose";
import Ticket from "../models/Ticket.js";

// GET ALL TICKETS WITH SEARCH AND FILTERS
export const getAllTickets = async (req, res, next) => {
    try {
        const { status, priority, search } = req.query;

        const filter = {};

        if (status) {
            if (!["Open", "In Progress", "Resolved"].includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid status filter"
                });
            }

            filter.status = status;
        }

        if (priority) {
            if (!["Low", "Medium", "High"].includes(priority)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid priority filter"
                });
            }

            filter.priority = priority;
        }

        if (search) {
            const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.title = {
                $regex: safeSearch,
                $options: "i"
            };
        }

        const tickets = await Ticket.find(filter)
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: tickets.length,
            tickets
        });
    } catch (error) {
        next(error);
    }
};

// GET SINGLE TICKET (ADMIN)
export const getAdminTicketById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket ID"
            });
        }

        const ticket = await Ticket.findById(id)
            .populate("userId", "name email");

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        return res.status(200).json({
            success: true,
            ticket
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE TICKET STATUS (ADMIN)
export const updateTicketStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "Open",
            "In Progress",
            "Resolved"
        ];

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket ID"
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket status"
            });
        }

        const ticket = await Ticket.findByIdAndUpdate(
            id,
            { status },
            {
                new: true,
                runValidators: true
            }
        ).populate("userId", "name email");

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Ticket status updated successfully",
            ticket
        });
    } catch (error) {
        next(error);
    }
};

// ADMIN DASHBOARD STATISTICS
export const getAdminDashboard = async (req, res, next) => {
    try {
        const totalTickets = await Ticket.countDocuments();

        const openTickets = await Ticket.countDocuments({
            status: "Open"
        });

        const inProgressTickets = await Ticket.countDocuments({
            status: "In Progress"
        });

        const resolvedTickets = await Ticket.countDocuments({
            status: "Resolved"
        });

        const highPriorityTickets = await Ticket.countDocuments({
            priority: "High"
        });

        return res.status(200).json({
            success: true,
            stats: {
                totalTickets,
                openTickets,
                inProgressTickets,
                resolvedTickets,
                highPriorityTickets
            }
        });
    } catch (error) {
        next(error);
    }
};
