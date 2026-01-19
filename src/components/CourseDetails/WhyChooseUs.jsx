"use client";

import SvgIcon from "../SvgIcon";

const getDefaultIcon = (title, index) => {
  const iconMap = {
    "Writing and Reading Assessments": (
      <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    "Expert Instructors": (
      <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    "Proven Strategies": (
      <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    "24/7 Support": (
      <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    "Mock Tests": (
      <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    "One Year Post-Course Support": (
      <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return iconMap[title] || (
    <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
};

export default function WhyChooseUs({ whyChooseUsData }) {
  if (!whyChooseUsData || !whyChooseUsData.is_active) {
    return null;
  }

  const activeItems = whyChooseUsData.items
    ?.filter((item) => item.is_active)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  if (!activeItems || activeItems.length === 0) {
    return null;
  }

  const renderIcon = (iconUrl, title, index, sizeClass = "w-6 h-6") => {
    if (!iconUrl) {
      return (
        <div className={`${sizeClass} text-black flex items-center justify-center`}>
          {getDefaultIcon(title, index)}
        </div>
      );
    }

    const isSvg = iconUrl.toLowerCase().endsWith('.svg');

    if (isSvg) {
      return (
        <SvgIcon
          src={iconUrl}
          alt={title}
          className={sizeClass}
        />
      );
    } else {
      return (
        <img
          src={iconUrl}
          alt={title}
          className={`${sizeClass} object-contain`}
        />
      );
    }
  };

  return (
    <div className="w-full pt-6 sm:pt-8 md:pt-12 lg:pt-16 xl:pt-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
        <div className="mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-24 relative">
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 relative z-10">
            <div className="text-accent opacity-10 flex-shrink-0">
              <i className="fi fi-rs-comments-question text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-6xl"></i>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-headingcolor -ml-4 sm:-ml-6 md:-ml-8 leading-tight">
              Why Choose Mentors'
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 ">
          {activeItems.map((item, index) => (
            <div
              key={index}
              className="relative rounded-[30px] sm:rounded-[40px] md:rounded-[50px] pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-4 sm:pb-5 md:pb-6 lg:pb-7 px-4 sm:px-5 md:px-6 lg:px-7 shadow-sm border border-border hover:bg-white hover:border-none transition-all duration-300 mb-8 lg:mb-20"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full bg-bgsecondary shadow-md border border-gray-200 flex items-center justify-center z-10">
                {renderIcon(item.icon, item.title, index, "w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12")}
              </div>
              <div className="flex flex-col items-start text-left pt-3 sm:pt-4 md:pt-6 lg:pt-8">
                <h3 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 md:mb-4 leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
