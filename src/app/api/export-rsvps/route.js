import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import RSVP from "@/models/MichaelReservation";

// ✅ Convert Array to CSV
const convertToCSV = (data) => {
  const headers = ["Name", "Guests", "Comment", "Submitted At"];
  const rows = data.map((rsvp) => [
    rsvp.name,
    rsvp.guests,
    rsvp.comment || "",
    new Date(rsvp.createdAt).toLocaleString(),
  ]);

  return [headers, ...rows].map((row) => row.join(",")).join("\n");
};

// ✅ Export RSVPs to CSV
export async function GET() {
  try {
    await connectToDatabase();
    const rsvps = await RSVP.find();

    if (!rsvps.length) {
      return new NextResponse("No RSVPs found.", { status: 404 });
    }

    const csvData = convertToCSV(rsvps);
    const bom = "\uFEFF"; // ✅ Optional for Excel compatibility

    return new NextResponse(bom + csvData, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="RSVPs.csv"',
      },
    });
  } catch (error) {
    console.error("❌ Error exporting RSVPs:", error);
    return new NextResponse("Error exporting CSV", { status: 500 });
  }
}
