import express from "express";
import multer from "multer";
import {
  saveResume,
  getResumeData,
  getResumeHistory,
} from "../controllers/resumeController.js";

import { authUser } from "../middelwares/auth.js";

const upload = multer({ dest: "uploads/" });
const resumeRouter = express.Router();

resumeRouter.post(
  "/saveResume",
  authUser,
  upload.fields([{ name: "resume" }]),
  saveResume,
);
resumeRouter.get("/latest", authUser, getResumeData);
resumeRouter.get("/history", authUser, getResumeHistory); // for the history tab

export default resumeRouter;
