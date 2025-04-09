import db from "../../utils/db"; // Adjust the path to your database connection

export async function GET(req) {
  try {
    // Parse the URL to extract query parameters
    const url = new URL(req.url);
    const id = url.searchParams.get("id"); // Get event ID from query parameters

    if (!id) {
      return new Response(
        JSON.stringify({ success: false, message: "Event ID is required." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Query to fetch event details by ID
    const query = `
      SELECT id, title, content, tags, category, cover_image, 
             created_at, user_id, venue, active, is_upcoming, event_date, venue
      FROM posts
      WHERE id = ?
    `;

    // Execute the query
    const [rows] = await db.query(query, [id]);

    if (rows.length > 0) {
      // Event found
      return new Response(
        JSON.stringify({ success: true, event: rows[0] }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } else {
      // Event not found
      return new Response(
        JSON.stringify({ success: false, message: "Event not found." }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }
  } catch (error) {
    console.error("Error fetching event details:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
