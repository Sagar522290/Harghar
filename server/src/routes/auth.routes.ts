import { Router } from "express";
import rateLimit from "express-rate-limit";
import { adminLogin, adminLogout, adminMe } from "../controllers/auth.controller";
import { requireAdmin } from "../middleware/auth.middleware";

const router = Router();

const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many sign-in attempts. Please try again later." },
});

router.post("/auth/admin/login", loginRateLimiter, adminLogin);
router.get("/auth/admin/me", requireAdmin, adminMe);
router.post("/auth/admin/logout", adminLogout);

export default router;
