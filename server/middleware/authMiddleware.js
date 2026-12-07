// import jwt from "jsonwebtoken"
// import User from "../models/User.js";
// import { success } from "zod";

// export const protect = async (req, res, next) => {
//     try {
//         const token = req.cookies?.auth_token;
//         if (!token) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Please log in to continue"
//             })
//         }

//         const decoded = jwt.verify(
//             token,
//             process.env.JWT_SECRET
//         )

//         const user = await User.findById(decoded.userId);

//         if (!user) {
//             return res.status(401).json({
//                 success: false,
//                 message: "User account not found"
//             })
//         }

//         req.user = user;

//         next();

//     } catch (error) {
//         return res.status(401).json({
//             success: false,
//             message: "Invalid or expired authentication token"
//         });
//     }
// }

// export const adminOnly = (req, res, next) => {
//     if (req.user?.role !== "admin") {
//         return res.status(403).json({
//             success: false,
//             message: "Admin access required"
//         })
//     }
//     next();
// }


import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    try {
        let token = req.cookies?.auth_token;

        if (!token && req.headers.authorization?.startsWith("Bearer ")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Please log in to continue",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found",
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token",
        });
    }
};

export const adminOnly = (req, res, next) => {
    if (req.user?.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Admin access required",
        });
    }
    next();
};