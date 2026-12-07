import mongoose from "mongoose"

const ticketSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Ticket title is required"],
            trim: true,
            minlength: 3,
            maxlength: 100
        },
        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
            minlength: 10,
            maxlength: 2000
        },
        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
        },
        status: {
            type: String,
            enum: ["Open", "In Progress", "Resolved"],
            default: "Open"
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
)

const Ticket = mongoose.model("Ticket", ticketSchema);

export default Ticket;