import React from "react";
import styles from "./Element.module.css";
import Link from "next/link";
import Image from "next/image";

function Element({
  image,
  title,
  description,
  list,
  iconlist,
  subline,
  button_link,
}) {
  // Function to handle button click and navigate to the provided link
  const handleButton = () => {
    window.location.href = button_link; // Navigate to the button_link
  };

  return (
    <div className={styles.element}>
      <div className={styles.imageContainer}>
        <Image
          width={400}
          height={300}
          src={image}
          alt={title}
          className="max-w-fit ml-2 rounded-lg shadow-5xl"
        />
        <p className={styles.subline}>{subline}</p>
      </div>
      <div className={styles.contentContainer}>
        <h2>{title}</h2>
        <p>{description}</p>
        {button_link && (
          <Link href={button_link}>
            <button className={styles.learnmoreBtn} onClick={handleButton}>
              Learn More
            </button>
          </Link>
        )}

        <ul className={styles.list}>
          {list?.map((item, index) => (
            <li key={index} className={styles.listItem}>
              <img
                src={item?.icon}
                alt={`icon-${index}`}
                className={styles.icon}
              />
              <span>{item?.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Element;
