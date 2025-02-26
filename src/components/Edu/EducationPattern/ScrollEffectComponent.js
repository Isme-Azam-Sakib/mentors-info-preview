"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from './ScrollEffectComponent.module.css';

const ScrollEffectComponent = ({ buttonNames, buttonContent }) => {
  const containerRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedButton, setSelectedButton] = useState(buttonNames[0]); // Default to the first button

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
          <img src="/images/MentorsLearningLogo.png" alt="logo" className={styles.logoImg} />
        </div>

        <div className={isScrolled ? styles.btnContainerScrolled : styles.btnContainer}>
          <h3 className={`${styles.btnContainerH3} ${isScrolled ? styles.btnContainerH3Scrolled : ''}`}>
            One platform for limitless Study Abroad material
          </h3>
          <div className={styles.btns}>
            {buttonNames.map((key, index) => (
              <button
                key={key}
                className={`${styles[`btn${index + 1}`]} ${isScrolled ? styles[`btn${index + 1}Scrolled`] : ''} ${selectedButton === key ? styles.btnActive : ''}`}
                onClick={() => handleButtonClick(key)}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        <div className={isScrolled ? `${styles.designVisible} ${styles.slideIn}` : `${styles.designHidden} ${styles.slideOut}`}>
          {selectedButton === "General Information" && (
            <div className={styles.contentContainer}>
              <h2>{buttonContent[selectedButton].title} </h2>
              <div className={styles.generalInfoContainer}>
                <div className={styles.leftBox}>
                  <h3>Things You Should Know</h3>
                  <ul>
                    {buttonContent[selectedButton].list.map((item, index) => {
                      const [redText, normalText] = item.split(':');
                      return (
                        <li key={index}>
                          <span className={styles.redText}>{redText}:</span>
                          {normalText}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className={styles.rightBox}>
                  <div className={styles.admissionBox}>
                    <h3>Admission</h3>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          {buttonContent[selectedButton].table.headers.map((header, index) => (
                            <th key={index}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {buttonContent[selectedButton].table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p><b>When to apply: </b>{buttonContent[selectedButton].subline}</p>
                  </div>
                  <div className={styles.tuitionFeeBox}>
                    <h3>Tuition fee</h3>
                    <ul>
                      {buttonContent[selectedButton].list2.map((item, index) => {
                        const [redText, normalText] = item.split(':');
                        return (
                          <li key={index} style={{ listStyle: 'none' }}>
                            <span className={styles.redText}>{redText}:</span>
                            {normalText}
                          </li>
                        );
                      })}
                    </ul>
                    <ul>
                      {buttonContent[selectedButton].list3.map((item, index) => (
                        <li key={index} >{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          )}

          {selectedButton === "Scholarship" && (
            <div className={styles.contentContainer}>
              <h2>{buttonContent[selectedButton].title} </h2>
              <div className={styles.scholarshipContainer}>
                <div>
                  <img src={buttonContent[selectedButton].image} className={styles.scholarshipImage}></img>
                </div>
                <div>
                  <p>{buttonContent[selectedButton].description}</p>
                  <a className='normal_button' href={buttonContent[selectedButton].link}>View Details</a>
                </div>

              </div>
              <ul className={styles.scholarshipList}>
                {buttonContent[selectedButton].list.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

            </div>
          )}

          {selectedButton === "Partner Institutions" && (
            <div className={styles.contentContainer}>
              <h2>{buttonContent[selectedButton].title} </h2>
              <div className={styles.InstitutionContainer}>
                <div>
                  <img src={buttonContent[selectedButton].image} className={styles.InstituteImage}></img>
                </div>
                <div>
                  <p>{buttonContent[selectedButton].description}</p>
                  <a className='normal_button' href={buttonContent[selectedButton].link}>View All Partner Universities </a>
                </div>
              </div>
              <div>
                <ul className={styles.InstituteList}>
                  {buttonContent[selectedButton].list.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {selectedButton === "Admission" && (
            <div className={styles.contentContainer}>
              <h2>{buttonContent[selectedButton].title} </h2>
              <div>
                <div className={styles.admissionContainer}>
                  <div>
                    <img src={buttonContent[selectedButton].image} className={styles.AdmissionImage}></img>
                  </div>
                  <div>
                    <div>
                      <h3>1st Step</h3>
                      <ul>
                        {buttonContent[selectedButton].list.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3>2nd Step</h3>
                      <ul>
                        {buttonContent[selectedButton].list1.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  
                  </div>
                </div>
                <div>
                      <h3>3rd Step</h3>
                      <ul className={styles.thirdvisastep}>
                        {buttonContent[selectedButton].list2.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ul>
                    </div>
              </div>
            </div>
          )}

          {selectedButton === "Visa Processing" && (
             <div className={styles.contentContainer}>
             <h2>{buttonContent[selectedButton].title} </h2>
             <div>
               <div className={styles.visaContainer}>
                 <div>
                   <img src={buttonContent[selectedButton].image} className={styles.visaImage}></img>
                 </div>
                 <div>
                   <div>
                     <h3>1st Step</h3>
                     <ul>
                       {buttonContent[selectedButton].list.map((step, index) => (
                         <li key={index}>{step}</li>
                       ))}
                     </ul>
                   </div>
                   <div>
                     <h3>2nd Step</h3>
                     <ul>
                       {buttonContent[selectedButton].list1.map((step, index) => (
                         <li key={index}>{step}</li>
                       ))}
                     </ul>
                   </div>
                 </div>
               </div>
             </div>
           </div>
          )}
        </div>

      </div>
     
    </div>
  );
};

export default ScrollEffectComponent;
