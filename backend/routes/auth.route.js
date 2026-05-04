import { Router } from "express";
import {
  signup,
  signin,
  signout,
  verifyEmail,
  forgotPassword,
  resetPassword,
} from "../controllers/auth.controller.js";

const router = Router();

router.post("/signup", signup);

router.post("/verify-email/:token", verifyEmail);

router.post("/signin", signin);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

router.post("/signout", signout);

export default router;
