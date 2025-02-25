import db from "../../utils/db"; // Adjust to the correct path of your DB connection

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const branchName = url.searchParams.get("branch_name"); // Get the 'branch_name' query parameter

    if (!branchName) {
      return new Response("Branch name is required", { status: 400 });
    }

    // SQL query to fetch distinct courses filtered by branch_name
    const query = `
    SELECT DISTINCT batch_course, course_fullname
    FROM batch
    WHERE batch_course IS NOT NULL
    AND course_fullname IS NOT NULL
    AND course_fullname != ''
    AND branch = '${branchName}'
    ORDER BY course_fullname ASC;
`;

    const [results] = await db.query(query);

    if (results.length > 0) {
      return new Response(
        JSON.stringify({
          success: true,
          data: results,
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } else {
      return new Response(
        JSON.stringify({
          success: false,
          message: "No courses found.",
        }),
        {
          status: 404,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  } catch (error) {
    console.error("Error fetching courses:", error.message);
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
