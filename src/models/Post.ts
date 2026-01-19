import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPost extends Document {
  content: string;
  imageUrl?: string;
  platforms: string[];
  status:
    | "draft"
    | "scheduled"
    | "processing"
    | "published"
    | "partially_published"
    | "failed";
  projectId?: mongoose.Types.ObjectId;
  generatedByAi: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PostSchema: Schema = new Schema(
  {
    content: {
      type: String,
      required: [true, "Please provide content for the post."],
    },
    imageUrl: {
      type: String,
    },
    platforms: {
      type: [String],
      enum: ["linkedin", "twitter", "facebook", "threads"],
      default: [],
    },
    status: {
      type: String,
      enum: [
        "draft",
        "scheduled",
        "processing",
        "published",
        "partially_published",
        "failed",
      ],
      default: "draft",
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: false,
    },
    generatedByAi: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const Post: Model<IPost> =
  mongoose.models.Post || mongoose.model<IPost>("Post", PostSchema);

export default Post;
