import express from "express";
import axios from "axios";
import { authUser } from "../middelwares/auth.js";
import resumeModel from "../Models/resumeModel.js";
// function to get users resume data from DB

export const getJobData = async (req, res) => {
  try {
    const resume = await resumeModel
      .find({ userId: req.user.id })
      .sort({ uploadedAt: -1 })
      .limit(1)
      .then((r) => r[0]);

    const skills = resume?.analysis?.skills || [];

    const query =
      skills.length > 0
        ? skills.slice(0, 3).join(" ") // e.g. "React Node.js MongoDB"
        : "full stack developer"; // fallback

    const response = await axios.get("https://jsearch.p.rapidapi.com/search", {
      params: {
        query: `${query} jobs in India`,
        page: "1",
        num_pages: "1",
        date_posted: "all",
      },
      headers: {
        "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
        "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
      },
    });

    const jobs = response.data.data.map((job) => ({
      id: job.job_id,
      title: job.job_title,
      company: job.employer_name,
      location: `${job.job_city || "Remote"}, ${job.job_country}`,
      type: job.job_employment_type || "Full-time",
      url: job.job_apply_link,
    }));

    console.log(jobs);
    res.json({ success: true, jobs, queryUsed: query }); // send query so frontend can show
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, error: error.message });
  }
};
