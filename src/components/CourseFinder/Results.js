"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation"; // Using useRouter to get query params
import styles from "./Results.module.css";
import dynamicCourseFinder from "../Data/dynamicCourseFinder"; // Adjust the path as needed

function ResultsComponent() {
  const router = useRouter();
  const [filteredResults, setFilteredResults] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [userInfo, setUserInfo] = useState({ name: "", phone: "" });

  useEffect(() => {
    // Extract query parameters from router.query
    const urlParams = new URL(window.location.href).searchParams; // Extract query params directly
    const country = urlParams.get("country")?.toLowerCase().trim();
    const program = urlParams.get("program")?.toLowerCase().trim();
    const category = urlParams.get("category")?.toLowerCase().trim();

    console.log("Query Params:", { country, program, category }); // Debugging

    if (country && program && category) {
      const results = dynamicCourseFinder[country]?.[program]?.filter(
        (item) => item.category.toLowerCase() === category
      );
      console.log("Filtered Results:", results); // Debugging
      setFilteredResults(results || []);
    }
  }, [router]); // Dependency on router

  const handleSubmit = () => {
    if (userInfo.name.trim() && userInfo.phone.trim()) {
      setIsModalOpen(false); // Close the modal
    } else {
      alert("Please enter both name and phone number.");
    }
  };

  const handleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.contentWrapper}>
      {/* Modal for user info */}
      {isModalOpen && (
        <div className={styles.modal}>
          <h2>Enter Your Information</h2>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={userInfo.name}
            onChange={handleChange}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={userInfo.phone}
            onChange={handleChange}
          />
          <button onClick={handleSubmit}>Submit</button>
        </div>
      )}

      <div className={isModalOpen ? styles.blurredContent : ""}>
        <div className={styles.resultsWrapper}>
          <h2 className="fs_22 mb_20">Search Results</h2>
          {filteredResults.length ? (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>University</th>
                  <th>Campus</th>
                  <th>Course</th>
                  <th>Tuition</th>
                  <th>Duration</th>
                  <th>Application Deadline</th>
                </tr>
              </thead>
              <tbody>
                {filteredResults.map((result, index) => (
                  <tr key={index}>
                    <td>{result.category}</td>
                    <td>{result.university}</td>
                    <td>{result.campus}</td>
                    <td>{result.program}</td>
                    <td>{result.tuition}</td>
                    <td>{result.duration}</td>
                    <td>{result.application_deadline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No universities match your criteria.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Results() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ResultsComponent />
    </Suspense>
  );
}
