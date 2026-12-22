import mongoose from "mongoose";
import config from "./environment";
import { logger } from "../utils/logger";

const connectDB = async (): Promise<void> => {
    try {
        if (!config.db) {
            throw new Error('MONGO_URI is not defined in environment variables')
        }
        await mongoose.connect(config.db)
        logger.info('Connected to MongoDB')
    } catch (error) {
        logger.error({ err: error }, 'Could not connect to DB')
        logger.error(error);
        process.exit(1);
    }
}

export default connectDB;
