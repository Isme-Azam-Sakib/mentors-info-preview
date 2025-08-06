"use client";
import React, { useState } from "react";
import styles from "./Location.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullhorn,
  faEnvelope,
  faPhoneAlt,
} from "@fortawesome/free-solid-svg-icons";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Location = ({ dhakaBranches }) => {
  const [hoveredImage, setHoveredImage] = useState("/images/location.png"); // Default background image
  const currentPath = usePathname();
  const handleLocationClick = (url) => {
    if (url == "#" || url == null) {
      otherLocationRef.current.scrollIntoView({ behavior: "smooth" });
    }
    if (
      (url != "#" || url == null) &&
      confirm("Do you want to open this location in Google Maps?")
    ) {
      window.open(url, "_blank");
    }
  };

  const handleMouseEnter = (image) => {
    const isDefaultImage = image.split("/").pop() === "default.png";
    setHoveredImage(isDefaultImage ? "/images/location.png" : image); // Change the background image
  };

  const handleMouseLeave = () => {
    setHoveredImage("/images/location.png"); // Reset to default
  };

  return (
    <div className="section_gap">
      <div
        className={styles.container}
        style={{
          backgroundImage: `url(${hoveredImage})`, // Dynamically set background image
        }}
      >
        <div className={styles.map}>
          <div className="ic_container">
            <div className={styles.locations}>
              <h1>
                Find Us <span className={styles.highlight}>Here</span>
              </h1>
              <div className={styles.cards}>
                {dhakaBranches?.map((location, index) => (
                  <div
                    key={index}
                    className={styles.card}
                    onClick={() => handleLocationClick(location?.map_url)}
                    onMouseEnter={() =>
                      handleMouseEnter(location?.map_image_url)
                    }
                    onMouseLeave={handleMouseLeave}
                  >
                    <img
                      src="/images/placeholder.png"
                      className={styles.placeholder}
                    ></img>
                    <div className={styles.card_content}>
                      <h3>{location?.name}</h3>
                      <p>{location?.address}</p>

                      <>
                        {currentPath == "/" ? (
                          <>
                            <p>
                              <FontAwesomeIcon
                                icon={faBullhorn}
                                // className={styles.icon}
                              />
                              <span className="ml-2 font-bold">
                                {location?.hotline}
                              </span>
                            </p>
                            <p>
                              <FontAwesomeIcon
                                icon={faEnvelope}
                                // className={styles.icon}
                              />
                              <span className="ml-2 font-bold">
                                {location?.email}
                              </span>
                            </p>
                          </>
                        ) : (
                          <>
                            <p>
                              <FontAwesomeIcon
                                icon={faPhoneAlt}
                                className={styles.icon}
                              />
                              <strong> {location?.hotline}</strong>
                            </p>
                          </>
                        )}
                      </>
                    </div>
                  </div>
                ))}
                <Link href="#other-branches">
                  <div className={styles.card}>
                    <img
                      src="/images/placeholder.png"
                      className={styles.placeholder}
                    ></img>
                    <div className={styles.card_content}>
                      <h3>Others Branch</h3>
                      <p>See our other branches...</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
