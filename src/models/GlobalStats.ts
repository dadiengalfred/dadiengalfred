import mongoose, { Schema, Document, Model } from "mongoose";

export interface IGlobalStats extends Document {
  totalViews: number;
  lastUpdated: Date;
}

const GlobalStatsSchema: Schema = new Schema(
  {
    totalViews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const GlobalStats: Model<IGlobalStats> =
  mongoose.models.GlobalStats ||
  mongoose.model<IGlobalStats>("GlobalStats", GlobalStatsSchema);

export default GlobalStats;
