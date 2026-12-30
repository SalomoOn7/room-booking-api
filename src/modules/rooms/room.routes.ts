import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { authenticate, authorize } from "../../middlewares/auth.middleware";
import { createRoomSchema, updateRoomSchema } from "./room.schema";
import { createRoomHandler, deleteRoomHandler, getRoomHandler, listRoomsHandler, updateRoomHandler } from "./room.controller";

const router = Router();

router.get("/", listRoomsHandler);
router.get("/:id", getRoomHandler);

router.post("/", authenticate, authorize("admin"), validate(createRoomSchema), createRoomHandler);
router.patch("/:id", authenticate, authorize("admin"), validate(updateRoomSchema), updateRoomHandler);
router.delete("/:id", authenticate, authorize("admin"), deleteRoomHandler);

export default router;