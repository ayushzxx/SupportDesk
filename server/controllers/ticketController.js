import mongoose from "mongoose"
import Ticket from "../models/Ticket.js"
import {
    createTicketSchema,
    updateTicketSchema,
} from "../validations/ticketValidation.js"


// Create a new ticket
export const createTicket = async (req, res, next) => {
    try {
        const result = createTicketSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                error: result.error.flatten().fieldErrors
            })
        }
        const ticket = await Ticket.create({
            ...result.data,
            userId: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Ticket created successfully",
            ticket
        })
    } catch (error) {
        next(error)
    }
}


// getlogged in user tickets
export const getMyTickets = async (req, res, next) => {
    try {
        const tickets = await Ticket.find({
            userId: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: tickets.length,
            message: "Tickets fetched successfully",
            tickets
        })
    } catch (error) {
        next(error)
    }
}


// get single ticket

export const getTicketById = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket ID"
            })
        }

        const ticket = await Ticket.findOne({
            _id: id,
            userId: req.user._id
        })

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Ticket fetched successfully",
            ticket
        })
    } catch (error) {
        next(error)
    }
}



//update ticket
export const updateTicket = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket ID"
            })
        }

        const result = updateTicketSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                error: result.error.flatten().fieldErrors
            })
        }

        const ticket = await Ticket.findOneAndUpdate(
            { _id: id, userId: req.user._id }
        );
        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            })
        }

        if (ticket.status !== "Open") {
            return res.status(403).json({
                success: false,
                message: "Only open tickets can be updated"
            })
        }

        Object.assign(ticket, result.data);
        await ticket.save();

        return res.status(200).json({
            success: true,
            message: "Ticket updated successfully",
            ticket
        })

    } catch (error) {
        next(error)
    }
}

//delete ticket
export const deleteTicket = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket ID"
            })
        }

        const ticket = await Ticket.findOne({
            _id: id,
            userId: req.user._id
        });

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            })
        }

        if (ticket.status !== "Open") {
            return res.status(403).json({
                success: false,
                message: "Only open tickets can be deleted"
            })
        }

        await ticket.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Ticket deleted successfully"
        })

    } catch (error) {
        next(error)
    }
}