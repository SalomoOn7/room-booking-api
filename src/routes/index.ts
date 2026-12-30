import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import roomRoutes from "../modules/rooms/room.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/rooms", roomRoutes);

export default router;