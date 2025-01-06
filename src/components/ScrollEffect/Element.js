import React from 'react';
import styles from './Element.module.css';
import Link from 'next/link';

function Element({ image, title, description, list, iconlist, subline, button_link }) {

  // Function to handle button click and navigate to the provided link
  const handleButton = () => {
    window.location.href = button_link;  // Navigate to the button_link
  };

  return (
    <div className={styles.element}>
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.image} />
        <p className={styles.subline}>{subline}</p>
      </div>
      <div className={styles.contentContainer}>
        <h2>{title}</h2>
        <p>{description}</p>
        {button_link && (
        <Link href={button_link}>
          <button className={styles.learnmoreBtn} onClick={handleButton}>Learn More</button>
        </Link>
      )}
        
        <ul className={styles.list}>
          {list.map((item, index) => (
            <li key={index} className={styles.listItem}>
              <img src={iconlist[index]} alt={`icon-${index}`} className={styles.icon} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Element;
