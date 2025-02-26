"use client";
import React, { useEffect, useState } from "react";
import styles from "./FeeStructureTable.module.css";

export default function FeeStructureTable() {
  const [courseFees, setCourseFees] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); // No issue here

  const fetchAllCourseFees = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/course-fees`);
      const data = await response.json();

      if (data.success) {
        const groupedFees = data.data.reduce((acc, course) => {
          if (!acc[course.type]) {
            acc[course.type] = [];
          }
          acc[course.type].push(course);
          return acc;
        }, {});
        setCourseFees(groupedFees);
      } else {
        setCourseFees({});
        setError("Failed to fetch course fees.");
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setError("An error occurred while fetching data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllCourseFees();
  }, []);

  return (
    <div className="ic_container">
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="error">{error}</p> // Proper usage
      ) : Object.keys(courseFees).length > 0 ? (
        Object.keys(courseFees).map((type, index) => (
          <div key={index} className={styles.fee_section}>
            {type != "Registration Services Fees" ? (
              <>
                <h2 className="fs_22 m-4">{type}</h2>
                <table className={styles.fee_table}>
                  <thead>
                    <tr>
                      <th>Course Name</th>
                      <th>On-Campus Fees</th>
                      <th>Online Fees</th>
                      <th>Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courseFees[type]?.map((course, courseIndex) => (
                      <tr key={courseIndex}>
                        <td>{course?.course_name}</td>
                        <td>{course?.oncampusfee || "-"}</td>
                        <td>{course?.onlinefee || "_"}</td>
                        <td>{course?.remarks || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {type == "Admission Aid and Job Preparation Aid-Fees" && (
                  <p className="text-sm mb-8 text-[#a00]">
                    **This fee structure is only valid for branches in Dhaka.
                    For branches outside Dhaka, please contact them directly.{" "}
                    <br />
                    **All course fees mentioned above are inclusive of VAT.
                  </p>
                )}
              </>
            ) : (
              <>
                <h2 className="fs_22">{type}</h2>
                <table className={styles.fee_table}>
                  <thead>
                    <tr>
                      <th>SL</th>
                      <th>Test Name</th>
                      <th>Fees</th>
                      <th>Service Charge</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courseFees[type]?.map((course, courseIndex) => (
                      <tr key={courseIndex}>
                        <td>{courseIndex + 1}</td>
                        <td>{course?.course_name || "-"}</td>
                        <td>{course?.fees || "_"}</td>
                        <td>{course?.remarks || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-sm mb-8 text-[#a00]">
                  We also process application fees, accommodation, Insurance and
                  other services.
                </p>
              </>
            )}
          </div>
        ))
      ) : (
        <p>No course fees found.</p>
      )}
    </div>
  );
}
