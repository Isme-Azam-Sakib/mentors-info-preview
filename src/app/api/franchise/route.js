import db from "../../utils/db";

export async function POST(req) {
  try {
    const body = await req.json();

    // Destructure form data from the request body
    const {
      name,
      mobile,
      email,
      education,
      institute,
      city,
      address,
      experience,
      interest,
      date,
      terms,
    } = body;

    // Validate required fields
    if (
      !name ||
      !mobile ||
      !email ||
      !education ||
      !institute ||
      !city ||
      !address ||
      !experience ||
      !interest ||
      !date ||
      !terms
    ) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "All required fields must be filled.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const query = `
      INSERT INTO franchise (
        name, mobile, email, education, institute, city, address, 
        experience, interest, date, terms
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      name,
      mobile,
      email,
      education,
      institute,
      city,
      address,
      experience,
      interest,
      date,
      terms,
    ];

    const [result] = await db.query(query, params);

    // Check if the insertion was successful
    if (result.affectedRows === 1) {
      return new Response(
        JSON.stringify({
          success: true,
          message: "Franchise application submitted successfully!",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } else {
      throw new Error("Failed to insert data into the database.");
    }
  } catch (error) {
    // Log the error
    console.error("Error submitting application:", error);

    return new Response(
      JSON.stringify({ success: false, message: "Internal server error." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
