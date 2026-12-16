import mongoose from "mongoose";

const recruitmentSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    title: {
      type: String,
      required: [true, "Recruitment title is required"],
      trim: true,
      maxlength: [120, "Recruitment title cannot exceed 120 characters"],
    },

    publicSummary: {
      type: String,
      required: [true, "Public summary is required"],
      trim: true,
      maxlength: [300, "Public summary cannot exceed 300 characters"],
    },

    requiredSkills: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Skill",
      },
    ],

    isOpen: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

const Recruitment = mongoose.model("Recruitment", recruitmentSchema);

export default Recruitment;
