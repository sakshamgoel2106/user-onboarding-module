import { Router } from "express";
import { Authcontroller } from "../controllers/auth.controllers.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", Authcontroller.register);
router.post("/login", Authcontroller.login);
router.post("/logout", authenticate, Authcontroller.logout);
router.get("/profile", authenticate, Authcontroller.getprofile);
router.post("/refresh-token", Authcontroller.refreshToken);

export default router;
