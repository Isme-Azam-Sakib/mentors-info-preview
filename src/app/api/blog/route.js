import db from "../../utils/db";

export async function GET(req) {
  try {
    const url = new URL(req.url);

    // Get query parameters
    const limit = url.searchParams.get("limit") || 10; // Default limit is 10
    const category = "blog"; // Fixed category as 'blog'

    // SQL query to fetch blog posts
    let query = `
      SELECT 
        id, 
        title, 
        cover_image AS imageUrl, 
        DATE_FORMAT(event_date, '%Y-%m-%d') AS date, 
        sub_content AS sub_description, 
        content as description,
        venue, 
        user_id 
      FROM posts 
      WHERE category = ? AND active = 1
      ORDER BY event_date DESC
      LIMIT ?
    `;

    const params = [category, Number(limit)]; // Parameters for the query

    // Execute query
    const [rows] = await db.query(query, params);

    if (rows.length > 0) {
      return new Response(JSON.stringify({ success: true, data: rows }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } else {
      return new Response(
        JSON.stringify({ success: false, message: "No blog posts found" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
