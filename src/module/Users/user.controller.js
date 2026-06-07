import { Router } from "express";
import * as userService from "./user.service.js";
import { auth } from "../../middleware/auth.js";
const router = Router();
router.post("/signup", userService.signup);
router.post("/login", userService.login);
router.get("/profile", auth, userService.getProfile);
router.put("/update", auth, userService.updateUser);
router.delete("/delete", auth, userService.deleteUser);

export default router;
