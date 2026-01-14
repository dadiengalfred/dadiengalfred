import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProject extends Document {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  link: string;
  order: number;
  clicks: number;
  createdAt: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title for the project."],
      maxlength: [100, "Title cannot be more than 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Please provide a description for the project."],
    },
    imageUrl: {
      type: String,
      required: [true, "Please provide an image URL for the project."],
    },
    tags: {
      type: [String],
      default: [],
    },
    link: {
      type: String,
      required: [true, "Please provide a link to the project."],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    order: {
      type: Number,
      default: 0,
    },
    clicks: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);

export default Project;
