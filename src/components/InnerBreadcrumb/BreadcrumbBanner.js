"use client";
import React from "react";
import styles from "./breadcrumb.module.css";

const BreadcrumbBanner = ({ title, subTitle, image }) => {
  return (
    
    <div
      className={` ${styles.ic_breadcrumb_banner} d_flex v_center h_center`}
      style={{ backgroundImage: `url(${image ? image : "/images/breadcrumb_bannaer.png"})` }} // Default fallback image
    >
      <div className={styles.overlay}></div> {/* Add overlay here */}
      <div className="ic_container">
        <div className={`${styles.ic_breadcrumb_content} `}>
          <h2 className="fs_50">{title === "ged" ? "GED" : title}</h2>
          {subTitle && <p className="fs_18"><span style={{color: "red", fontSize:"25px"}}>|</span> {subTitle}</p>}
        </div>
      </div>
    </div>
  );
};

export default BreadcrumbBanner;
