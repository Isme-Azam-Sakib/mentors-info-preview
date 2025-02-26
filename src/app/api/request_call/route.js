import db from "../../utils/db"; // Ensure this points to your database connection

export async function POST(req) {
  try {
    const body = await req.json();

    // Destructure form data from the request body
    const { name, mobile, email, branch } = body;

    // Validate required fields
    if (!name || !mobile || !email || !branch) {
      return new Response(
        JSON.stringify({ success: false, message: "All fields are required." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Insert data into the database
    const query = `
      INSERT INTO call_request (name, mobile, email, branch)
      VALUES (?, ?, ?, ?)
    `;
    const params = [name, mobile, email, branch];

    const [result] = await db.query(query, params);

    if (result.affectedRows === 1) {
      return new Response(
        JSON.stringify({
          success: true,
          message: "Request submitted successfully!",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } else {
      throw new Error("Failed to insert data into the database.");
    }
  } catch (error) {
    console.error("Error storing call request:", error.message);
    return new Response(
      JSON.stringify({
        success: false,
        message: "Internal server error.",
        error: error.message,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
