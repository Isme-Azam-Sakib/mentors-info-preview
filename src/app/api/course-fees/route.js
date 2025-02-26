import db from "../../utils/db";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const type = url.searchParams.get('type'); // Get the `type` query parameter

    let query = `SELECT * FROM coursefee`;
    const queryParams = [];

    if (type) {
      query += ` WHERE type = ?`;
      queryParams.push(type);
    }

    const [rows] = await db.query(query, queryParams);

    return new Response(
      JSON.stringify({
        success: true,
        data: rows,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error fetching course fees:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: 'Error fetching course fees.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
