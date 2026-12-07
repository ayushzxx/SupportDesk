
import { z } from "zod";

export const createTicketSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, "Title must contain at least 3 characters")
        .max(100, "Title cannot exceed 100 characters"),

    description: z
        .string()
        .trim()
        .min(10, "Description must contain at least 10 characters")
        .max(2000, "Description cannot exceed 2000 characters"),

    priority: z
        .enum(["Low", "Medium", "High"])
        .default("Medium")
});

export const updateTicketSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3)
        .max(100)
        .optional(),

    description: z
        .string()
        .trim()
        .min(10)
        .max(2000)
        .optional(),

    priority: z
        .enum(["Low", "Medium", "High"])
        .optional()
}).refine(
    (data) => Object.keys(data).length > 0,
    { message: "At least one field is required" }
);

export const updateStatusSchema = z.object({
    status: z.enum(["Open", "In Progress", "Resolved"])
});
