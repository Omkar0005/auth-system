import { Router } from "express";
import { register, login, refresh, logoutUser } from "./auth.controller";
import { authLimiter } from "../../middlewares/rateLimiter";

const router: Router = Router();

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);
router.post("/refresh", refresh);
router.post("/logout", logoutUser);
export default router;
