import React from "react";
import styles from "./EducationHeroSection.module.css";

const ContentBox = ({ section }) => {
  return (
    <div className={styles.padding_left_60}>
      <h1 className="text-4xl font-medium text-red-600 mb-8">
        {section?.heading}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {section?.topics.map((item, index) => (
          <p
            key={index}
            className="bg-[#f7f7fa] rounded-lg p-5 flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <h3 className=" fs_18 txt_center cl_red text-center">{item}</h3>
          </p>
        ))}
      </div>
    </div>
  );
};

export default ContentBox;
