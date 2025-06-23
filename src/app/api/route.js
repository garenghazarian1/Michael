import { connectToDatabase } from "@/lib/mongodb";
import Reservation from "@/models/MichaelReservation"; // ✅ clear and consistent

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
};

export async function POST(req) {
  try {
    await connectToDatabase();

    let data;
    try {
      data = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON format" }), {
        status: 400,
        headers,
      });
    }

    const { name, guests, comment = "" } = data;

    if (!name || !guests) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers }
      );
    }

    const newReservation = new Reservation({ name, guests, comment }); // ✅ consistent naming
    await newReservation.save();

    return new Response(
      JSON.stringify({ message: "✅ RSVP saved successfully!" }),
      { status: 201, headers }
    );
  } catch (error) {
    console.error("❌ Error saving RSVP:", error);
    return new Response(JSON.stringify({ error: "❌ Failed to save RSVP" }), {
      status: 500,
      headers,
    });
  }
}
