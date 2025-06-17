"use client"
import React, { useEffect, useRef, useState } from 'react';
import styles from './TestPattern.module.css';
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInfo,faClipboardCheck,faTag,faClapperboard,faQuestion } from "@fortawesome/free-solid-svg-icons";



const TestPattern = ({ exam }) => {
    const buttonContent = [
        { id: 'Why Mentors', title: "Why Mentors'", icon: faInfo },
        { id: 'Available Packages', title: 'Available Packages', icon: faClipboardCheck },
        { id: 'Pricing', title: 'Pricing', icon: faTag },
        { id: 'Free Materials', title: 'Free Materials', icon: faClapperboard },
        { id: 'Why', title: `Why ${exam}`, icon: faQuestion }
    ];
  const containerRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedButton, setSelectedButton] = useState('IELTS');

 
  const handleScroll = () => {
    const container = containerRef.current;
    if (container) {
      const containerTop = container.getBoundingClientRect().top;
      const viewportHeight = window.innerHeight;

      if (containerTop <= viewportHeight * 0.7) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
  };

  const handleButtonClick = (buttonText) => {
    setSelectedButton(buttonText);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      <div id="scrollEffect" className={styles.container} ref={containerRef}>
        <div className={styles.logoContainer}>
          <h3 className={`${styles.btnContainerH3Scrolled}`}></h3>
        </div>

        <div className={isScrolled ? styles.btnContainerScrolled : styles.btnContainer}>
          {/* <h3 className={`${styles.btnContainerH3} ${isScrolled ? styles.btnContainerH3Scrolled : ''}`}>
            One platform for limitless educational material
          </h3> */}
          <div className={styles.btns}>
            {Object.keys(buttonContent).map((key) => (
              <button
                key={key}
                className={`${styles[`btn${Object.keys(buttonContent).indexOf(key) + 1}`]} ${isScrolled ? styles[`btn${Object.keys(buttonContent).indexOf(key) + 1}Scrolled`] : ''} ${selectedButton === key ? styles.btnActive : ''}`}
                onClick={() => handleButtonClick(key)}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        <div className={isScrolled ? `${styles.designVisible} ${styles.slideIn}` : `${styles.designHidden} ${styles.slideOut}`}>
          
        

       
     
         
       
        </div>
      </div>
    </div>
  );
};

export default TestPattern;
