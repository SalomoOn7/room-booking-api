import app from "./app";
import config from "./config/environment";
import connectDB from "./config/connectDB";
import { logger } from "./utils/logger";

async function bootstrap() {
    await connectDB();
    app.listen(config.port, () => {
        logger.info(`Server running on port ${config.port}`);
    });
}

bootstrap();