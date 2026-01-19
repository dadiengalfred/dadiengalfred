import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBlockedIp extends Document {
  ip: string;
  reason: string;
  blockedBy: string; // "system" or "admin"
  createdAt: Date;
}

const BlockedIpSchema: Schema = new Schema(
  {
    ip: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    reason: {
      type: String,
      required: true,
    },
    blockedBy: {
      type: String,
      enum: ["system", "admin"],
      default: "admin",
    },
  },
  {
    timestamps: true,
  },
);

const BlockedIp: Model<IBlockedIp> =
  mongoose.models.BlockedIp ||
  mongoose.model<IBlockedIp>("BlockedIp", BlockedIpSchema);

export default BlockedIp;
