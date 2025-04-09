import db from "../../utils/db";

export async function GET(req) {
  try {
    const url = new URL(req.url);

    // Extract blog ID from query parameters
    const blogId = url.searchParams.get("id");

    if (!blogId) {
      return new Response(
        JSON.stringify({ success: false, message: "Blog ID is required" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Query to fetch the specific blog details along with the username
    const query = `
      SELECT 
        posts.id, 
        posts.title, 
        posts.cover_image AS imageUrl, 
        DATE_FORMAT(posts.created_at, '%Y-%m-%d') AS date, 
        posts.sub_content AS sub_description, 
        posts.content AS description, 
        posts.venue, 
        posts.tags, 
        users.username AS posted_by 
      FROM posts 
      LEFT JOIN users ON posts.user_id = users.id 
      WHERE posts.id = ? AND posts.category = 'blog' AND posts.active = 1
    `;

    const [rows] = await db.query(query, [blogId]);

    if (rows.length === 0) {
      return new Response(
        JSON.stringify({ success: false, message: "Blog not found" }),
        {
          status: 404,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Return the blog details
    return new Response(
      JSON.stringify({ success: true, data: rows[0] }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error fetching blog details:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
