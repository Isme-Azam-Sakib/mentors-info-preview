"use client";
import styles from './EducationHeroSection.module.css';

const RightImgLeftContent = ({section}) => {
  const {title, subtitle, description, image} = section;
  return (
    <div className={styles.education_top}>
        <div className={styles.left}>
          {title && (
            <h1 className="fs_40">{title}</h1>
          )}
          {subtitle && (
            <h2 className="fs_30 text-slate-400">{subtitle}</h2>
          )}
          <p className="fs_18">{description}</p>
        </div>
        <div className={styles.right}>
          <img src={image} alt={title} className={styles.image1} />
        </div>
      </div>
  )
}

export default RightImgLeftContent