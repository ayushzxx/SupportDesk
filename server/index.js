// import "dotenv/config";
// import app from './app.js';
// import connectDB from './config/db.js'

// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//     try {
//         if (!process.env.JWT_SECRET) {
//             throw new Error("JWT_SECRET is missing in .env")
//         }

//         if (!process.env.CLIENT_URL) {
//             throw new Error("CLIENT_URL is missing in .env");
//         }
//         await connectDB();
//         app.listen(PORT, () => {
//             console.log(`Server running on http://localhost:${PORT}`);
//         })
//     } catch (error) {
//         console.error("Server startup failed:", error.message);
//         process.exit(1);
//     }
// }

// startServer();


// import "dotenv/config";
// import app from "./app.js";
// import connectDB from "./config/db.js";

// const PORT = process.env.PORT || 5000;

// let isConnected = false;

// const ensureDB = async () => {
//     if (!process.env.JWT_SECRET) {
//         throw new Error("JWT_SECRET is missing in environment variables");
//     }
//     if (!process.env.CLIENT_URL) {
//         throw new Error("CLIENT_URL is missing in environment variables");
//     }
//     if (!isConnected) {
//         await connectDB();
//         isConnected = true;
//     }
// };

// // Local development server
// if (process.env.NODE_ENV !== "production") {
//     ensureDB()
//         .then(() => {
//             app.listen(PORT, () => {
//                 console.log(`Server running on http://localhost:${PORT}`);
//             });
//         })
//         .catch((error) => {
//             console.error("Server startup failed:", error.message);
//             process.exit(1);
//         });
// }

// export default app;


import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

let isConnected = false;

const ensureDB = async () => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing in environment variables");
    }
    if (!process.env.CLIENT_URL) {
        throw new Error("CLIENT_URL is missing in environment variables");
    }
    if (!isConnected) {
        await connectDB();
        isConnected = true;
    }
};

// Local development server
if (process.env.NODE_ENV !== "production") {
    ensureDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server running on http://localhost:${PORT}`);
            });
        })
        .catch((error) => {
            console.error("Server startup failed:", error.message);
            process.exit(1);
        });
}

// Wrap app so Vercel serverless cold starts connect to MongoDB before routing
const handler = async (req, res) => {
    try {
        await ensureDB();
        return app(req, res);
    } catch (error) {
        console.error("Server initialization failed:", error.message);
        return res.status(500).json({ message: "Database connection failed" });
    }
};

export default handler;