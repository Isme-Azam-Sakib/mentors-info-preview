"use client";
import React from "react";
import styles from "./Gbreak2.module.css";
import Link from "next/link";

const Gbreak2 = ({ onlineLearningData }) => {
  const images = [
    "/images/GBreak_2_Images/1.png",
    "/images/GBreak_2_Images/2.png",
    "/images/GBreak_2_Images/3.png",
    "/images/GBreak_2_Images/4.png",
    "/images/GBreak_2_Images/5.png",
    "/images/GBreak_2_Images/6.png",
    "/images/GBreak_2_Images/7.png",
    "/images/GBreak_2_Images/8.png",
    "/images/GBreak_2_Images/9.png",
    "/images/GBreak_2_Images/10.png",
    "/images/GBreak_2_Images/11.png",
    "/images/GBreak_2_Images/12.png",
  ];

  return (
    <div className={styles.mainContainer}>
      <div className="ic_container">
        <div className={styles.content}>
          <div className={styles.header}>
            <div className={styles.header_content}>
              <h2>
                {onlineLearningData?.title_one} <br></br>
                {onlineLearningData?.title_two}
                <br></br>
                <span className={styles.highlight}>
                  {onlineLearningData?.title_three}
                </span>
              </h2>
              <p>{onlineLearningData?.description}</p>
              <Link
                href={onlineLearningData?.button_link || "#"}
                target="_blank"
              >
                <button className={styles.learnMore}>
                  {onlineLearningData?.button_txt}
                </button>
              </Link>
            </div>
          </div>
          <div className={styles.rowContainer}>
            <div className={styles.slider}>
              {images.concat(images).map((src, index) => (
                <div key={index} className={styles.imageContainer}>
                  <img
                    src={src}
                    alt={`img-${index}`}
                    className={styles.image}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className={`${styles.rowContainer} ${styles.reverse}`}>
            <div className={styles.slider}>
              {images.concat(images).map((src, index) => (
                <div key={index} className={styles.imageContainer}>
                  <img
                    src={src}
                    alt={`img-${index}`}
                    className={styles.image}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className={styles.rowContainer}>
            <div className={styles.slider}>
              {images.concat(images).map((src, index) => (
                <div key={index} className={styles.imageContainer}>
                  <img
                    src={src}
                    alt={`img-${index}`}
                    className={styles.image}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gbreak2;
