"use client";
import React, { useRef, useState } from 'react';
import styles from './Pattern.module.css';

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import EducationHeroSection from './EducationHeroSection/EducationHeroSection';
import { faInfo, faClipboardCheck, faTag, faClapperboard, faQuestion, faCheck, faClipboard } from "@fortawesome/free-solid-svg-icons";
import Course from '@/components/Course/Course';

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";



const Pattern = ({ 
  exam,
  why_mentors,
  packages,
  price,
  free_material,
  Why,
  course_feature,
  exam_structure,
  eligibility,
 }) => {
  const [hovered, setHovered] = useState(null);
  const sections = [
    { id: 'Exam Structure', title: `Modules`, icon: faClipboard, content: exam_structure },
    { id: 'Course Content', title: `Contents`, icon: faClipboard, content: course_feature },
    { id: 'Why Mentors', title: "Why Mentors'", icon: faInfo, content: why_mentors },
    { id: 'Eligibility', title: `${exam} Eligibility`, icon: faClapperboard, content: eligibility },
    { id: 'Available Packages', title: 'Available Packages', icon: faClipboardCheck, content: packages },
    { id: 'Pricing', title: 'Pricing', icon: faTag, content: price },
    { id: 'Free Materials', title: 'Free Materials', icon: faClapperboard, content: free_material },
    { id: 'Why', title: `Why ${exam}`, icon: faQuestion, content: Why },
  ];

  const validSections = sections.filter(section => section.content);
  const handleClick = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const offset = 80; // Adjust this value as needed
      const bodyRect = document.body.getBoundingClientRect().top;
      const sectionRect = section.getBoundingClientRect().top;
      const sectionPosition = sectionRect - bodyRect;

      window.scrollTo({
        top: sectionPosition - offset,
        behavior: 'smooth',
      });
    }
  };
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    adaptiveHeight: false,
    centerMode: false, // Ensure center mode is off
    centerPadding: "0px", // Remove any padding that centers slides
    responsive: [
      {
        breakpoint: 1399,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1199,
        settings: {
          dots: false,
          arrows: false,
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 991,
        settings: {
          dots: false,
          arrows: false,
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 575,
        settings: {
          dots: false,
          arrows: false,
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className={styles.pageContainer}>
      <div className={styles.stickyMenu}>
        {validSections.map((section) => (
          <div
            key={section.id}
            className={`${styles.menuItem} ${hovered === section.id ? styles.hovered : ""}`}
            onMouseEnter={() => setHovered(section.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => handleClick(section.id)}
          >
            <FontAwesomeIcon className={styles.icon} icon={section.icon} />
            <span className={styles.title}>{section.title}</span>
          </div>
        ))}
      </div>

      <div className={styles.sectionsContainer}>
        {validSections.map((section) => (

          <div key={section.id} id={section.id} className={styles.section}>
            <h2 className="fs_40">{section.title}</h2>
            {section.id === "Exam Structure" && exam_structure && (
              <div className={styles.exam_table}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {exam_structure.some(row => row.section) && <th>Component</th>}
                      {exam_structure.some(row => row.timeAllotted) && <th>Time Allotted</th>}
                      {exam_structure.some(row => row.numberOfQuestions) && <th>Number of Questions</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {exam_structure.map((row, index) => (
                      <tr key={index}>
                        {row.section && <td>{row.section}</td>}
                        {row.timeAllotted && <td>{row.timeAllotted}</td>}
                        {row.numberOfQuestions && <td>{row.numberOfQuestions}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.id === "Course Content" && course_feature && (
              <div className={styles.PackageBox}>
                {Object.keys(course_feature).map((key) => (
                  <div key={key} className={styles.package}>
                    {/* Display the course name */}
                    <h3 className="fs_18 txt_center cl_red">{course_feature[key].name}</h3>

                    {/* Conditionally map Modules */}
                    {course_feature[key].module ? (
                      <ul className={styles.classList}>
                        {course_feature[key].module.map((module, moduleIndex) => (
                          <li key={moduleIndex} className="fs_16">
                            <b>{module.title}</b>

                            {/* Mapping Submodules (if they exist) */}
                            {module.subModule && (
                              <ul>
                                {module.subModule.map((sub, subIndex) => (
                                  <li key={subIndex} className="fs_16">
                                    {sub.title}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="fs_16 txt_center"></p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {section.id === "Eligibility" && eligibility && (
              <div className={styles.eligibilityContainer}>
                <a href={eligibility.pdf} target="_blank" rel="noopener noreferrer" className={styles.eligibilityLink}>
                  Download Eligibility PDF( As per DU&apos;s requirement)
                </a>
              </div>
            )}




            {/* Why Mentors Section */}
            {section.id === "Why Mentors" && why_mentors && (
              <div className={styles.infoBox}>
                {why_mentors.imageUrl && (
                  <img src={why_mentors.imageUrl} alt="Why Mentors" className={styles.image} />
                )}
                <div>
                  {why_mentors.paragraph && (
                    <p className="fs_18">{why_mentors.paragraph || "Description not available"}</p>
                  )}
                  {why_mentors.description && Array.isArray(why_mentors.description) ? (
                    <ul className="fs_18">
                      {why_mentors.description.map((item, index) => (
                        <li key={index} className='mb_8'>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="fs_18">{why_mentors.description || "Description not available"}</p>
                  )}
                  {why_mentors.benefit && Array.isArray(why_mentors.benefit) ? (
                    <>
                      <h3 className='fs_18'>Other Benefits</h3>
                      <ul className="fs_18">
                        {why_mentors.benefit.map((item, index) => (
                          <li key={index} className='mb_8'>{item}</li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="fs_18">{why_mentors.benefit}</p>
                  )}
                </div>
              </div>
            )}

            {/* Available Packages Section */}
            {section.id === "Available Packages" && packages && (
              <div className={styles.PackageBox}>
                {Object.keys(packages).map((key) => (
                  <div key={key} className={styles.package}>
                    <h3 className='fs_18 txt_center cl_red'>{packages[key].name}</h3>

                    {/* Mapping Modules */}
                    <ul className={styles.classList}>
                      {Object.keys(packages[key].module).map((moduleKey) => (
                        <li key={moduleKey} className='fs_16'>
                          <span>{packages[key].module[moduleKey].name}</span>
                          <span>{packages[key].module[moduleKey].classes}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mapping Tests if exists */}
                    {packages[key].tests && (
                      <>
                        <h3 className='fs_16 txt_center '>{packages[key].name} Tests</h3>
                        <ul className={styles.classList}>
                          {Object.keys(packages[key].tests).map((testKey) => (
                            <li key={testKey} className='fs_16'>
                              <span>{packages[key].tests[testKey].name}</span>
                              <span>{packages[key].tests[testKey].classes}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {/* Mapping Additional List */}
                    {packages[key].list && (
                      <ul className={styles.classitem}>
                        {packages[key].list.map((item, index) => (
                          <li key={index} className='fs_16'><b>{item}</b></li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
            {/* Pricing Section */}
            {section.id === "Pricing" && price && (
              <div className={styles.priceBox}>
                {Object.keys(price).map((key) => (
                  <div key={key} className={styles.price}>
                    <h3 className='fs_18 txt_center'>{price[key].name}</h3>
                    <h3 className='fs_40 txt_center'>{price[key].money} ৳</h3>
                    {price[key].online_money && (
                      <h3 className='fs_40 txt_center'>{price[key].online_money} ৳ (Online)</h3>
                    )}
                    <ul>
                      {price[key].list.map((item, index) => (
                        <li key={index} className='fs_16'><b><FontAwesomeIcon icon={faCheck} /></b>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Free Materials Section */}
            {section.id === "Free Materials" && free_material && (
              <div className={styles.freeMaterialsBox}>
                <p className='fs_16'>{free_material.description}</p>
                <div className={styles.courseSliderWrap}>
                  <Slider {...settings}>
                    {Object.keys(free_material.course).map((key) => (
                      <div key={key}>
                        <div className={styles.courseInnerSliderWrap}>
                          <Course
                            title={free_material.course[key].title}
                            image={free_material.course[key].image}
                            lesson={free_material.course[key].lesson}
                            mock={free_material.course[key].mock}
                            duration={free_material.course[key].duration}
                            link={free_material.course[key].link}
                          />
                        </div>
                      </div>
                    ))}
                  </Slider>
                </div>
              </div>
            )}


            {/* Why Section */}


            {section.id === "Why" && Why && (
              <div className={styles.whyBox}>

                {Why && Array.isArray(Why.description) ? (
                  <ul className="fs_18">
                    {Why.description.map((item, index) => (
                      <li key={index} className='mb_8'>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="fs_18">{why_mentors.description || "Description not available"}</p>
                )}
              </div>
            )}


          </div>
        ))}
      </div>
    </div>
  );
};

export default Pattern;
