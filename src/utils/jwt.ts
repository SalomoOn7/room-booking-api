import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import config from "../config/environment";
import { AppError } from "./AppError";
import type { UserRole } from "../models/users/user.model";

export interface TokenPayload {
    sub: string;
    role: UserRole;
}

function verifyToken(token: string, secret: string): TokenPayload {
    try {
        const decoded = jwt.verify(token, secret);
        if (typeof decoded === "string" || !decoded.sub || !decoded.role) {
            throw new Error("Malformed token");
        }
        return { sub: decoded.sub, role: decoded.role as UserRole };
    } catch {
        throw new AppError("Invalid or expired token", 401);
    }
}

export function signAccessToken(payload: TokenPayload): string {
    return jwt.sign(payload, config.jwtSecret, { expiresIn: "15m" })
}

export function signRefreshToken(payload: TokenPayload): string {
    return jwt.sign(payload, config.jwtRefreshSecret, {
        expiresIn: "7d",
        jwtid: crypto.randomUUID(),
    });
}

export const verifyAccessToken = (token: string) => verifyToken(token, config.jwtSecret);
export const verifyRefreshToken = (token: string) => verifyToken(token, config.jwtRefreshSecret);

export function hashToken(token: string): string {
    return crypto.createHash("sha256").update(token).digest("hex");
}