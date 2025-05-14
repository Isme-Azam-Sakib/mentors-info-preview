"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./HeroSubSection.module.css";

const HeroSubSection = () => {
  const [scrolledPastButtons, setScrolledPastButtons] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const buttonsSection = document.getElementById("buttonsSection"); // Ensure your HTML has this ID

      if (buttonsSection) {
        const buttonsSectionTop = buttonsSection.offsetTop;
        const buttonsSectionHeight = buttonsSection.clientHeight;

        // Calculate if scrolled past the entire buttons section
        const isPast =
          scrollPosition > buttonsSectionTop + buttonsSectionHeight;

        // Only update state and log if there is a change
        if (isPast !== scrolledPastButtons) {
          setScrolledPastButtons(isPast);
          if (isPast) {
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolledPastButtons]);

  return (
    <div className={styles.headerBox}>
      <div className={styles.logo}>
        <Image
          src="/images/MentorsLearningLogo.png"
          alt="Learning Mentors Logo"
          width={250}
          height={80}
        />
      </div>
      <div className={styles.content}>
        <h1>One platform for limitless educational material</h1>
        <div id="buttonsSection" className={styles.buttons}>
          <button className={`${styles.button} ${styles.ielts}`}>IELTS</button>
          <button className={`${styles.button} ${styles.bbaMba}`}>
            BBA-MBA
          </button>
          <button className={`${styles.button} ${styles.australia}`}>
            Australia
          </button>
          <button className={`${styles.button} ${styles.canada}`}>
            Canada
          </button>
          <button className={`${styles.button} ${styles.kidsEnglish}`}>
            Kids English
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSubSection;
