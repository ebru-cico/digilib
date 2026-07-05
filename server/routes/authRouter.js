import express from "express";
import {
  login,
  logout,
  register,
  verifyOtp,
  getUser,
  forgotPassword,
  resetPassword,
  updatePassword,
} from "../controllers/authController.js";
import { isAuthenticated } from "../middlewares/authMiddleware.js";
import {
  registerLimiter,
  loginLimiter,
  otpLimiter,
  passwordLimiter,
} from "../middlewares/rateLimiter.js";

const router = express.Router();

router.post("/register", registerLimiter, register);
router.post("/verify-otp", otpLimiter, verifyOtp);
router.post("/login", loginLimiter, login);
router.get("/logout", isAuthenticated, logout);
router.get("/me", isAuthenticated, getUser);
router.post("/password/forgot", passwordLimiter, forgotPassword);
router.put("/password/reset/:token", passwordLimiter, resetPassword);
router.put("/password/update", isAuthenticated, updatePassword);

export default router;
