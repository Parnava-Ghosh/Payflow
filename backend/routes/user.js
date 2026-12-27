import express from "express";
import { registerController, loginController, updateController } from "../controllers/auth.controller.js";
import { searchUsers } from "../controllers/user.controller.js";
import authMiddleware from "../middleware.js";

const userRouter = express.Router();

userRouter.post("/signup", registerController);

userRouter.post("/signin",loginController);

userRouter.put("/updateInfo", updateController);

userRouter.get("/search", authMiddleware, searchUsers);

export default userRouter;