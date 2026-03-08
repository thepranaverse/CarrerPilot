import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user", // reference to User collection
      required: true,
      index: true,
    },

    resumeURL: {
      type: String,
      required: true,
      trim: true,
    },

    analysis: {
      matchScore: {
        type: Number,
      },

      missingKeywords: [
        {
          type: String,
          trim: true,
        },
      ],

      suggestions: [
        {
          type: String,
          trim: true,
        },
      ],

      verdict: {
        type: String, // "Strong Match" | "Moderate Match" | "Weak Match"
        trim: true,
      },
      skills: [
        {
          type: String,
          trim: true,
        },
      ],
    },

    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  },
);

const resumeModel = mongoose.model("resume", resumeSchema);

export default resumeModel;
