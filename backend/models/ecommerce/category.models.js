import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    unique: true,
    trim: true,
    lowercase: true,
    required: true,
  },
  description: {
    type: String,
  },
}, {timestamps: true});

export const Category = mongoose.model("Category", categorySchema);