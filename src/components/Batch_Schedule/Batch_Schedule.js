"use client";

import React, { useState, useEffect } from "react";
import styles from "./Batch_Schedule.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuildingColumns,
  faBookOpen,
  faListDots,
  faClockRotateLeft,
  faCalendarDays,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";

function Batch_Schedule() {
  const [location, setLocation] = useState("");
  const [course, setCourse] = useState("");
  const [courses, setCourses] = useState([]); // State for unique courses
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false); // State for "Not Found" message

  function trimCourseName(fullName) {
    const parts = fullName.split("-");
    return parts.length > 1
      ? parts.slice(1).join("-").trim() // Everything after the first part, joined by a hyphen
      : fullName.trim(); // If there's no hyphen, just return the trimmed name
  }
  // Fetch unique courses when the component mounts
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch(
          `/api/getCourses?branch_name=${encodeURIComponent(location)}`
        );
        const data = await response.json();

        if (data.success) {
          setCourses([]);
          // Process courses to extract unique part after '-'
          // const processedCourses = data.data.map((courseItem) => {
          //   const parts = courseItem?.batch_course.split("-");
          //   return parts.length > 1
          //     ? parts.slice(1).join("-").trim() // Combine everything after the first part
          //     : courseItem?.batch_course.trim();
          // });
          // // Deduplicate courses
          // const uniqueCourses = [...new Set(processedCourses)];
          setCourses(data?.data);
        } else {
          setCourses([]);
        }
      } catch (error) {
        console.log(error);
        setCourses([]);
      }
    };
    if (location !== "") {
      fetchCourses();
    }
  }, [location]);

  const handleSearch = async () => {
    // Input validation
    if (!location || !course) {
      if (!location) {
        alert("Please select a location.");
        return;
      }
      if (!course) {
        alert("Please select a course.");
        return;
      }

      setNotFound(false); // Reset "Not Found" state
      return;
    }

    setLoading(true);
    setNotFound(false); // Reset "Not Found" state

    try {
      const response = await fetch(
        `/api/batch-schedule?location=${encodeURIComponent(location)}&course=${encodeURIComponent(course)}`,
        {
          method: "GET",
        }
      );

      const text = await response.text();

      if (response.ok) {
        const data = JSON.parse(text); // Parse only if it's valid JSON
        if (data.success && data.data.length > 0) {
          setResults(data.data);
          setNotFound(false); // Results found
        } else {
          setResults([]);
          setNotFound(true); // No results found
        }
      } else {
        setNotFound(true); // Handle as "Not Found"
      }
    } catch (error) {
      console.log("Error fetching batch schedule:", error);
      setNotFound(true); // Handle as "Not Found"
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Filters */}
      <div className={`${styles.filters} mt-10 mx-4`}>
        <div className={styles.selectContainer}>
          <FontAwesomeIcon icon={faBuildingColumns} className={styles.icon} />
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Select Location</option>
            <option value="Kalabagan">Kalabagan</option>
            <option value="Banani">Banani</option>
            <option value="Mirpur">Mirpur</option>
            <option value="Mouchak">Mouchak</option>
            <option value="Uttara Campus 1">Uttara 1</option>
            <option value="Uttara Campus 2">Uttara 2</option>
            <option value="Wari">Wari</option>
            <option value="Online">Online</option>
          </select>
        </div>

        {/* <div className={styles.selectContainer}>
          <FontAwesomeIcon icon={faBookOpen} className={styles.icon} />
          <select value={course} onChange={(e) => setCourse(e.target.value)}>
            <option value="">Select Course</option>
            {courses.length > 0 &&
              courses.map((courseItem, index) => (
                <option key={index} value={courseItem?.batch_course}>
                  {trimCourseName(courseItem?.batch_course)}
                </option>
              ))}
          </select>
        </div> */}

        <div className={styles.selectContainer}>
          <FontAwesomeIcon icon={faBookOpen} className={styles.icon} />
          <select value={course} onChange={(e) => setCourse(e.target.value)}>
            <option value="">Select Course</option>
            {courses.length > 0 &&
              courses.map((courseItem, index) => (
                <option key={index} value={courseItem?.batch_course}>
                  {courseItem?.course_fullname}
                  // {courseItem?.batch_course}
                </option>
              ))}
          </select>
        </div>

        <button onClick={handleSearch} className={styles.searchButton}>
          Check Now
        </button>
      </div>

      {loading ? (
        <p style={{ textAlign: "center", marginTop: "20px" }}>Loading...</p>
      ) : notFound ? (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          Batches not found for the selected location and course.
        </p>
      ) : results.length > 0 ? (
        <table className={`${styles.result_table} w-full`}>
          <thead>
            <tr>
              <th className="fs_16">
                <FontAwesomeIcon
                  icon={faListDots}
                  className={styles.tableIcon}
                />{" "}
                Batch(es)
              </th>
              <th className="fs_16">
                <FontAwesomeIcon
                  icon={faClockRotateLeft}
                  className={styles.tableIcon}
                />{" "}
                Time
              </th>
              <th className="fs_16">
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  className={styles.tableIcon}
                />{" "}
                Days
              </th>
              <th className="fs_16">
                <FontAwesomeIcon
                  icon={faCalendarCheck}
                  className={styles.tableIcon}
                />{" "}
                Starting Date
              </th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => (
              <tr key={index}>
                <td className="text-xs md:text-sm lg:text-lg">
                  <b>{result.batch_no}</b>
                </td>
                <td className="text-xs md:text-sm lg:text-lg">
                  {result.batch_timing}
                </td>
                <td className="text-xs md:text-sm lg:text-lg">
                  {result.batch_day}
                </td>
                <td className="text-xs md:text-sm lg:text-lg">
                  {result.start_date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </div>
  );
}

export default Batch_Schedule;
