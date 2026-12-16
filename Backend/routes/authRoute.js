import express from "express";
import { rateLimit } from "express-rate-limit";

import {
  signup,
  login,
  logout,
  getMe,
} from "../controllers/authControllers.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

const createLimiter = ({ windowMs, limit, message }) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      return res.status(429).json({
        success: false,
        code: "RATE_LIMITED",
        message,
      });
    },
  });

const signupLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: "Too many signup attempts. Please try again later.",
});

const loginLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: "Too many login attempts. Please try again later.",
});

router.post("/signup", signupLimiter, signup);
router.post("/login", loginLimiter, login);

router.post("/logout", protect, logout);
router.get("/me", protect, getMe);

export default router;
