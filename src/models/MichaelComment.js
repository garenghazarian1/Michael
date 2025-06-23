// models/MichaelComment.js
import mongoose from "mongoose";

const MichaelCommentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

// ✅ Unique model name for the "michael" app
export default mongoose.models.Michael_Comment ||
  mongoose.model("Michael_Comment", MichaelCommentSchema);
