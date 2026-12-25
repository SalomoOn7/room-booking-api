import type { UserRole } from "../models/users/user.model";

declare global {
    namespace Express {
        interface Request {
            user?: { id: string; role: UserRole };
        }
    }
}
export { };