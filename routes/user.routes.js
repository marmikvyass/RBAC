import { login, signup, getProfile, adminAction } from "../controller/user.controller.js";
import express from "express";
import { verifyToken, authorizationRoles } from "../middleware/auth.middleware.js";

const router = express.Router()

router.post("/signup", signup)
router.post("/login", login)
router.get("/profile",verifyToken, getProfile)
router.get("/admin",verifyToken, authorizationRoles("admin"), adminAction)


export default router