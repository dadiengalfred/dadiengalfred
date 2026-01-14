import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBooking extends Document {
  name: string;
  email: string;
  service?: string;
  requestedDate?: Date;
  message: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  calId?: number;
  meetingUrl?: string;
  startTime?: Date;
  endTime?: Date;
  timezone?: string;
  createdAt: Date;
}

const BookingSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    service: {
      type: String,
    },
    requestedDate: {
      type: Date,
    },
    message: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
    calId: { type: Number },
    meetingUrl: { type: String },
    startTime: { type: Date },
    endTime: { type: Date },
    timezone: { type: String },
  },
  {
    timestamps: true,
  }
);

const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);

export default Booking;
