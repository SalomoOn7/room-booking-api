import dotenv from "dotenv"
import { z } from "zod";
dotenv.config();

const envSchema = z.object({
    PORT: z.coerce.number().default(3000),
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    MONGODB_URI: z.string().min(1),
    JWT_ACCESS_SECRET: z.string().min(32),
    JWT_REFRESH_SECRET: z.string().min(32),
})

const env = envSchema.parse(process.env);

const config = {
    port: env.PORT,
    nodeEnv: env.NODE_ENV,
    db: env.MONGODB_URI,
    jwtSecret: env.JWT_ACCESS_SECRET,
    jwtRefreshSecret: env.JWT_REFRESH_SECRET,

}

export default config