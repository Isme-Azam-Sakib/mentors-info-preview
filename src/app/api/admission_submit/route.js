import db from "../../utils/db"; // Ensure the path to your DB connection utility is correct

export async function POST(req) {
  try {
    const body = await req.json();

    // Destructure form data from the request body
    const {
      name,
      dob,
      mobile,
      email,
      emergencyContact,
      emergencyMobile,
      address,
      lastStudyLevel,
      institution,
      group,
      cgpa,
      passingYear,
      branch,
      course,
      disability,
    } = body;

    // Validate required fields
    if (
      !name ||
      !dob ||
      !mobile ||
      !email ||
      !address ||
      !lastStudyLevel ||
      !institution ||
      !group ||
      !cgpa ||
      !passingYear ||
      !branch ||
      !course
    ) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "All required fields must be filled.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Database query to insert the data
    const query = `
      INSERT INTO admissions (
        name, dob, mobile, email, emergency_contact, emergency_mobile,
        address, last_study_level, institution, study_group, cgpa,
        passing_year, branch, course, disability
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const params = [
      name,
      dob,
      mobile,
      email,
      emergencyContact || null, // Use null if the value is not provided
      emergencyMobile || null,  // Use null if the value is not provided
      address,
      lastStudyLevel,
      institution,
      group,
      cgpa,
      passingYear,
      branch,
      course,
      disability || "No", // Default to "No" if not provided
    ];

    const [result] = await db.query(query, params);

    // Check if the record was successfully inserted
    if (result.affectedRows === 1) {
      return new Response(
        JSON.stringify({
          success: true,
          message: "Admission submitted successfully!",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } else {
      throw new Error("Failed to insert data into the database.");
    }
  } catch (error) {
    console.error("Error submitting admission:", error.message);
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
