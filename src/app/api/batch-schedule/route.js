import db from "../../utils/db";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const location = url.searchParams.get("location");
    const course = url.searchParams.get("course");

    if (!location || !course) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Location and course are required",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    console.log("Location:", location);
    console.log("Course (Partial Match):", course);

    const [rows] = await db.query(
      `SELECT batch_no, batch_timing, batch_day, start_date
       FROM batch 
       WHERE branch = '${location}' AND batch_course = '${course}' AND active = 0 AND website = 'on'`
    );

    if (rows.length > 0) {
      return new Response(JSON.stringify({ success: true, data: rows }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } else {
      return new Response(
        JSON.stringify({ success: false, message: "No batches found" }),
        {
          status: 404,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  } catch (error) {
    console.error("Internal Server Error:", error);

    return new Response(
      JSON.stringify({ success: false, message: "Internal server error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
