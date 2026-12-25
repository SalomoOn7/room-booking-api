import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";
import mongoose from "mongoose";
import { AppError } from "../utils/AppError";
import { logger } from "../utils/logger";

export const notFound: RequestHandler = (req, _res, next) => {
    next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404));
};

function isDuplicateKeyError(err: unknown): boolean {
    return typeof err === "object" && err !== null && "code" in err && err.code === 11000;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({ message: err.message, details: err.details });
        return;
    }

    if (err instanceof ZodError) {
        res.status(400).json({
            message: "Validation failed",
            details: err.issues.map((i) => ({
                path: i.path.map(String).join("."),
                message: i.message,
            })),
        });
        return;
    }

    if (err instanceof mongoose.Error.ValidationError) {
        res.status(400).json({ message: err.message });
        return;
    }
    if (isDuplicateKeyError(err)) {
        res.status(409).json({ message: "Data already exist" });
        return;
    }
    logger.error({ err }, "Unhandled error");
    res.status(500).json({ message: "Internal server error" })
}

