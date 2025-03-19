"use client";
import React from "react";
import styles from "./Contact.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { usePathname } from "next/navigation";
import {
  faLocationDot,
  faEnvelope,
  faBookOpen,
  faGraduationCap,
  faPhone,
  faPhoneAlt,
  faBullhorn,
} from "@fortawesome/free-solid-svg-icons";

const Contact = ({
  title,
  address,
  studyAbroadNumbers,
  educationNumbers,
  email,
  is_main,
  phone,
  locationInsideDhaka,
}) => {
  const currentPath = usePathname();
  // Apply the 'darkMode' class conditionally if the key is 0
  const cardClass =
    is_main == 0 ? `${styles.card} ${styles.darkMode}` : styles.card;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address
  )}`;
  const handleAddressClick = () => {
    window.open(googleMapsUrl, "_blank", "noopener,noreferrer");
  };
  const mailtoLink = `mailto:${email}?subject=Inquiry%20from%20${encodeURIComponent(
    title
  )}`;

  return (
    <div className={cardClass}>
      <h2 className={styles.cardTitle} onClick={handleAddressClick}>
        {title}
      </h2>
      <p className={styles.cardAddress} onClick={handleAddressClick}>
        <FontAwesomeIcon icon={faLocationDot} className={styles.icon} />
        <span className={styles.line_design}>{address}</span>
      </p>

      {locationInsideDhaka ? (
        <>
          <p>
            <FontAwesomeIcon icon={faBullhorn} className={styles.icon} />
            <strong>Hotline: </strong>
            <span className={styles.line_design}>09610883388</span>
          </p>
        </>
      ) : (
        <>
          {currentPath == "/" ? (
            <>
              {educationNumbers && (
                <p className={styles.cardNumbers}>
                  <FontAwesomeIcon icon={faBookOpen} className={styles.icon} />
                  <strong>Education: </strong>
                  <span className={styles.line_design}>
                    {educationNumbers.join(", ")}
                  </span>
                </p>
              )}
            </>
          ) : (
            <>
              {educationNumbers && (
                <p className={styles.cardNumbers}>
                  <FontAwesomeIcon icon={faBookOpen} className={styles.icon} />
                  <strong>Education: </strong>
                  <span className={styles.line_design}>
                    {educationNumbers.join(", ")}
                  </span>
                </p>
              )}
              {studyAbroadNumbers && (
                <p className={styles.cardNumbers}>
                  <FontAwesomeIcon
                    icon={faGraduationCap}
                    className={styles.icon}
                  />
                  <strong>Study Abroad: </strong>
                  <span className={styles.line_design}>
                    {studyAbroadNumbers.join(", ")}
                  </span>
                </p>
              )}

              {phone && (
                <p className={styles.cardNumbers}>
                  <FontAwesomeIcon icon={faPhone} className={styles.icon} />
                  <strong>Contact: </strong>
                  <span className={styles.line_design}>{phone.join(", ")}</span>
                </p>
              )}
            </>
          )}
        </>
      )}

      <p className={styles.cardEmail}>
        <a href={mailtoLink} className={styles.emailLink}>
          <FontAwesomeIcon icon={faEnvelope} className={styles.icon} />
          <strong>Email: </strong>
          <span className={styles.line_design}>{email}</span>
        </a>
      </p>
    </div>
  );
};

export default Contact;
