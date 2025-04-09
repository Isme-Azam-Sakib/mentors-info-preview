"use client";
import React from 'react'
import styles from './EducationHeroSection.module.css';
const ModuleSection = ({modules}) => {
  return (
    <div className={styles.modules}>
        {modules && modules.length > 0 ? (
          modules.map((module, index) => (
          <div className={styles.b_right} key={index}>
            <h2 className="fs_22 cl_red">{module.heading}</h2>
            <p className="fs_18">
              {Array.isArray(module?.content)
                ? module?.content.map((item, index) => <li key={index}>{item}</li>)
                : module?.content}
            </p>
          </div>
          ))
        ):(
          <div className={styles.b_right}>
            <h2 className="fs_22 cl_red">{modules.heading}</h2>
            <p className="fs_18">
              {Array.isArray(modules.content)
                ? modules.content.map((item, index) => <li key={index}>{item}</li>)
                : modules.content}
            </p>
          </div>
        )}
      </div>
  )
}

export default ModuleSection