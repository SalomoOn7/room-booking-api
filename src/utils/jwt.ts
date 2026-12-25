import jwt from "jsonwebtoken";
import config from "../config/environment";
import { AppError } from "./AppError";
import { UserRole } from "../models/users/user.model";

export interface TokenPayload {
    sub: string;
    role: UserRole;
}

export function signAccessToken(payload: TokenPayload): string {
    return jwt.sign(payload, config.jwtSecret, { expiresIn: "15m" })
}

export function verifyAccessToken(token: string): TokenPayload {
    try {
        const decoded = jwt.verify(token, config.jwtSecret);
        if (typeof decoded === "string" || !decoded.sub || !decoded.role) {
            throw new Error("Malformed token")
        }
        return { sub: decoded.sub, role: decoded.role as UserRole }
    } catch {
        throw new AppError("Invalid or expired token", 401)
    }
}