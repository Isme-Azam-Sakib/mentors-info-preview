import React from "react";
import styles from "./StudyAbroadHeroSection.module.css";
import Image from "next/image";

function StudyAbroadHeroSection({ title, description, image1 }) {
  return (
    <div className={styles.education_top}>
      <div className={styles.right}>
        <Image
          width={400}
          height={300}
          src={image1}
          alt="Abroad Image"
          // className={`${styles.image1} tw-w-full`}
          className="max-w-fit ml-2 rounded-lg shadow-5xl"
        />
      </div>
      <div className={styles.left}>
        <h1 className="fs_40">{title}</h1>
        <p className="fs_18">{description}</p>
      </div>
    </div>
  );
}

export default StudyAbroadHeroSection;
