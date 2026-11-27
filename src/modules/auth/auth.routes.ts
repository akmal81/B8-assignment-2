import { Router, type Request, type Response } from "express";
import { authController } from "./auth.controllers";

const router =Router();

router.post("/signup", authController.signupUser);
router.post("/login", authController.loginUser);
// router.get("/users", authController.)

export const authRoutes = router;