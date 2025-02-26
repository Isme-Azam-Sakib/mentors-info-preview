"use client";
import React, { useState } from "react";
import styles from "./Testimony.module.css";

const ImageCard = ({ src, alt, fullDescription, name, designation, maxLength = 140 }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const truncateDescription = (description, maxLength) => {
    if (description.length <= maxLength) {
      return description;
    }
    return `${description.substring(0, maxLength)}...`;
  };

  const handleLearnMore = () => {
    setShowFullDescription(!showFullDescription);
  };

  return (
    <div className={styles.imageCard}>
      <img src={src} alt={alt} className={styles.image} />
      <div>
        <p >
          <span className="fs_16 cl_red"><b>{name},</b></span><span className="fs_14 cl_gray"> {designation}</span>
        </p>
     
        <div className={styles.description}>
          {showFullDescription ? fullDescription : truncateDescription(fullDescription, maxLength)}
        </div>
        <button onClick={handleLearnMore} className={styles.learnMoreBtn}>
          {showFullDescription ? "Show less" : "Read more"}
        </button>
      </div>
    </div>
  );
};

const Testimony = () => {
  const images = [
    {
      src: "/images/Testimony/1.png",
      alt: "Image 1",
      fullDescription:
        "Hello Everyone. I recently completed a 2-month English speaking course at MENTOR'S, and I can confidently say it was an incredibly positive experience. Daily presentations improved my confidence and helped me overcome my mumbling problem. Nowadays, I speak fluently and feel very confident when talking to others. Our instructor was a very experienced and skillful teacher. She is very friendly and helpful. At last, I can say that I highly recommend this program to anyone looking to take their English skills to the next level, especially those who want to overcome the fear of speaking.",
      name: "MD Rifat Hossain",
      designation: "Student",
    },
    {
      src: "/images/Testimony/2.png",
      alt: "Image 2",
      fullDescription:
        "It was a really good experience being part of the After SSC Online-02 batch. We had a lot of fun during presentations, debating sessions, and completing the tasks. We had to make our project on different countries, and I had a great experience learning about various cultures and histories while working on the project. Our instructor was a wonderful person with a wealth of knowledge. She often chatted with us, asked about our day, gave us tips on improving our English and studying abroad. My friends were friendly and cooperative, making the experience even better. I truly enjoyed the supportive and engaging learning environment. The interactive sessions and collaborative projects helped me develop new skills. I now feel more confident in my abilities and am grateful for this enriching experience.Thankyou Mentors and.(Online After Ssc batch-02)",
      name: "Safwan Sporsho",
      designation: "Student",
    },
    {
      src: "/images/Testimony/3.png",
      alt: "Image 3",
      fullDescription:"Before joining this course, I was painfully shy to talk to anyone. I couldn't even get along with everyone. But after joining Mentors' I feel confidence while talking with others.My instructor is very nice. She is one of the most friendly teacher in my life. Her teaching way is really simple and joyful. She explain everything in a easy and understanding way. My course mates are friendly too. I had spend a great time with them. I done many fun activities in 'Language Club'.I met new people and communicate with them which helps me to develop my communication skills. The classes helped us to feel comfortable when we talk in English. It helps to remove our pronunciation and grammar mistakes. Now I'm glad to say that I feel confident when I talk in English. I'm really happy with their services in this course.Thank you Mentors'🖤",
      name: "Mukta Sarker",
      designation: "Student",
    },
    {
      src: "/images/Testimony/4.png",
      alt: "Image 4",
      fullDescription: "Assalamualaikum.SSC English Course of Mentors was really a very helpful and constructive course for me. I recently completed the course and couldn't be more pleased with the experience. I really waited for the next class everyday because there was a new activity in every class. Because of the comprehensive activities in every class, I enjoyed it very much. The course really helped me to build up my confidence in public speaking specially in English!And it is needless to talk about our instructor. She is an incredible instructor. Ma'am was so friendly and welcoming to everyone so that we can co-operate with each other and learn new things gradually. After all, I want to thank Mentors specially for the After SSC Course. Mentors gifts some unforgettable friends to after ssc students every year who really become a part of our life. With them I learned many things which is not possible to express in words. In conclusion, Mentors offers a top-notch learning experience that I would highly recommend to anyone looking to improve their English.Thank you.",
      name: "MD. Sazzadul Islam Nishad",
      designation: "Student",
    },
  ];

  return (
    <div className="ic_container">
      <div className="section_gap">
        <h1 className="section_title">What People Say About Us</h1>
        <div className={styles.galleryContainer}>
          {images.map((image, index) => (
            <ImageCard
              key={index}
              src={image.src}
              alt={image.alt}
              fullDescription={image.fullDescription}
              name={image.name}
              designation={image.designation}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimony;
