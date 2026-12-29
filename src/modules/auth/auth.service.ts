import { User, UserRole } from "../../models/users/user.model"
import { RefreshToken } from "./refresh-token.model";
import { AppError } from "../../utils/AppError";
import { hashToken, signAccessToken, signRefreshToken, verifyRefreshToken } from "../../utils/jwt";
import { RegisterInput, LoginInput } from "./auth.schema";

const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function toPublicUser(user: { id: string; name: string; email: string; role: string }) {
    return { id: user.id, name: user.name, email: user.email, role: user.role };
}

async function issuesTokens(user: { id: string, role: UserRole }) {
    const payload = { sub: user.id, role: user.role }
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    await RefreshToken.create({
        user: user.id,
        tokenHash: hashToken(refreshToken),
        expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
    });
    return { accessToken, refreshToken };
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

    const tokens = await issuesTokens(user);
    return { user: toPublicUser(user), ...tokens };
}

export async function refresh(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);
    const stored = await RefreshToken.findOneAndDelete({ tokenHash: hashToken(refreshToken) });
    if (!stored) {
        await RefreshToken.deleteMany({ user: payload.sub });
        throw new AppError("Refresh token reuse detected", 401)
    }
    const user = await User.findById(payload.sub);
    if (!user) throw new AppError("User not found", 401);
    return issuesTokens(user);
}

export async function logout(refreshToken: string) {
    await RefreshToken.deleteOne({ tokenHash: hashToken(refreshToken) });
}

export async function getProfile(userId: string) {
    const user = await User.findById(userId);
    if (!user) throw new AppError("User not found", 404);
    return toPublicUser(user);
}