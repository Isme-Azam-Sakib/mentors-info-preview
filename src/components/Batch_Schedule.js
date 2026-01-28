"use client";

import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { saveRecentlySearched } from "@/app/utils/recentlySearched";

const Batch_Schedule = forwardRef(({ onSearchTriggered }, ref) => {
  const [location, setLocation] = useState("");
  const [course, setCourse] = useState("");
  const [courses, setCourses] = useState([]); // State for unique courses
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false); // State for "Not Found" message

  function trimCourseName(fullName) {
    const parts = fullName.split("-");
    return parts.length > 1
      ? parts.slice(1).join("-").trim()
      : fullName.trim();
  }

  function formatDate(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${day} ${month}, ${year}`;
  }
  // Fetch unique courses when the component mounts
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL
          }/batch-courses?branch_name=${encodeURIComponent(location)}`
        );

        const data = await response.json();

        if (data?.success) {
          // Laravel returns: { success: true, data: [ { course_fullname: "" } ] }
          setCourses(data?.data);
        } else {
          setCourses([]);
        }
      } catch (error) {
        // console.error("Error fetching courses:", error);
        setCourses([]);
      }
    };

    if (location !== "") {
      fetchCourses();
    }
  }, [location]);

  const handleSearchWithParams = async (searchLocation, searchCourse) => {
    if (!searchLocation || !searchCourse) return;

    setLoading(true);
    setNotFound(false);

    try {
      const encodedLocation = encodeURIComponent(searchLocation);
      const encodedCourse = encodeURIComponent(searchCourse);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/batches-details?location=${encodedLocation}&course=${encodedCourse}`
      );

      const text = await response.text();

      if (response.ok) {
        const data = JSON.parse(text);

        if (data?.success && data?.data.length > 0) {
          setResults(data?.data);
          setNotFound(false);
          saveRecentlySearched(searchLocation, searchCourse);
          if (onSearchTriggered) onSearchTriggered();
        } else {
          setResults([]);
          setNotFound(true);
        }
      } else {
        setNotFound(true);
      }
    } catch (error) {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  useImperativeHandle(ref, () => ({
    triggerSearch: (searchLocation, searchCourse) => {
      setLocation(searchLocation);
      setCourse(searchCourse);
      setTimeout(() => {
        handleSearchWithParams(searchLocation, searchCourse);
      }, 100);
    }
  }));

  const handleSearch = async () => {
    if (!location || !course) {
      if (!location) {
        alert("Please select a location.");
        return;
      }
      if (!course) {
        alert("Please select a course.");
        return;
      }

      setNotFound(false);
      return;
    }

    await handleSearchWithParams(location, course);
  };

  return (
    <div className="w-full mx-auto text-center px-2 md:px-0">
      {/* Filters */}
      <div className="mt-6 md:mt-10">
        <h2 className="text-lg md:text-2xl font-bold text-black block mb-3 text-left">Batch availability :</h2>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 mb-5">
          <div className="relative flex items-center flex-1 w-full sm:w-auto">
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className={`w-full py-2.5 px-4 md:py-4 md:px-6 pr-9 border border-border rounded-[20px] bg-transparent cursor-pointer appearance-none outline-none text-sm md:text-base transition-all hover:border-accent focus:border-accent ${!location ? "text-gray-400" : "text-black"
                } focus:border-gray-400`}
            >
              <option value="" className="text-gray-400">Branch</option>
              <option value="Kalabagan" className="text-black">Kalabagan</option>
              <option value="Banani" className="text-black">Banani</option>
              <option value="Mirpur" className="text-black">Mirpur</option>
              <option value="Mouchak" className="text-black">Mouchak</option>
              <option value="Uttara Campus 1" className="text-black">Uttara 1</option>
              <option value="Uttara Campus 2" className="text-black">Uttara 2</option>
              <option value="Wari" className="text-black">Wari</option>
              <option value="Online" className="text-black">Online</option>
            </select>
            <i className="fi fi-br-angle-down absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs"></i>
          </div>

          <div className="relative flex items-center flex-1 w-full sm:w-auto">
            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className={`w-full py-2.5 px-4 md:py-4 md:px-6 pr-9 border border-border rounded-[20px] bg-transparent cursor-pointer appearance-none outline-none text-sm md:text-base transition-all hover:border-accent focus:border-accent${!course ? "text-gray-400" : "text-black"
                } focus:border-gray-400`}
            >
              <option value="" className="text-gray-400">Course</option>
              {courses.length > 0 &&
                courses.map((courseItem, index) => (
                  <option key={index} value={courseItem?.course_fullname} className="text-black">
                    {courseItem?.course_fullname || courseItem?.batch_course}
                  </option>
                ))}
            </select>
            <i className="fi fi-br-angle-down absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs"></i>
          </div>

          <button
            onClick={handleSearch}
            className="p-0 w-full sm:w-12 h-12 bg-black text-white border-none rounded-xl cursor-pointer transition-colors duration-300 flex items-center justify-center flex-shrink-0 hover:bg-gray-800"
          >
            <i className="fi fi-br-angle-right text-lg text-white"></i>
          </button>
        </div>
      </div>

      {loading ? (  
        <p className="text-center mt-5 text-sm md:text-base">Loading...</p>
      ) : notFound ? (
        <p className="text-center mt-5 text-sm md:text-base px-4">
          Batches not found for the selected location and course.
        </p>
      ) : results.length > 0 ? (
        <div className="space-y-3 md:space-y-4 mt-6 md:mt-10">
          <h2 className="text-lg md:text-2xl font-bold text-black block mb-3 md:mb-4 text-left">Available batches :</h2>
          {results.map((result, index) => (
            <div
              key={index}
              className="bg-white rounded-[20px] md:rounded-[30px] hover:shadow-lg border border-border transition-shadow duration-300 overflow-hidden relative"
            >
              <div className="flex flex-col sm:flex-row sm:items-center">
                <div className="sm:pl-12 md:pl-12 lg:pl-4 relative flex items-center justify-center sm:absolute sm:left-0 sm:top-0 sm:bottom-0 w-full sm:w-16 lg:w-20 xl:w-24 h-12 sm:h-auto py-2 sm:py-0 bg-gray-50 sm:bg-transparent">
                  <span className="text-gray-200 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex-1 flex flex-col sm:flex-row flex-shrink-0 sm:items-center px-4 sm:pl-32 md:pl-28 lg:pl-24 xl:pl-32 sm:pr-6 py-4 sm:py-6 gap-3 sm:gap-4 lg:gap-6">
                  <div className="flex-1 min-w-0 text-left">
                    <div className="mb-1 md:mb-2">
                      <h3 className="text-xl md:text-xl lg:text-xl  font-bold text-gray-800 text-left break-words ">
                        {result.batch_no}
                      </h3>
                    </div>
                    <div className="space-y-0.5 md:space-y-1 text-left">
                      <p className="text-xs text-gray-500 text-left">Batch Starts:</p>
                      <p className="text-xs md:text-sm lg:text-base font-bold text-gray-700 text-left">
                        {formatDate(result.start_date)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 min-w-0 flex-shrink-0 text-left">
                    <i className="fi fi-br-clock text-[#b51d21] text-sm md:text-base lg:text-lg flex-shrink-0"></i>
                    <span className="text-xs md:text-sm lg:text-base text-gray-800 break-words md:whitespace-nowrap text-left">
                      {result.batch_timing}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 min-w-0 flex-shrink-0 text-left pb-2 md:pb-0">
                    <i className="fi fi-br-calendar text-[#b51d21] text-sm md:text-base lg:text-lg flex-shrink-0"></i>
                    <span className="text-xs md:text-sm lg:text-base text-gray-800 break-words md:whitespace-nowrap text-left">
                      {result.batch_day}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
});

Batch_Schedule.displayName = "Batch_Schedule";

export default Batch_Schedule;
