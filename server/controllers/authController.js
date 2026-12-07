// import User from "../models/User.js"
// import bcrypt from "bcryptjs"
// import { registerSchema, loginSchema } from "../validations/authValidation.js"
// import {
//     generateToken,
//     cookieOptions
// } from "../utils/generateToken.js"
// import { success } from "zod";

// Register
// export const register = async (req, res, next) => {
//     try {
//         const result = registerSchema.safeParse(req.body);
//         if (!result.success) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Validation failed",
//                 error: result.error.flatten().fieldErrors
//             })
//         }

//         const { name, email, password } = result.data;

//         const exitingUser = await User.findOne({ email });

//         if (exitingUser) {
//             return res.status(400).json({
//                 success: false,
//                 message: "User already exists"
//             })
//         }

//         const hashedPassword = await bcrypt.hash(password, 12)

//         const user = await User.create({
//             name,
//             email,
//             password: hashedPassword,
//             role: "user"
//         });

//         const token = generateToken(user._id.toString());

//         res.cookie("auth_token", token, cookieOptions);

//         return res.status(201).json({
//             success: true,
//             message: "Registration successful",
//             user: {
//                 id: user._id,
//                 name: user.name,
//                 email: user.email,
//                 role: user.role
//             }
//         })
//     } catch (error) {
//         next(error)
//     }
// }

// export const login = async (req, res, next) => {
//     try {
//         const result = loginSchema.safeParse(req.body);
//         if (!result.success) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Validation failed",
//                 error: result.error.flatten().fieldErrors
//             })
//         }

//         const { email, password } = result.data;
//         const user = await User.findOne({ email }).select("+password");

//         if (!user) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Invalid email or password"
//             })
//         }

//         const isPasswordValid = await bcrypt.compare(
//             password,
//             user.password
//         )

//         if (!isPasswordValid) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Invalid email or password"
//             });
//         }

//         const token = generateToken(user._id.toString());

//         res.cookie("auth_token", token, cookieOptions);

//         return res.status(200).json({
//             success: true,
//             message: "Login successful",
//             user: {
//                 id: user._id,
//                 name: user.name,
//                 email: user.email,
//                 role: user.role
//             }
//         })

//     } catch (error) {
//         next(error);
//     }
// }

// export const logout = (req, res) => {
//     res.clearCookie("auth_token", {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         sameSite: "lax",
//         path: "/"
//     })

//     return res.status(200).json({
//         success: true,
//         message: "Logout successful"
//     })
// }

// Get logged in user


// export const logout = (req, res) => {
//     const isProduction = process.env.NODE_ENV === "production";

//     res.clearCookie("auth_token", {
//         httpOnly: true,
//         secure: isProduction,
//         sameSite: isProduction ? "none" : "lax",
//         path: "/",
//     });

//     return res.status(200).json({
//         success: true,
//         message: "Logout successful",
//     });
// };


// export const getMe = async (req, res) => {
//     return res.status(200).json({
//         success: true,
//         user: {
//             id: req.user._id,
//             name: req.user.name,
//             email: req.user.email,
//             role: req.user.role
//         }
//     });
// };



import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { registerSchema, loginSchema } from "../validations/authValidation.js";
import { generateToken, cookieOptions } from "../utils/generateToken.js";

// Register
export const register = async (req, res, next) => {
    try {
        const result = registerSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                error: result.error.flatten().fieldErrors,
            });
        }

        const { name, email, password } = result.data;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "user",
        });

        const token = generateToken(user._id.toString());

        res.cookie("auth_token", token, cookieOptions);

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        next(error);
    }
};

// Login
export const login = async (req, res, next) => {
    try {
        const result = loginSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                error: result.error.flatten().fieldErrors,
            });
        }

        const { email, password } = result.data;
        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const token = generateToken(user._id.toString());

        res.cookie("auth_token", token, cookieOptions);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        next(error);
    }
};

// Logout
export const logout = (req, res) => {
    const isProduction = process.env.NODE_ENV === "production";

    res.clearCookie("auth_token", {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/",
    });

    return res.status(200).json({
        success: true,
        message: "Logout successful",
    });
};

// Get logged in user
export const getMe = async (req, res) => {
    return res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role,
        },
    });
};