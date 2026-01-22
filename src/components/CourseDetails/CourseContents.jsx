"use client";

import SvgIcon from "../SvgIcon";

const getDefaultBookIcon = () => (
  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

export default function CourseContents({ courseContentsData }) {

  if (!courseContentsData || !courseContentsData.is_active) {
    return null;
  }

  const activeItems = courseContentsData.items
    ?.filter((item) => item.is_active)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  if (!activeItems || activeItems.length === 0) {
    return null;
  }

  const renderIcon = (iconUrl, alt, sizeClass = "w-5 h-5 sm:w-6 sm:h-6") => {
    if (!iconUrl) {
      return (
        <div className={`${sizeClass} text-gray-500`}>
          {getDefaultBookIcon()}
        </div>
      );
    }

    const isSvg = iconUrl.toLowerCase().endsWith('.svg');

    if (isSvg) {
      return (
        <SvgIcon
          src={iconUrl}
          alt={alt}
          className={sizeClass}
        />
      );
    } else {
      return (
        <img
          src={iconUrl}
          alt={alt}
          className={`${sizeClass} object-contain`}
        />
      );
    }
  };

  return (
    <div className="w-full py-8 sm:py-12 md:py-16 lg:py-10">
      <div className="bg-white rounded-[50px] px-8 py-8 max-w-7xl mx-auto">
        <div className="mb-6 sm:mb-8 md:mb-10">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="text-accent opacity-10 flex-shrink-0">
              <i className="fi fi-sr-script text-2xl sm:text-3xl md:text-6xl"></i>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-headingcolor -ml-8 leading-tight">
              Course Contents
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3 md:gap-6">
          {activeItems.map((item, index) => (
            <div
              key={index}
              className="bg-transparent rounded-[25px] sm:rounded-[40px] p-4 sm:p-5 md:p-6 shadow-sm border border-bgSecondary hover:border-none hover:bg-bgMain transition-all duration-300 group"
            >
              <div className="flex items-start gap-3 sm:gap-4 mb-3 ">
                <div className="flex-shrink-0 mt-0.5">
                  {renderIcon(item.icon, item.title, "w-8 h-8")}
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 leading-tight">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm sm:text-md text-bodyText leading-tight">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
