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
            <h1 className="font-bold leading-tight text-3xl md:text-5xl lg:text-6xl" >
              {bannerData?.header}
            </h1>
            <p>{bannerData?.description}</p>
            <div className="flex items-center gap-3 mt-5">
              <button
                className="bg-accent transition-all duration-300 hover:bg-accent-700 text-white px-6 py-3 rounded-[40px] font-medium hover:opacity-90 transition-opacity"
                onClick={() =>
                  bannerData?.first_button_link
                    ? window.open(bannerData?.first_button_link, "_blank")
                    : window.open("https://mentorslearning.com/", "_blank")
                }
              >
                {bannerData?.first_button_txt}
              </button>
              <span className="bg-transparent text-gray-500 border border-gray w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium">
                or
              </span>
              <button
                className="text-gray-700 hover:text-gray-900 cursor-pointer font-medium transition-colors"
                onClick={() =>
                  handleNavigation(
                    bannerData?.second_button_link
                      ? bannerData?.second_button_link
                      : "/studyabroad"
                  )
                }
              >
                {bannerData?.second_button_txt}
              </button>
            </div>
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
