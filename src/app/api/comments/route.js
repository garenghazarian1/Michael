import { connectToDatabase } from "@/lib/mongodb";
import Comment from "@/models/MichaelComment"; // ✅ Updated model import

const headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
};

// ✅ GET: Fetch All Comments
export async function GET() {
  try {
    await connectToDatabase();
    const comments = await Comment.find().sort({ createdAt: -1 });

    return new Response(JSON.stringify(comments), {
      status: 200,
      headers,
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "❌ Failed to fetch comments" }),
      {
        status: 500,
        headers,
      }
    );
  }
}

// ✅ POST: Add New Comment
export async function POST(req) {
  try {
    await connectToDatabase();
    const { name, comment } = await req.json();

    if (!name || !comment) {
      return new Response(
        JSON.stringify({ error: "❌ Missing name or comment" }),
        {
          status: 400,
          headers,
        }
      );
    }

    const newComment = await Comment.create({ name, comment });

    return new Response(
      JSON.stringify({ ...newComment.toObject(), commentId: newComment._id }),
      { status: 201, headers }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "❌ Failed to save comment" }),
      {
        status: 500,
        headers,
      }
    );
  }
}

// ✅ PUT: Update Existing Comment
export async function PUT(req) {
  try {
    await connectToDatabase();
    const { id, comment } = await req.json();

    if (!id || !comment) {
      return new Response(
        JSON.stringify({ error: "❌ Missing ID or comment" }),
        {
          status: 400,
          headers,
        }
      );
    }

    await Comment.findByIdAndUpdate(id, { comment });
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers,
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "❌ Failed to update comment" }),
      {
        status: 500,
        headers,
      }
    );
  }
}

// ✅ DELETE: Remove a Comment
export async function DELETE(req) {
  try {
    await connectToDatabase();
    const { id } = await req.json();

    if (!id) {
      return new Response(JSON.stringify({ error: "❌ Missing comment ID" }), {
        status: 400,
        headers,
      });
    }

    await Comment.findByIdAndDelete(id);
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers,
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "❌ Failed to delete comment" }),
      {
        status: 500,
        headers,
      }
    );
  }
}
