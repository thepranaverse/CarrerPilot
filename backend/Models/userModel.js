import e from "express";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      minlength: 6,
      default: null,
    },
    linkedinId: { type: String, trim: true, sparse: true },

    createdAt: {
      type: Date,
      default: Date.now,
    },
    profilePicture: { type: String },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
  },
);

const userModel = mongoose.model("user", userSchema);

export default userModel;
