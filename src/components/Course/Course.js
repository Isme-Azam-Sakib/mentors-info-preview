"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import styles from './Course.module.css'; // Assuming you have a CSS module for this component
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookOpen, faClock } from "@fortawesome/free-solid-svg-icons";

function Course({ title, image, lesson, duration, link }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(link); // Navigates to the provided link
  };

  return (
    <div
      className={styles.course}
      onClick={handleClick}
      role="button" // Accessibility: indicates the element is interactive
      tabIndex={0} // Makes it focusable
      onKeyDown={(e) => e.key === 'Enter' && handleClick()} // Handles keyboard navigation
    >
      <img src={image} alt={title} className={styles.courseImage} />
      <div className={styles.content}>
        <h4 className={`${styles.courseTitle} fs_20`}>{title}</h4>
        <span className={styles.LessonsAndMock}>
          <p className={`${styles.courseLesson} fs_14}`}>
            <FontAwesomeIcon className={styles.icon} icon={faBookOpen} /> {lesson} Lessons
          </p>
          <p className={`${styles.courseMock} fs_14}`}>
            <FontAwesomeIcon className={styles.icon} icon={faClock} /> {duration}
          </p>
        </span>
      </div>
    </div>
  );
}

export default Course;
