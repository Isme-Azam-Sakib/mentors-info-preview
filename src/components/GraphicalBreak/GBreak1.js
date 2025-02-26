import React from "react";
import styles from "./GBreak1.module.css";
import Link from "next/link";

function GBreak1() {
  return (
    <div className="ic_container">
      <div className="section_gap">
        <main className={styles.main}>
          <div className={styles.header}>
            <h1>
              {" "}
              Countries top <span className={styles.highlight}>learning </span>
              and <span className={styles.highlight}>
                education{" "}
              </span>platform{" "}
            </h1>
            <p>
              Mentors’ is the premier online education platform in offering a
              comprehensive suite of learning resources and tools with features
              like personalized learning paths, virtual classrooms, and
              collaborative tools, Mentors’ empowers learners to study at their
              own pace and engage with content in innovative ways. Whether
              preparing for exams, advancing career skills, or pursuing lifelong
              learning, It is the go-to destination for quality education and
              skill development{" "}
            </p>
          </div>
          <div className={styles.grid}>
            <Link className={styles.card} href="/education/ielts">
              <img
                src="/images/icons/resume.png"
                className={styles.icon}
                alt="IELTS"
              />
              <h3>IELTS</h3>
            </Link>
            <Link className={styles.card} href="/studyabroad">
              <img
                src="/images/icons/globe.png"
                className={styles.icon}
                alt="Study Abroad"
              />
              <h3>Study Abroad</h3>
            </Link>
            <Link className={styles.card} href="/course-fee">
              <img
                src="/images/icons/money1.png"
                className={styles.icon}
                alt="Course Fees"
              />
              <h3>Course Fees</h3>
            </Link>
            <Link className={styles.card} href="https://mentorslearning.com/">
              <img
                src="/images/icons/checklist.png"
                className={styles.icon}
                alt="Mentors Learning"
              />
              <h3>Online Learning</h3>
            </Link>
            <Link className={styles.card} href="/batch_schedule">
              <img
                src="/images/icons/time.png"
                className={styles.icon}
                alt="Batch Schedule"
              />
              <h3>Batch Schedule</h3>
            </Link>
            <Link className={styles.card} href="/corporate_training">
              <img
                src="/images/icons/training.png"
                className={styles.icon}
                alt="Corporate Training"
              />
              <h3>Corporate Training</h3>
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}

export default GBreak1;
