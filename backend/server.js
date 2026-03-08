import express from "express";
import cors from "cors";
import "dotenv/config";
import helmet from "helmet";

import connectDB from "./config/mongoConfig.js";
import userRouter from "./routes/userRouter.js";
import jobRouter from "./routes/jobRouter.js";
import oauthroute from "./routes/OAuthRoutes.js";
import resumeRouter from "./routes/resumeRouter.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(helmet());
app.use(express.json());
connectDB();

app.use("/api/user", userRouter);
app.use("/api/linkedin", oauthroute);
app.use("/api/resume", resumeRouter);
app.use("/api/jobs", jobRouter);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(PORT, () => {
  console.log(`server is running at ${PORT}`);
});
