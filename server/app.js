import "dotenv/config"
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet"
import authRoutes from "./routes/authRoutes.js";
import {
    notFound,
    errorHandler
} from "./middleware/errorMiddleware.js"
import ticketRoutes from "./routes/ticketRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();

// app.use(helmet());

// app.use(
//     cors({
//         origin: process.env.CLIENT_URL,
//         credentials: true
//     })
// );

app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
    })
);

const allowedOrigins = [
    process.env.CLIENT_URL?.replace(/\/$/, ""),
    "http://localhost:3000",
].filter(Boolean);

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
            callback(null, true);
        } else {
            callback(new Error(`Not allowed by CORS: ${origin}`));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


//Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Support Ticket API is running"
    })
});


//Routes
app.use("/api/auth", authRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/admin", adminRoutes);



// Error Handling
app.use(notFound);
app.use(errorHandler);

export default app;