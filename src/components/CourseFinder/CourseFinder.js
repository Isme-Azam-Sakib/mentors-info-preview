"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./CourseFinder.module.css";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import dynamicCourseFinder from "@/components/Data/dynamicCourseFinder"; // Import data

function CourseFinder() {
  console.log(dynamicCourseFinder);
  const [filters, setFilters] = useState({
    country: "",
    program: "",
    category: "",
  });
  const [filteredPrograms, setFilteredPrograms] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedFilters = { ...filters, [name]: value };

    // Filter related options dynamically
    if (name === "country") {
      const countryData = dynamicCourseFinder[value];
      if (countryData) {
        const programs = Object.keys(countryData);
        setFilteredPrograms(programs);
        setFilteredCategories([]); // Reset categories when country changes
      } else {
        setFilteredPrograms([]);
        setFilteredCategories([]);
      }
      updatedFilters.program = ""; // Reset program when country changes
      updatedFilters.category = ""; // Reset category when country changes
    }

    if (name === "program") {
      const programData = dynamicCourseFinder[filters.country]?.[value];
      if (programData) {
        // Extract unique categories from the program data
        const categories = Array.from(
          new Set(programData.map((item) => item.category))
        );
        setFilteredCategories(categories);
      } else {
        setFilteredCategories([]);
      }
      updatedFilters.category = ""; // Reset category when program changes
    }

    setFilters(updatedFilters);
  };

  const handleSearch = () => {
    const { category, country, program } = filters;

    if (!category || !country || !program) {
      alert("Please select all fields before searching.");
      return;
    }

    const query = new URLSearchParams(filters).toString();
    router.push(`/course-finder/results?${query}`);
  };

  return (
    <div className={styles.courseFinderWrapper}>
      <div className={styles.courseFinderMain}>
        <div className={styles.courseFinder}>
          <h2>Find Your Courses</h2>
          <div className={styles.courseFinderForm}>
            {/* Country Selector */}
            <select
              name="country"
              value={filters.country}
              onChange={handleChange}
              className="text-gray-600"
            >
              <option value="">Select Country</option>
              {Object.keys(dynamicCourseFinder).map((country, index) => (
                <option key={index} value={country}>
                  {country}
                </option>
              ))}
            </select>

            {/* Program Selector */}
            <select
              name="program"
              value={filters.program}
              onChange={handleChange}
              disabled={!filters.country}
              className="text-gray-600"
            >
              <option value="">Select Degree</option>
              {filteredPrograms.map((program, index) => (
                <option key={index} value={program}>
                  {program}
                </option>
              ))}
            </select>

            {/* Category Selector */}
            <select
              name="category"
              value={filters.category}
              onChange={handleChange}
              disabled={!filters.program}
              className="text-gray-600"
            >
              <option value="">Select Category</option>
              {filteredCategories.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <button type="button" onClick={handleSearch}>
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className={`${styles.icon}` + " text-gray-600"}
              />
            </button>
          </div>
        </div>

        <div className={styles.countriesSection}>
          <Link className={styles.countryBox} href="/studyabroad/usa">
            <img
              src="/images/country/course_finder_flag/Asset 2.png"
              alt="USA"
            />
            <span className="fs_16">USA</span>
          </Link>
          <Link className={styles.countryBox} href="/studyabroad/australia">
            <img
              src="/images/country/course_finder_flag/Asset 5.png"
              alt="Australia"
            />
            <span className="fs_16">Australia</span>
          </Link>
          <Link className={styles.countryBox} href="/studyabroad/uk">
            <img
              src="/images/country/course_finder_flag/Asset 4.png"
              alt="UK"
            />
            <span className="fs_16">United Kingdom</span>
          </Link>
          <Link className={styles.countryBox} href="/studyabroad/canada">
            <img
              src="/images/country/course_finder_flag/Asset 1.png"
              alt="Canada"
            />
            <span className="fs_16">Canada</span>
          </Link>
          <Link className={styles.countryBox} href="/studyabroad/malaysia">
            <img
              src="/images/country/course_finder_flag/Asset 3.png"
              alt="Malaysia"
            />
            <span className="fs_16">Malaysia</span>
          </Link>
          <Link className={styles.countryBox} href="/studyabroad/uae">
            <img
              src="/images/country/course_finder_flag/Asset 6.png"
              alt="UAE"
            />
            <span className="fs_16">United Arab Emirates</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CourseFinder;
