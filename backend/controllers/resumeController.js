import resumeModel from "../Models/resumeModel.js";
import cloudinary from "../config/cloudinaryConfig.js";
import { analyzeResume } from "../config/openaiConfig.js";
import fs from "fs";
import path from "path";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const saveResume = async (req, res) => {
  try {
    // extract resume from frontend
    console.log("req.files:", req.files); // check multer working
    console.log("req.user:", req.user);

    const file = req.files.resume[0];
    console.log("file:", file);
    if (!file) return res.status(400).json({ message: "No file uploaded" });

    // STEP 1: Extract text from PDF
    const pdfBuffer = fs.readFileSync(path.resolve(file.path));
    const uint8Array = new Uint8Array(pdfBuffer);
    const pdfDoc = await pdfjsLib.getDocument({
      data: uint8Array,
      standardFontDataUrl:
        path.join(__dirname, "../node_modules/pdfjs-dist/standard_fonts/") +
        "/",
    }).promise;

    let resumeText = "";
    for (let i = 1; i <= pdfDoc.numPages; i++) {
      const page = await pdfDoc.getPage(i);
      const content = await page.getTextContent();
      resumeText += content.items.map((item) => item.str).join(" ");
    }

    console.log("pdf text:", resumeText.slice(0, 200));

    // STEP 2: Upload to Cloudinary
    const uploaded = await cloudinary.uploader.upload(file.path, {
      resource_type: "raw",
    });
    const resumeURL = uploaded.secure_url;

    // STEP 3: Send to OpenAI
    const aiRaw = await analyzeResume(resumeText);
    const cleaned = aiRaw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    const aiResponse = JSON.parse(cleaned);
    console.log("ai raw:", cleaned);

    // STEP 3: Save to DB
    const savedResume = await resumeModel.create({
      userId: req.user.id,
      resumeURL,
      analysis: {
        matchScore: aiResponse.matchScore,
        missingKeywords: aiResponse.missingKeywords,
        suggestions: aiResponse.suggestions,
        verdict: aiResponse.verdict,
        skills: aiResponse.skills,
      },
    });

    // STEP 4: Send response & Cleanup local file
    fs.unlinkSync(file.path);
    res.json({
      success: true,
      data: savedResume,
    });
  } catch (error) {
    console.log("ERROR:", error.message);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// it fetches the saved ai response to show on dashboard
export const getResumeData = async (req, res) => {
  try {
    const resume = await resumeModel
      .findOne({ userId: req.user.id })
      .sort({ uploadedAt: -1 }) // latest first
      .populate("userId", "name");

    if (!resume)
      return res.json({ success: false, message: "No resume found" });

    res.json({
      success: true,
      resume,
      userName: resume.userId?.name || "User",
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getResumeHistory = async (req, res) => {
  try {
    const resumes = await resumeModel
      .find({ userId: req.user.id })
      .sort({ uploadedAt: -1 });

    res.json({ success: true, resumes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
