// import jwt from "jsonwebtoken"

// export const generateToken = (userId) => {
//     if (!process.env.JWT_SECRET) {
//         throw new Error("JWT_SECRET is not configured");
//     }

//     return jwt.sign(
//         { userId },
//         process.env.JWT_SECRET,
//         { expiresIn: "1d" }
//     )
// };

// export const cookieOptions = {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "lax",
//     path: "/",
//     maxAge: 24 * 60 * 60 * 1000
// }


import jwt from "jsonwebtoken";

export const generateToken = (userId) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured");
    }

    return jwt.sign(
        { userId },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

const isProduction = process.env.NODE_ENV === "production";

export const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
    maxAge: 24 * 60 * 60 * 1000,
};