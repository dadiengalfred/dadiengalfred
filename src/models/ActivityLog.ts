import mongoose, { Schema, Document, Model } from "mongoose";

export interface IActivityLog extends Document {
  action: string; // e.g., "Project Created", "Login", "Security Alert"
  target: string; // e.g., "E-Commerce Dashboard", "Alfred"
  meta?: any;
  ip?: string;
  location?: string;
  type?: string; // "security", "threat", "traffic", "general"
  severity?: string; // "critical", "high", "medium", "low", "info"
  createdAt: Date;
}

const ActivityLogSchema: Schema = new Schema(
  {
    action: {
      type: String,
      required: true,
    },
    target: {
      type: String,
      required: true,
    },
    meta: {
      type: Schema.Types.Mixed,
    },
    ip: {
      type: String,
      index: true,
    },
    location: {
      type: String,
    },
    type: {
      type: String,
      enum: ["security", "threat", "traffic", "general"],
      default: "general",
      index: true,
    },
    severity: {
      type: String,
      enum: ["critical", "high", "medium", "low", "info"],
      default: "info",
    },
  },
  {
    timestamps: true,
  }
);

// TTL index to automatically delete logs older than 30 days
ActivityLogSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 30 * 24 * 60 * 60 }
);

const ActivityLog: Model<IActivityLog> =
  mongoose.models.ActivityLog ||
  mongoose.model<IActivityLog>("ActivityLog", ActivityLogSchema);

export default ActivityLog;
