// models/MichaelReservation.js
import mongoose from "mongoose";

const MichaelReservationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    guests: { type: Number, required: true },
    comment: { type: String, default: "" },
  },
  { timestamps: true }
);

// ✅ Unique model name for the "michael" app
export default mongoose.models.Michael_Reservation ||
  mongoose.model("Michael_Reservation", MichaelReservationSchema);
