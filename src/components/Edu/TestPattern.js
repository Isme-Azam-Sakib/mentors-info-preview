"use client";

import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle, faSquare, faStar } from "@fortawesome/free-solid-svg-icons";
import styles from "./TestPattern.module.css";

const TestPattern = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollThreshold = 550; // Match the `top` value of the container
      if (window.scrollY > scrollThreshold) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const buttonList = [
    { text: "Button 1", icon: faCircle },
    { text: "Button 2", icon: faSquare },
    { text: "Button 3", icon: faSquare },
    { text: "Button 4", icon: faStar },
  ];

  return (
    <div
      className={`${styles.container} ${isScrolled ? styles.column : styles.row}`}
    >
      {buttonList.map((button, index) => (
        <button
          key={index}
          className={`${styles.button} ${
            isScrolled ? styles.columnButton : styles.rowButton
          }`}
        >
          {isScrolled ? (
            <FontAwesomeIcon icon={button.icon} className={styles.icon} />
          ) : (
            button.text
          )}
        </button>
      ))}
    </div>
  );
};

export default TestPattern;
