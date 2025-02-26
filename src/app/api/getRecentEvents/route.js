import db from "../../utils/db"; // Adjust the path to your database connection

export async function GET(req) {

  try {
    // Build query to fetch recent (not upcoming) events
    const query = `
      SELECT id, title, content, tags, category, cover_image, 
             created_at, user_id, venue, active, is_upcoming, event_date
      FROM posts
      WHERE event_date > NOW() AND active = 1
    `;

    // Fetch data from the database
    const [rows] = await db.query(query);

    if (rows.length > 0) {
      return new Response(
        JSON.stringify({ success: true, data: rows }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } else {
      return new Response(
        JSON.stringify({ success: false, message: "No recent events found." }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }
  } catch (error) {
    console.error("Error fetching recent events:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
