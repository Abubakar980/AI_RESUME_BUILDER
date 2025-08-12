import express from "express";
import dotenv from "dotenv";
import {
  redirectGoogle,
  googleCallback,
  verifyUser,
  logout,
  register,
  verifyEmail,
  login,
  changePassword,
  requestPasswordReset,
  checkPasswordResetDetails,
  forgotPasswordChangePassword,
  codeForForgotPassword,
} from "../controllers/auth.controller.js";
import protectedRoute from "../middlewares/protected.route.js";

dotenv.config();

const router = express.Router();

router.get("/google", redirectGoogle);
router.get("/google/callback", googleCallback);
router.get("/verify", verifyUser);
router.get("/logout", logout);
router.route("/register").post(register);
router.route("/verify-email").post(verifyEmail);
router.route("/login").post(login);
router.route("/change-password").post(protectedRoute, changePassword);
router.route("/request-password-reset").post(requestPasswordReset);
router.route("/code-for-forgot-password").post(codeForForgotPassword);
router.route("/check-password-reset-details").get(checkPasswordResetDetails);
router.route("/forgot-password-change-password").post(forgotPasswordChangePassword);

export default router;
