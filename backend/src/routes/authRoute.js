import express from "express";
import {
  signIn,
  signOut,
  signUp,
  updateProfile,
  checkUserAuth,
} from "../controllers/authController.js";
import { checkAuth } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/signUp", signUp);

router.post("/signIn", signIn);

router.get("/signOut", signOut);

router.post("/profile", checkAuth, updateProfile);

router.get("/check-auth", checkAuth, checkUserAuth);

export default router;
