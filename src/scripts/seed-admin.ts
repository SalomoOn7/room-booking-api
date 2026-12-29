import "dotenv/config";
import config from "../config/environment";
import mongoose from "mongoose";
import { User } from "../models/users/user.model";
import { logger } from "../utils/logger";

async function seedAdmin() {
    const email = process.env.ADMIN_EMAIL?.toLocaleLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME ?? "Admin";

    if (!email || !password) {
        throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required");
    }

    await mongoose.connect(config.db);

    const existing = await User.exists({ email });
    if (existing) {
        logger.info(`Existing user ${email} promoted to admin`);
    } else {
        await User.create({ name, email, password, role: "admin" });
        logger.info(`Admin ${email} created`);
    }
    await mongoose.disconnect();
}

seedAdmin().catch((err) => {
    logger.error({ err }, "Seeding admin failed")
    process.exit(1);
});