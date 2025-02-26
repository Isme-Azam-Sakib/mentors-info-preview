"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./ScrollEffectComponent.module.css";
import Element from "./Element"; // Import the Element component
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuildingColumns,
  faBookOpen,
  faListDots,
  faClockRotateLeft,
  faCalendarDays,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";

const buttonContent = {
  IELTS: {
    image: "/images/scrollEffect/DSC08231.jpg",
    title: "IELTS Preparation",
    description:
      "Ensure your desired score with the biggest preparation support provider in Bangladesh!",
    list: ["Practice Tests", "Study Materials", "Expert Guidance"],
    iconlist: ["/images/icon3.png", "/images/icon2.png", "/images/icon.png"],
    subline: "Achieve your desired score with our help.",
    button_link: "/education/ielts",
  },
  "BBA-MBA": {
    image: "/images/scrollEffect/mage2.jpg",
    title: "BBA & MBA Programs",
    description:
      "Join our top-tier BBA and MBA programs for those who wish to learn in-depth knowledge of business functions and practices. Highly esteemed by employers of all levels, this prestigious degree opens several paths for professionals and new graduates to kick or to advance start their careers.",
    list: ["Industry Exposure", "Experienced Faculty", "Global Curriculum"],
    iconlist: ["/images/icon3.png", "/images/icon2.png", "/images/icon.png"],
    subline: "Shape your future with our programs.",
  },
  Australia: {
    image: "/images/scrollEffect/Group 252.png",
    title: "Study in Australia",
    description:
      "Immerse yourself in the vibrant culture and stunning landscapes of Australia with our study abroad program.",
    list: ["Scholarship Opportunities", "Top Universities", "Vibrant Culture"],
    iconlist: ["/images/icon3.png", "/images/icon2.png", "/images/icon.png"],
    subline: "Pursue your dreams down under.",
    button_link: "/studyabroad/australia",
  },
  Canada: {
    image: "/images/scrollEffect/DSC08432.jpg",
    title: "Study in Canada",
    description:
      "As the second-largest country in the world, Canada offers access to one of the best educational systems globally. Students can choose from a wide range of courses, including marine biology, accountancy, and aviation. Additionally, the relatively low cost of education and living makes studying in Canada even more valuable.",
    list: [
      "Research Opportunities",
      "Diverse Community",
      "World-Class Education",
    ],
    iconlist: ["/images/icon3.png", "/images/icon2.png", "/images/icon.png"],
    subline: "Find your path in Canada.",
    button_link: "/studyabroad/canada",
  },
  "Kid's English": {
    image: "/images/scrollEffect/Group 253.png",
    title: "Kid's English",
    description:
      "A program for kids aged 5 to 12 years, set in a friendly environment that encourages interaction with peers. Group games are designed to stimulate brain development and enhance cognitive function from an early age.",
    list: ["Interactive Lessons", "Certified Teachers", "Progress Tracking"],
    iconlist: ["/images/icon3.png", "/images/icon2.png", "/images/icon.png"],
    subline: "Build a strong foundation in English.",
    button_link: "/education/kids_english",
  },
  "Batch Schedule": {
    schedule: [
      {
        batchName: "Morning Batch",
        timing: "9:00 AM - 11:00 AM",
        instructor: "John Doe",
      },
      {
        batchName: "Afternoon Batch",
        timing: "1:00 PM - 3:00 PM",
        instructor: "Jane Smith",
      },
      {
        batchName: "Evening Batch",
        timing: "5:00 PM - 7:00 PM",
        instructor: "Alan Walker",
      },
    ],
  },
};

const ScrollEffectComponent = () => {
  const containerRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedButton, setSelectedButton] = useState("IELTS");
  const [location, setLocation] = useState("");
  const [course, setCourse] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [courses, setCourses] = useState([]); // State for unique courses
  function trimCourseName(fullName) {
    const parts = fullName.split("-");
    return parts.length > 1 ? parts.slice(1).join("-").trim() : fullName.trim();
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
        `/api/batch-schedule?location=${location}&course=${course}`,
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
  const handleScroll = () => {
    const container = containerRef.current;
    if (container) {
      const containerTop = container.getBoundingClientRect().top;
      const viewportHeight = window.innerHeight;

      if (containerTop <= viewportHeight * 0.7) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
  };

  const handleButtonClick = (buttonText) => {
    setSelectedButton(buttonText);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="ic_container">
      <div className={styles.wrapper}>
        <div id="scrollEffect" className={styles.container} ref={containerRef}>
          <div className={styles.logoContainer}>
            <h3 className={`${styles.btnContainerH3Scrolled}`}></h3>
          </div>

          <div
            className={
              isScrolled ? styles.btnContainerScrolled : styles.btnContainer
            }
          >
            <h3
              className={`${styles.btnContainerH3} ${
                isScrolled ? styles.btnContainerH3Scrolled : ""
              }`}
            >
              One platform for limitless education material
            </h3>
            <div className={styles.btns}>
              {Object.keys(buttonContent).map((key) => (
                <button
                  key={key}
                  className={`${
                    styles[`btn${Object.keys(buttonContent).indexOf(key) + 1}`]
                  } ${
                    isScrolled
                      ? styles[
                          `btn${
                            Object.keys(buttonContent).indexOf(key) + 1
                          }Scrolled`
                        ]
                      : ""
                  } ${selectedButton === key ? styles.btnActive : ""}`}
                  onClick={() => handleButtonClick(key)}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div
            className={
              isScrolled
                ? `${styles.designVisible} ${styles.slideIn}`
                : `${styles.designHidden} ${styles.slideOut}`
            }
          >
            {selectedButton === "Batch Schedule" ? (
              <div className={`${styles.batchcontainer} w-full mt-10`}>
                <h1 className="fs_24 mb_10 txt_center">Batch Schedule</h1>
                <div className={`${styles.filters} mx-4`}>
                  <div className={styles.selectContainer}>
                    <FontAwesomeIcon
                      icon={faBuildingColumns}
                      className={styles.icon}
                    />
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

                  <div className={styles.selectContainer}>
                    <FontAwesomeIcon
                      icon={faBookOpen}
                      className={styles.icon}
                    />
                    <select
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                    >
                      <option value="">Select Course</option>
                      {courses.length > 0 &&
                        courses.map((courseItem, index) => (
                          <option key={index} value={courseItem?.batch_course}>
                            {trimCourseName(courseItem?.batch_course)}
                          </option>
                        ))}
                    </select>
                  </div>

                  <button onClick={handleSearch} className="fs_16">
                    Check Now
                  </button>
                </div>

                {loading ? (
                  <p style={{ textAlign: "center", marginTop: "20px" }}>
                    Loading...
                  </p>
                ) : notFound ? (
                  <p style={{ textAlign: "center", marginTop: "20px" }}>
                    No batches found for the selected location and course.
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
                          <td className="fs_14 cl_red">
                            <b>{result.batch_no}</b>
                          </td>
                          <td className="fs_14">{result.batch_timing}</td>
                          <td className="fs_14">{result.batch_day}</td>
                          <td className="fs_14">{result.start_date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : null}
              </div>
            ) : (
              <Element
                image={buttonContent[selectedButton].image}
                title={buttonContent[selectedButton].title}
                description={buttonContent[selectedButton].description}
                list={buttonContent[selectedButton].list}
                iconlist={buttonContent[selectedButton].iconlist}
                subline={buttonContent[selectedButton].subline}
                button_link={buttonContent[selectedButton].button_link}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollEffectComponent;
