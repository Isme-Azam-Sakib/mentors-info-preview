"use client";
import React, { useState } from 'react';
import styles from './Pattern.module.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfo, faGraduationCap, faPassport, faClipboardCheck, faBuildingColumns } from "@fortawesome/free-solid-svg-icons";


const sections = [
    { id: 'General Information', title: 'General Information', icon: faInfo },
    { id: 'Admission Process', title: 'Admission Process', icon: faClipboardCheck },
    { id: 'Visa Process', title: 'Visa Process', icon: faPassport },
    { id: 'Scholarships', title: 'Scholarships', icon: faGraduationCap },
    { id: 'Universities', title: 'Partner Institutes', icon: faBuildingColumns },
];

const Pattern = ({ generalInformation, partnerInstitutes, scholarships, scholarshipIntroduction, visaProcessing, admission }) => {
    const [hovered, setHovered] = useState(null);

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

    return (
        <div className={styles.pageContainer}>
            <div className={styles.stickyMenu}>
                {sections.map((section) => (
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
                {sections.map((section) => (
                    <div key={section.id} id={section.id} className={styles.section}>
                        {/* Applying global font-size classes */}
                        <h2 className="fs_40">{section.title}</h2> {/* Applying fs_40 class */}

                        {/* General Information Section */}
                        {section.id === "General Information" && generalInformation ? (
                            <div className={styles.generalInfoBox}>
                                <div className={styles.extraInfoContainer}>
                                    <div className={styles.generalInfoList}>
                                        <h3 className="fs_30">Things You Should Know</h3> {/* Applying fs_30 class */}
                                        <ul>
                                            {generalInformation.list.map((item, index) => (
                                                <li key={index} className="fs_16">
                                                    <span className={styles.importantText}>{item.split(":")[0]}:</span>{" "}
                                                    {item.split(":")[1]}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className={styles.extraInfo}>
                                        <h3 className="fs_30">Course Information</h3> {/* Applying fs_30 class */}
                                        <ul>
                                            {generalInformation.list2.map((item, index) => (
                                                <li key={index} className="fs_16">
                                                    <span className={styles.importantText}>{item.split(":")[0]}:</span>{" "}
                                                    {item.split(":")[1]}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Table for Admission Intakes */}
                                <div className={styles.tableContainer}>
                                    <h3 className="fs_30">Admission Intake</h3> {/* Applying fs_30 class */}
                                    <table className={styles.admissionTable}>
                                        <thead>
                                            <tr>
                                                {generalInformation.table.headers.map((header, index) => (
                                                    <th key={index} className="fs_18">{header}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {generalInformation.table.rows.map((row, rowIndex) => (
                                                <tr key={rowIndex}>
                                                    {row.map((cell, cellIndex) => (
                                                        <td key={cellIndex} className="fs_16">{cell}</td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className={styles.lowerAdmissionContainer}>
                                    <div className={styles.importantInfo}>
                                        <h3 className="fs_30">Important Notes</h3> {/* Applying fs_30 class */}
                                        <ul>
                                            {generalInformation.list3.map((item, index) => (
                                                <li key={index} className="fs_16">{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    {generalInformation.additional_requirement && (
                                        <div>
                                            <h3 className="fs_30">{generalInformation.additional_title}</h3>
                                            <ul>
                                                {generalInformation.additional_requirement.map((item, index) => (
                                                    <li key={index} className="fs_16">{item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                                <p className="fs_16 subline">Time to Apply: {generalInformation.subline}</p> {/* Applying fs_18 class */}
                            </div>
                        ) : null}

                        {/* Admission Section */}
                        {section.id === "Admission Process" && admission && (
                            <div className={styles.admissionBox}>
                                <div className={styles.imageContainer}>
                                    <img src={admission.image} alt="Admission" />
                                </div>
                                <div className={styles.StepContainer}>
                                    <h3 className="fs_30 mb_3">Step 1</h3> {/* Applying fs_30 class */}
                                    <div className={styles.step}>
                                        <ul>
                                            {admission.list.map((item, index) => <li key={index} className="fs_16">{item}</li>)}
                                        </ul>
                                    </div>
                                    <h3 className="fs_30 mb_3">Step 2</h3> {/* Applying fs_30 class */}
                                    <div className={styles.step}>
                                        <ul>
                                            {admission.list1.map((item, index) => <li key={index} className="fs_16">{item}</li>)}
                                        </ul>
                                    </div>
                                    <h3 className="fs_30 mb_3">Step 3</h3> {/* Applying fs_30 class */}
                                    <div className={styles.step}>
                                        <ul>
                                            {admission.list2.map((item, index) => <li key={index} className="fs_16">{item}</li>)}
                                        </ul>
                                    </div>
                                    {admission.list3 && (
                                        <div>
                                            <h3 className="fs_30 mb_3">Step 4</h3>
                                            <div className={styles.step}>
                                                <ul>
                                                    {admission.list3.map((item, index) => (
                                                        <li key={index} className="fs_16">{item}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )}
                                    {admission.list4 && (
                                        <div>
                                            <h3 className="fs_30 mb_3">Step 5</h3>
                                            <div className={styles.step}>
                                                <ul>
                                                    {admission.list4.map((item, index) => (
                                                        <li key={index} className="fs_16">{item}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Visa Processing Section */}
                        {section.id === "Visa Process" && visaProcessing && (
                            <div className={styles.visaBox}>
                                <div className={styles.StepContainer}>
                                    <h3 className="fs_30 mb_3">Step 1</h3> {/* Applying fs_30 class */}
                                    <div className={styles.step}>
                                        <ul>
                                            {visaProcessing.list.map((item, index) => <li key={index} className="fs_16">{item}</li>)}
                                        </ul>
                                    </div>
                                    <h3 className="fs_30 mb_3">Step 2</h3> {/* Applying fs_30 class */}
                                    <div className={styles.step}>
                                        <ul>
                                            {visaProcessing.list1.map((item, index) => <li key={index} className="fs_16">{item}</li>)}
                                        </ul>
                                    </div>
                                    {visaProcessing.list2 && (
                                        <div>
                                            <h3 className="fs_30 mb_3">Step 3</h3>
                                            <div className={styles.step}>
                                                <ul>
                                                    {visaProcessing.list2.map((item, index) => (
                                                        <li key={index} className="fs_16">{item}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )}
                                    {visaProcessing.list3 && (
                                        <div>
                                            <h3 className="fs_30 mb_3">Step 4</h3>
                                            <div className={styles.step}>
                                                <ul>
                                                    {visaProcessing.list3.map((item, index) => (
                                                        <li key={index} className="fs_16">{item}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )}
                                    {visaProcessing.list4 && (
                                        <div>
                                            <h3 className="fs_30 mb_3">Step 5</h3>
                                            <div className={styles.step}>
                                                <ul>
                                                    {visaProcessing.list4.map((item, index) => (
                                                        <li key={index} className="fs_16">{item}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className={styles.imageContainer}>
                                    <img src={visaProcessing.image} alt="Visa Processing" />
                                </div>
                            </div>
                        )}

                        {/* Render Partner Institutes */}
                        {section.id === "Universities" && partnerInstitutes.length > 0 ? (
                            <ul className={styles.universityList}>
                                {partnerInstitutes.map((university, index) => (
                                    <li key={index} className="fs_16">
                                        <strong>{university.name}</strong> - {university.location}
                                    </li>
                                ))}
                            </ul>
                        ) : null}

                        {/* Scholarships Section */}
                        {section.id === "Scholarships" ? (
                            <>
                                <p className="fs_16">{scholarshipIntroduction}</p> {/* Applying fs_16 class */}
                                {scholarships.length > 0 ? (
                                    <>
                                        <div className={styles.scholarshipIntro}>
                                            <h3 className="fs_30">Scholarship Opportunities</h3> {/* Applying fs_30 class */}

                                        </div>
                                        <ul className={styles.scholarshipList}>
                                        {Array.isArray(scholarships) && scholarships.length > 0 ? (
                                              <ul>
                                                {scholarships.map((scholarship, index) => (
                                                  <li key={index} className="fs_16">
                                                    <strong>{scholarship.name}</strong> - {scholarship.description}
                                                  </li>
                                                ))}
                                              </ul>
                                            ) : (
                                              <p>{scholarships || "No scholarships available"}</p>
                                            )}
                                        </ul>
                                    </>
                                ) : (
                                    <p className="fs_16">No specific scholarships available</p> // Message when no scholarships are available
                                )}
                            </>
                        ) : null}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Pattern;
