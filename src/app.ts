import exspres from "express"
import cors from "cors"
import helmet from "helmet"
import routes from "./routes";
import { errorHandler, notFound } from "./middlewares/error.middleware";

const app = exspres();
app.use(helmet());
app.use(cors());
app.use(exspres.json());

app.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;