"use client";
import React, { useState } from "react";
import styles from "./Testimony.module.css";

const ImageCard = ({
  src,
  alt,
  fullDescription,
  name,
  designation,
  maxLength = 140,
}) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const truncateDescription = (description, maxLength) => {
    if (description.length <= maxLength) {
      return description;
    }
    return `${description.substring(0, maxLength)}...`;
  };

  const handleLearnMore = () => {
    setShowFullDescription(!showFullDescription);
  };

  return (
    <div className={styles.imageCard}>
      <img src={src} alt={alt} className={styles.image} />
      <div>
        <p>
          <span className="fs_16 cl_red">
            <b>{name},</b>
          </span>
          <span className="fs_14 cl_gray"> {designation}</span>
        </p>

        <div className={styles.description}>
          {showFullDescription
            ? fullDescription
            : truncateDescription(fullDescription, maxLength)}
        </div>
        <button onClick={handleLearnMore} className={styles.learnMoreBtn}>
          {showFullDescription ? "Show less" : "Read more"}
        </button>
      </div>
    </div>
  );
};

const Testimony = ({ testimonialData }) => {
  return (
    <div className="ic_container">
      <div className="section_gap">
        <h1 className="section_title">{testimonialData?.header}</h1>
        <div className={styles.galleryContainer}>
          {testimonialData?.items?.map((image, index) => (
            <ImageCard
              key={index}
              src={image?.image}
              alt={image?.title}
              fullDescription={image?.description}
              name={image?.title}
              designation={image?.designation}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimony;
