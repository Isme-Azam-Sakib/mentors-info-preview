import db from "../../utils/db"; // Import the database connection

export async function POST(req) {
  try {
    const body = await req.json(); // Parse the incoming JSON data

    // Destructure feedback form data from the request body
    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "All required fields must be filled.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // SQL query to insert data into the feedback table
    const query = `
      INSERT INTO feedback (name, email, subject, message) 
      VALUES (?, ?, ?, ?)
    `;
    const params = [name, email, subject, message];

    // Execute the query
    const [result] = await db.query(query, params);

    // Check if the insertion was successful
    if (result.affectedRows === 1) {
      return new Response(
        JSON.stringify({
          success: true,
          message: "Feedback submitted successfully!",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } else {
      throw new Error("Failed to insert data into the feedback table.");
    }
  } catch (error) {
    // Log the error and send a response
    console.error("Error submitting feedback:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
