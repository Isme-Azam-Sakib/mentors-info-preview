import db from "../../utils/db"; // Adjust the path to your database connection

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const isActive = url.searchParams.get("active"); // Filter by active events
    const isUpcoming = url.searchParams.get("upcoming"); // Filter by upcoming events

    // Build query based on filters
    let query = `
      SELECT id, title, content, tags, category, cover_image, 
             created_at, user_id, venue, active, is_upcoming,event_date
      FROM posts
      WHERE active=1
      ORDER BY event_date DESC
    `;

    const params = [];

    if (isActive !== null) {
      query += " AND active = ?";
      params.push(isActive === "true" ? 1 : 0);
    }

    if (isUpcoming !== null) {
      query += " AND is_upcoming = ?";
      params.push(isUpcoming === "true" ? 1 : 0);
    }

    // Fetch data from the database
    const [rows] = await db.query(query, params);

    if (rows.length > 0) {
      return new Response(JSON.stringify({ success: true, data: rows }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } else {
      return new Response(
        JSON.stringify({ success: false, message: "No events found." }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }
  } catch (error) {
    console.error("Error fetching events:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
