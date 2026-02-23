import express from "express";
const router = express.Router();

import { registerUser,authUser,getUserProfile } from "../controllers/userController.js";
import  { protect, admin } from "../middleware/authMiddleware.js";
import { getUsers } from "../controllers/userController.js";

router.post("/register", registerUser);
router.post("/login",authUser);
router.get("/profile",protect,getUserProfile);
router.get("/",protect,admin,getUsers);

export default router;