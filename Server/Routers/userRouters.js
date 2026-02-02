import express from "express";
import {
  authenticate,
  createotp,
  getAllUsers,
  Login,
  Logout,
  Register,
  resetPassword,
  sendResetOTP,
  userprofile,
  verifyEmail,
} from "../controller/userController.js";
import userAuth from "../Middlewere/userAuth.js";

const router = express.Router();

router.post("/register", Register);

router.post("/login", Login);

router.post("/logout", Logout);
router.post("/send-verify-otp", userAuth, createotp);
router.post("/verify-email", userAuth, verifyEmail);
router.get("/is-auth", userAuth, authenticate);
router.get("/userprofile", userAuth, userprofile);
router.post("/send-reset-otp", sendResetOTP);
router.post("/reset-password", resetPassword);
router.get("/alluser", getAllUsers);

export default router;
