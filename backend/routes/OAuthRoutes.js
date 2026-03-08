import express from "express";
import { linkedinCallback } from "./../controllers/OAuthcontroller.js";

const oauthroute = express.Router();

oauthroute.get("/callback", linkedinCallback);

export default oauthroute;
