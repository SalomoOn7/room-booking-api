import { User } from "../../models/users/user.model";
import { AppError } from "../../utils/AppError";
import { signAccessToken } from "../../utils/jwt";
import { RegisterInput, LoginInput } from "./auth.schema";

function toPublicUser(user: { id: string; name: string; email: string; role: string }) {
    return { id: user.id, name: user.name, email: user.email, role: user.role };
}

export async function register(input: RegisterInput) {
    const exists = await User.exists({ email: input.email });
    if (exists) throw new AppError("Email already registered", 409)

    const user = await User.create({ ...input, role: "user" });
    return toPublicUser(user);
}

export async function login(input: LoginInput) {
    const user = await User.findOne({ email: input.email }).select("+password");
    const valid = user ? await user.comparePassword(input.password) : false;
    if (!user || !valid) throw new AppError("Invalid email or password", 401)

    const accessToken = signAccessToken({ sub: user.id, role: user.role });
    return { user: toPublicUser(user), accessToken };
}

export async function getProfile(userId: string) {
    const user = await User.findById(userId);
    if (!user) throw new AppError("User not found", 404);
    return toPublicUser(user);
}