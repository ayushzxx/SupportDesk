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


import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "production") {
    connectDB()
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

export default app;