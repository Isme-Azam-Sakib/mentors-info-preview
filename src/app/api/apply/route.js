import db from "../../utils/db";

export async function POST(req) {
  try {
    const body = await req.json();

    // Destructure form data from the request body
    const {
      name,
      dob,
      email,
      mobile,
      office,
      lastStudyLevel,
      institution,
      group,
      cgpa,
      passingYear,
      country,
      instituteType,
      month,
      year,
      subject,
    } = body;

    // Log the destructured data
 

    // Validate required fields
    if (
      !name ||
      !dob ||
      !email ||
      !mobile ||
      !office ||
      !lastStudyLevel ||
      !institution ||
      !group ||
      !cgpa ||
      !passingYear ||
      !instituteType ||
      !month ||
      !year ||
      !subject
    ) {
      return new Response(
        JSON.stringify({ success: false, message: "All required fields must be filled." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Insert data into the database
    const query = `
      INSERT INTO applications (
        name, dob, email, mobile, office, last_study_level, institution, 
        study_group, cgpa, passing_year, preferred_country, institute_type, 
        session_month, session_year, subject
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      name,
      dob,
      email,
      mobile,
      office,
      lastStudyLevel,
      institution,
      group,
      cgpa,
      passingYear,
      country || null, // Optional field
      instituteType,
      month,
      year,
      subject,
    ];

    // Log the query and parameters
  

    const [result] = await db.query(query, params);

    // Check if the insertion was successful
    if (result.affectedRows === 1) {
      return new Response(
        JSON.stringify({ success: true, message: "Application submitted successfully!" }),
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
