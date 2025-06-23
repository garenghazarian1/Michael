import { connectToDatabase } from "@/lib/mongodb";
import Reservation from "@/models/MichaelReservation"; // ✅ Updated model name

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// ✅ Handle OPTIONS Preflight Request
export async function OPTIONS() {
  return new Response(null, { status: 200, headers: corsHeaders });
}

// ✅ POST: Save RSVP
export async function POST(req) {
  try {
    const { name, guests, comment = "" } = await req.json();

    if (!name || !guests) {
      return new Response(
        JSON.stringify({ error: "❌ Missing required fields: Name, Guests" }),
        { status: 400, headers: corsHeaders }
      );
    }

    await connectToDatabase();

    const newRSVP = new Reservation({ name, guests, comment });
    await newRSVP.save();

    return new Response(
      JSON.stringify({ message: "✅ RSVP saved successfully!", data: newRSVP }),
      { status: 201, headers: corsHeaders }
    );
  } catch (error) {
    console.error("❌ POST error:", error);
    return new Response(
      JSON.stringify({ error: "❌ Server error while saving RSVP" }),
      { status: 500, headers: corsHeaders }
    );
  }
}

// ✅ GET: Fetch all RSVPs
export async function GET() {
  try {
    await connectToDatabase();
    const rsvps = await Reservation.find().sort({ createdAt: -1 });

    return new Response(JSON.stringify(rsvps), {
      status: 200,
      headers: corsHeaders,
    });
  } catch (error) {
    console.error("❌ GET error:", error);
    return new Response(
      JSON.stringify({ error: "❌ Server error while fetching RSVPs" }),
      { status: 500, headers: corsHeaders }
    );
  }
}
