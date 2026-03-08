// users Prefrences about job....

import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      trim: true,
    },

    url: {
      // to redirect user on Linkedin
      type: String,
      trim: true,
    },

    jobType: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const jobModel = mongoose.model("job", jobSchema);

export default jobModel;
