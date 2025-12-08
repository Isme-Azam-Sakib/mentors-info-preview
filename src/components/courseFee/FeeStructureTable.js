import React from "react";
import styles from "./FeeStructureTable.module.css";

export default function FeeStructureTable({ feesData }) {
  return (
    <div className="ic_container">
      {feesData?.map((fees) => {
        return (
          <>
            {fees?.slug == "test-preparation" && (
              <>
                <h2 className="fs_22 mt-4 mb-4 px-3">{fees?.name}</h2>
                <div className="relative overflow-x-auto px-0.5">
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
                      {fees?.course_fee_contents?.map((course, index) => (
                        <tr key={index}>
                          <td>{course?.course_name}</td>
                          <td>{course?.on_campus_fee || "-"}</td>
                          <td>{course?.online_fee || "_"}</td>
                          <td className="min-w-60 md:min-w-max">
                            {course?.remarks || "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mb-8 px-3">
                  {fees?.special_notes?.map((note) => (
                    <p className="text-sm  text-[#a00]" key={note}>
                      ** {note}
                    </p>
                  ))}
                </div>
              </>
            )}
          </>
        );
      })}

      {feesData?.map((fees) => {
        return (
          <>
            {fees?.slug == "admission-aid" && (
              <>
                <h2 className="fs_22 mt-4 mb-4 px-3">{fees?.name}</h2>
                <div className="relative overflow-x-auto px-0.5">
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
                      {fees?.course_fee_contents?.map((course, index) => (
                        <tr key={index}>
                          <td>{course?.course_name}</td>
                          <td>{course?.on_campus_fee || "-"}</td>
                          <td>{course?.online_fee || "_"}</td>
                          <td className="min-w-60 md:min-w-max">
                            {course?.remarks || "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mb-8 px-3">
                  {fees?.special_notes?.map((note) => (
                    <p className="text-sm  text-[#a00]" key={note}>
                      ** {note}
                    </p>
                  ))}
                </div>
              </>
            )}
          </>
        );
      })}
      {feesData?.map((fees) => {
        return (
          <>
            {fees?.slug === "registration-services" && (
              <>
                {" "}
                <h2 className="fs_22 mt-4 mb-4 px-3">{fees?.name}</h2>
                <div className="relative overflow-x-auto px-0.5">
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
                      {fees?.course_fee_contents?.map((course, courseIndex) => (
                        <tr key={courseIndex}>
                          <td>{courseIndex + 1}</td>
                          <td>{course?.course_name || "-"}</td>
                          <td>{course?.on_campus_fee || "_"}</td>
                          <td className="min-w-60 md:min-w-max">
                            {course?.online_fee || "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mb-8 px-3">
                  {fees?.special_notes?.map((note) => (
                    <>
                      <p className="text-sm mb-8 text-[#a00]">** {note}</p>
                    </>
                  ))}
                </div>
              </>
            )}
          </>
        );
      })}

      {feesData?.map((fees) => {
        return (
          <>
            {fees?.slug == "ged-heigh" && (
              <>
                <h2 className="fs_22 mt-4 mb-4 px-3">{fees?.name}</h2>
                <div className="relative overflow-x-auto px-0.5">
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
                      {fees?.course_fee_contents?.map((course, index) => (
                        <tr key={index}>
                          <td>{course?.course_name}</td>
                          <td>{course?.on_campus_fee || "-"}</td>
                          <td>{course?.online_fee || "_"}</td>
                          <td className="min-w-60 md:min-w-max">
                            {course?.remarks || "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mb-8 px-3">
                  {fees?.special_notes?.map((note) => (
                    <p className="text-sm  text-[#a00]" key={note}>
                      ** {note}
                    </p>
                  ))}
                </div>
              </>
            )}
          </>
        );
      })}
    </div>
  );
}
