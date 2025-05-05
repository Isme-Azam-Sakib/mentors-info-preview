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
import Batch_Schedule from "../Batch_Schedule/Batch_Schedule";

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

const ScrollEffectComponent = ({ platformData }) => {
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

  const platformCurrentData = platformData?.items?.find(
    (item) => item?.course_title === selectedButton
  );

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
              {platformData?.header}
            </h3>
            <div className={styles.btns}>
              {platformData?.items?.map((item, index) => (
                <button
                  key={index}
                  className={`
      ${styles[`btn${index + 1}`]} 
      ${isScrolled ? styles[`btn${index + 1}Scrolled`] : ""} 
      ${selectedButton === item.course_title ? styles.btnActive : ""}
    `}
                  onClick={() => handleButtonClick(item.course_title)}
                >
                  {item?.course_title}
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
              <>
                <Batch_Schedule />
              </>
            ) : (
              <Element
                image={platformCurrentData?.image}
                title={platformCurrentData?.header}
                description={platformCurrentData?.header_description}
                list={platformCurrentData?.facility_items}
                subline={platformCurrentData?.image_description}
                button_link={platformCurrentData?.banner_url}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollEffectComponent;
