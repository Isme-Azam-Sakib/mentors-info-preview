"use client";
import { useState } from "react";
import styles from "./Countries.module.css";



  const features = [
    {
      icon: "/images/country/studyAbroad/ui2 8.png",
      count: "130+",
      title: "Universities Affiliated",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    {
      icon: "/images/country/studyAbroad/ui2 9.png",
      count: "800+",
      title: "Successful Visa",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    {
        icon: "/images/country/studyAbroad/ui2 10.png",
      count: "100+",
      title: "Cities Affiliated",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    {
        icon: "/images/country/studyAbroad/ui2 11.png",
      count: "7+",
      title: "Years of Experience",
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
  ];

const countries = [
    { name: "Australia", image: "/images/country/studyAbroad/Rectangle 276.png",link:"/studyabroad/australia" },
    { name: "UK", image: "/images/country/studyAbroad/Rectangle 277.png" ,link:"/studyabroad/uk" },
    { name: "USA", image: "/images/country/studyAbroad/Rectangle 278.png",link:"/studyabroad/usa"  },
    { name: "Canada", image: "/images/country/studyAbroad/Rectangle 280.png",link:"/studyabroad/canada" },
    { name: "Malaysia", image: "/images/country/studyAbroad/Rectangle 285.png" ,link:"/studyabroad/malaysia" },
    { name: "UAE", image: "/images/country/studyAbroad/Rectangle 286.png",link:"/studyabroad/uae"  },
  ];

function Countries() {
    const [hoveredIndex, setHoveredIndex] = useState(null);
  return (
    <>
    <div className={styles.container}>
      <div className={styles.heading}>
       <img src="/images/why_mentors.png"></img>
      </div>
      <div className={styles.featureList}>
        {features.map((feature, index) => (
          <div key={index} className={styles.featureItem}>
            <img src={feature.icon}></img>
            <h3 className="fs_46">{feature.count}</h3>
            <h4 className="fs_22">{feature.title}</h4>
            <p className="fs_14">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
    <img className={styles.second_banner}src="/images/studyAbroadBanner.png"></img>
    <h1 className="fs_46 cl_black txt_center mb_20">Explore the nation of your dreams </h1>
    <div className={styles.grid}>
      {countries.map((country, index) => (
        <div
          key={index}
          className={styles.card}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <a href={country.link}>
          <img src={country.image} alt={country.name} className={styles.image} />
          <div
            className={`${styles.overlay} ${
              hoveredIndex === index ? styles.showOverlay : ""
            }`}
          >
            <span className={styles.countryName}>{country.name}</span>
            
          </div>
          </a>
        </div>
      ))}
    </div>
    </>
  );
};


export default Countries