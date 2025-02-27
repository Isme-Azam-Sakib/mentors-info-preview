import React from 'react';
import styles from './EducationHeroSection.module.css';

const ContentBox = ({ section }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-medium text-red-600 mb-8">{section?.heading}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {section?.topics.map((item, index) => (
          <p
            key={index}
            className="bg-gray-50 rounded-lg p-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <h2 className="text-xl text-red-600 font-medium text-center">{item}</h2>
          </p>
        ))}
      </div>
    </div>
  );
};

export default ContentBox;
