"use client";
import styles from "./EducationHeroSection.module.css";

const LeftImgRightContent = ({ section }) => {
  const { content, image } = section;
  return (
    <div className={styles.education_top}>
      <div className="mr-4">
        <img
          src={image}
          alt="Alter image"
          className={`${styles.image} ${styles.ic_why_enroll_image}`}
        />
      </div>
      <div className={styles.right}>
        {Array.isArray(content) ? (
          content.map((item, index) => (
            <div key={index} className="mb-3">
              {item?.title && <h1 className="fs_26">{item?.title}</h1>}
              <p className="fs_16">{item?.description}</p>
            </div>
          ))
        ) : (
          <div className="mb-3">
            {content?.title && <h1 className="fs_40">{content?.title}</h1>}
            <p className="fs_18">{content?.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeftImgRightContent;
