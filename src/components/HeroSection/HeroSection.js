"use client";
import React, { useState, useEffect } from "react";
import styles from "./HeroSection.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const HeroSection = ({ bannerData }) => {
  const router = useRouter(); // Initialize the router
  const images = [
    {
      mage: "/images/herosection/ielts 1.png",
      text: "/images/herosection/Group 243.png",
    },
    {
      mage: "/images/herosection/ielts 2.png",
      text: "/images/herosection/Group 238.png",
    },
    {
      mage: "/images/herosection/MSA 2.png",
      text: "/images/herosection/Group 237.png",
    },
    {
      mage: "/images/herosection/MSA 1.png",
      text: "/images/herosection/Group 245.png",
    },
    {
      mage: "/images/herosection/learning 1.png",
      text: "/images/herosection/Group 235.png",
    },
    {
      mage: "/images/herosection/learning 2.png",
      text: "/images/herosection/Group 250.png",
    },
  ];
  const handleNavigation = (path) => {
    router.push(path); // Navigate to the given path
  };
  const [currentImage, setCurrentImage] = useState(0);
  const [showBlink, setShowBlink] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowBlink(true);
      setTimeout(() => {
        setCurrentImage(
          (prevImage) => (prevImage + 2) % bannerData?.slider_items?.length
        );
        setShowBlink(false);
      }, 200); // Brief blink effect before switching
    }, 5000); // Change image pair every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const nextImage = (currentImage + 1) % bannerData?.slider_items?.length;

  return (
    <div className="ic_container">
      <div className={styles.container}>
        <div className={styles.topContainer}>
          <div className={styles.staticSection}>
            <h1>
              {/* Welcome To <span className="cl_red">Mentors&apos;</span>
              <br />
              <span>
                Strive. Learn. Upgrade - Explore new horizons with us!
              </span> */}
              {bannerData?.header}
            </h1>
            <p>{bannerData?.description}</p>
            <button
              className={styles.btn_course}
              onClick={() =>
                bannerData?.first_button_link
                  ? window.open(bannerData?.first_button_link, "_blank")
                  : window.open("https://mentorslearning.com/", "_blank")
              } // Navigate to courses page
            >
              {bannerData?.first_button_txt}
            </button>
            <button
              className={styles.btn_Study}
              onClick={() =>
                handleNavigation(
                  bannerData?.second_button_link
                    ? bannerData?.second_button_link
                    : "/studyabroad"
                )
              } // Navigate to study abroad page
            >
              {bannerData?.second_button_txt}
            </button>
          </div>

          <div
            className={styles.dynamicSection}
            style={{
              opacity: showBlink ? 0 : 1,
              transition: "opacity 0.4s ease-in-out",
            }}
          >
            {/* First Slide */}
            <div className={styles.topLeft} key={currentImage}>
              <AnimatePresence>
                <motion.div
                  key={`text1-${currentImage}`}
                  initial={{ opacity: 0, x: -500, y: -280 }}
                  animate={{ opacity: 1, x: -400 }}
                  exit={{ opacity: 0, x: -400 }}
                  transition={{ duration: 1 }}
                  className={styles.slidingText}
                >
                  <img
                    src={
                      bannerData?.slider_items?.[currentImage].banner_image_text
                    }
                    alt={`Dynamic Text ${currentImage}`}
                  />
                </motion.div>
              </AnimatePresence>
              <img
                src={bannerData?.slider_items?.[currentImage].banner_image}
                alt={`Dynamic Image ${currentImage}`}
              />
            </div>

            {/* Second Slide */}
            <div className={styles.bottomRight} key={nextImage}>
              <img
                src={bannerData?.slider_items?.[nextImage].banner_image}
                alt={`Dynamic Image ${nextImage}`}
              />
              <AnimatePresence>
                <motion.div
                  key={`text2-${nextImage}`}
                  initial={{ opacity: 0, y: 120, x: 270 }}
                  animate={{ opacity: 1, y: -50 }}
                  exit={{ opacity: 0, y: -100 }}
                  transition={{ duration: 1 }}
                  className={styles.slidingText2}
                >
                  <img
                    src={
                      bannerData?.slider_items?.[nextImage].banner_image_text
                    }
                    alt={`Dynamic Text ${nextImage}`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
