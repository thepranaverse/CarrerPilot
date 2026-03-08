import express from "express";
import { login, register } from "./../controllers/userController.js";
import { linkedinCallback } from "../controllers/OAuthcontroller.js";

const userRouter = express.Router();

userRouter.post("/login", login);
userRouter.post("/register", register);
userRouter.get("/callback", linkedinCallback);

export default userRouter;
