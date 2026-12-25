import type { RequestHandler } from "express";
import { AppError } from "../utils/AppError";
import { verifyAccessToken } from "../utils/jwt";
import type { UserRole } from "../models/users/user.model";

export const authenticate: RequestHandler = (req, _res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
        throw new AppError("Authentication required", 401)
    }
    const payload = verifyAccessToken(header.slice(7));
    req.user = { id: payload.sub, role: payload.role };
    next();
};

export const authorize = (...roles: UserRole[]): RequestHandler => (req, _res, next) => {
    if (!req.user) throw new AppError("Authentication required", 401);
    if (!roles.includes(req.user.role)) throw new AppError("Forrbiden", 403);
    next();
};