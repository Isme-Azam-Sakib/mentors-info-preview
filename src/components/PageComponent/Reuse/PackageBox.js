import React from "react";
import styles from "./EducationHeroSection.module.css";

const PackageBox = ({ section }) => {
  return (
    <>
      <div className={styles.modules}>
        <div className="">
          <h1 className="text-4xl font-bold text-red-600 mb-8">
            {section?.heading}
          </h1>

          <div className="grid md:grid-cols-2 gap-6">
            {section?.items &&
              section.items.length > 0 &&
              section?.items.map((section, index) => (
                <div
                  className="bg-gray-50 rounded-lg p-6 shadow-sm"
                  key={index}
                >
                  <h2 className="text-xl font-semibold text-red-600 text-center mb-6">
                    {section?.title}
                  </h2>

                  <div className="space-y-4">
                    {section?.modules &&
                      section?.modules.length > 0 &&
                      section?.modules.map((module, moduleIndex) => (
                        <div
                          className="flex justify-between border-b pb-2"
                          key={moduleIndex}
                        >
                          <span className="font-medium">{module?.label}</span>
                          <span>{module?.value}</span>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PackageBox;
