
// import "dotenv/config";

// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";
// import connectDB from "../config/db.js";
// import User from "../models/User.js";

// const seedAdmin = async () => {
//   try {
//     await connectDB();

//     const name = process.env.ADMIN_NAME;
//     const email = process.env.ADMIN_EMAIL?.toLowerCase();
//     const password = process.env.ADMIN_PASSWORD;

//     if (!name || !email || !password) {
//       throw new Error("Admin environment variables are missing");
//     }

//     if (password.length < 8 || password.length > 72) {
//       throw new Error("Admin password must be between 8 and 72 characters");
//     }

//     const existingAdmin = await User.findOne({ email });

//     if (existingAdmin) {
//       console.log("Admin account already exists");
//       return;
//     }

//     const hashedPassword = await bcrypt.hash(password, 12);

//     await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       role: "admin"
//     });

//     console.log("Admin account created successfully");
//     console.log(`Admin email: ${email}`);
//   } catch (error) {
//     console.error("Admin seeding failed:", error.message);
//     process.exitCode = 1;
//   } finally {
//     await mongoose.disconnect();
//   }
// };

// seedAdmin();



import "dotenv/config";

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const seedAdmin = async () => {
    try {
        await connectDB();

        const name = process.env.ADMIN_NAME;
        const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const password = process.env.ADMIN_PASSWORD;

        if (!name || !email || !password) {
            throw new Error("Admin environment variables are missing");
        }

        if (password.length < 8 || password.length > 72) {
            throw new Error("Admin password must be between 8 and 72 characters");
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            existingAdmin.name = name;
            existingAdmin.password = hashedPassword;
            existingAdmin.role = "admin";

            await existingAdmin.save();

            console.log("Existing admin account updated successfully");
        } else {
            await User.create({
                name,
                email,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin account created successfully");
        }

        console.log(`Admin email: ${email}`);
    } catch (error) {
        console.error("Admin seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedAdmin();
