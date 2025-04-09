import React from 'react';
import styles from './EducationHeroSection.module.css';

function EducationHeroSection({
  title,
  description,
  image1,
  module1title,
  module1des,
  module2title,
  module2des,
  module3title,
  module3des,
  module4title,
  module4des,
  module5title,
  module5des,
  module6title,
  module6des,
  module7title,
  module7des,
  module8title,
  module8des,
}) {
  return (
    <div className="ic_container">
      <div className={styles.education_top}>
        <div className={styles.left}>
          <h1 className="fs_40">{title}</h1>
          <p className="fs_18">{description}</p>
        </div>
        <div className={styles.right}>
          <img src={image1} alt="Image 1" className={styles.image1} />
        </div>
      </div>
      <div className={styles.modules}>
        {module1des && (
          <div className={styles.b_right}>
            <h2 className="fs_22 cl_red">{module1title}</h2>
            <p className="fs_18">
              {Array.isArray(module1des)
                ? module1des.map((item, index) => <li key={index}>{item}</li>)
                : module1des}
            </p>
          </div>
        )}
        {module2des && (
          <div className={styles.b_right}>
            <h2 className="fs_22 cl_red">{module2title}</h2>
            <p className="fs_18">
              {Array.isArray(module2des)
                ? module2des.map((item, index) => <li key={index}>{item}</li>)
                : module2des}
            </p>
          </div>
        )}
        {module3des && (
          <div className={styles.b_right}>
            <h2 className="fs_22 cl_red">{module3title}</h2>
            <p className="fs_18">
              {Array.isArray(module3des)
                ? module3des.map((item, index) => <li key={index}>{item}</li>)
                : module3des}
            </p>
          </div>
        )}
            {module4des && (
          <div className={styles.b_right}>
            <h2 className="fs_22 cl_red">{module4title}</h2>
            <p className="fs_18">
              {Array.isArray(module3des)
                ? module4des.map((item, index) => <li key={index}>{item}</li>)
                : module4des}
            </p>
          </div>
        )}
            { module5des && (
          <div className={styles.b_right}>
            <h2 className="fs_22 cl_red">{module5title}</h2>
            <p className="fs_18">
              {Array.isArray(module5des)
                ? module5des.map((item, index) => <li key={index}>{item}</li>)
                : module5des}
            </p>
          </div>
        )}
            { module6des && (
          <div className={styles.b_right}>
            <h2 className="fs_22 cl_red">{module6title}</h2>
            <p className="fs_18">
              {Array.isArray(module6des)
                ? module6des.map((item, index) => <li key={index}>{item}</li>)
                : module6des}
            </p>
          </div>
        )}
            { module7des && (
          <div className={styles.b_right}>
            <h2 className="fs_22 cl_red">{module7title}</h2>
            <p className="fs_18">
              {Array.isArray(module7des)
                ? module7des.map((item, index) => <li key={index}>{item}</li>)
                : module7des}
            </p>
          </div>
        )}
         { module8des && (
          <div className={styles.b_right}>
            <h2 className="fs_22 cl_red">{module8title}</h2>
            <p className="fs_18">
              {Array.isArray(module8des)
                ? module8des.map((item, index) => <li key={index}>{item}</li>)
                : module8des}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EducationHeroSection;
