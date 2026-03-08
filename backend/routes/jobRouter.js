import express from "express";
import { authUser } from "../middelwares/auth.js";

import { getJobData } from "./../controllers/jobController.js";

const jobRouter = express.Router();

jobRouter.get("/search", authUser, getJobData);

export default jobRouter;
