import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Booking from "@/models/Booking";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { triggerEvent, payload } = body;

    // Verify webhook secret if implemented (recommended for prod)
    // const signature = req.headers.get("X-Cal-Signature-256");

    await dbConnect();

    if (triggerEvent === "BOOKING_CREATED") {
      await Booking.create({
        name: payload.attendees[0].name,
        email: payload.attendees[0].email,
        service: payload.title, // e.g. "15 Min Meeting"
        message: payload.description || "Booked via Cal.com",
        requestedDate: new Date(payload.startTime),
        startTime: new Date(payload.startTime),
        endTime: new Date(payload.endTime),
        status: "confirmed", // Cal.com bookings are usually confirmed immediately
        calId: payload.uid, // Use UID or ID
        meetingUrl: payload.meetingUrl,
        timezone: payload.attendees[0].timeZone,
      });
    } else if (triggerEvent === "BOOKING_CANCELLED") {
      // Find by calId or email/time match
      await Booking.findOneAndUpdate(
        { calId: payload.uid },
        { status: "cancelled" }
      );
    }

    return NextResponse.json({ success: true, message: "Webhook processed" });
  } catch (error) {
    console.error("Cal.com Webhook Error:", error);
    return NextResponse.json(
      { error: "Failed to process webhook" },
      { status: 500 }
    );
  }
}
