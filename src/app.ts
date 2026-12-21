import exspres from "express"
import cors from "cors"
import helmet from "helmet"

const app = exspres();
app.use(helmet());
app.use(cors());
app.use(exspres.json());

app.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default app;