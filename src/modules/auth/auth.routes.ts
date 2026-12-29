import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { authenticate } from "../../middlewares/auth.middleware";
import { loginSchema, registerSchema, refreshSchema } from "./auth.schema";
import { loginHandler, meHandler, registerHandler, logoutHandler, refreshHandler } from "./auth.controller";

const router = Router();

router.post("/register", validate(registerSchema), registerHandler);
router.post("/login", validate(loginSchema), loginHandler);
router.post("/refresh", validate(refreshSchema), refreshHandler);
router.post("/logout", validate(refreshSchema), logoutHandler);
router.get("/me", authenticate, meHandler);

export default router;