// import "dotenv/config"
// import express from "express";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import helmet from "helmet"
// import authRoutes from "./routes/authRoutes.js";
// import {
//     notFound,
//     errorHandler
// } from "./middleware/errorMiddleware.js"
// import ticketRoutes from "./routes/ticketRoutes.js";
// import adminRoutes from "./routes/adminRoutes.js";

// const app = express();

// app.use(helmet());

// app.use(
//     cors({
//         origin: process.env.CLIENT_URL,
//         credentials: true
//     })
// );


// app.use(cors(corsOptions));
// app.options("*", cors(corsOptions));

// app.use(express.json({ limit: "10kb" }));
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());


// //Health check
// app.get('/api/health', (req, res) => {
//     res.status(200).json({
//         success: true,
//         message: "Support Ticket API is running"
//     })
// });


// //Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/tickets", ticketRoutes);
// app.use("/api/admin", adminRoutes);



// // Error Handling
// app.use(notFound);
// app.use(errorHandler);

// export default app;


import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
    })
);

const allowedOrigins = [
    process.env.CLIENT_URL?.replace(/\/$/, ""),
    "http://localhost:3000",
].filter(Boolean);

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
                callback(null, true);
            } else {
                callback(null, false);
            }
        },
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Support Ticket API is running",
    });
});

// Ensure MongoDB connection on API routes
let isConnected = false;
app.use("/api", async (req, res, next) => {
    if (req.path === "/health" || req.method === "OPTIONS") {
        return next();
    }
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in environment variables");
        }
        if (!isConnected) {
            await connectDB();
            isConnected = true;
        }
        next();
    } catch (error) {
        console.error("API initialization error:", error.message);
        res.status(500).json({ success: false, message: error.message });
    }
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/admin", adminRoutes);

// Error Handling
app.use(notFound);
app.use(errorHandler);

export default app;