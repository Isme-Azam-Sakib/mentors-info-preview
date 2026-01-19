"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const ScrollEffectComponent = ({ platformData }) => {
  const containerRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedButton, setSelectedButton] = useState(
    platformData?.items?.[0]?.course_title || ""
  );
  const [imageKey, setImageKey] = useState(0);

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
    setImageKey((prev) => prev + 1);
  };

  useEffect(() => {
    if (platformData?.items?.length > 0) {
      const filteredItems = platformData.items.filter(
        (item) => item.course_title !== "Batch Schedule"
      );
      if (filteredItems.length > 0 && !selectedButton) {
        setSelectedButton(filteredItems[0].course_title);
      } else if (selectedButton === "Batch Schedule" && filteredItems.length > 0) {
        setSelectedButton(filteredItems[0].course_title);
      }
    }
  }, [platformData, selectedButton]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const platformCurrentData = platformData?.items?.find(
    (item) => item?.course_title === selectedButton
  );

  const handleButtonClickAction = (url, linkType) => {
    if (linkType === "external") {
      window.open(url, "_blank");
    } else {
      window.location.href = url;
    }
  };

  return (
    <div className="ic_container">
      <div
        ref={containerRef}
        className=" min-h-[600px] md:min-h-[700px] lg:min-h-[800px] py-8 md:py-12 lg:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Layout*/}
          <div className="lg:hidden">
            {platformData?.header && (
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-headingcolor mb-4 md:mb-6 text-center">
                {platformData.header}
              </h2>
            )}
            <div className="flex flex-wrap gap-2 sm:gap-2.5 md:gap-3 mb-4 sm:mb-5 md:mb-6 justify-center overflow-x-auto pb-2">
              {platformData?.items
                ?.filter((item) => item.course_title !== "Batch Schedule")
                ?.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleButtonClick(item.course_title)}
                    className={`px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full text-xs sm:text-sm md:text-base font-medium transition-all duration-300 whitespace-nowrap ${
                      selectedButton === item.course_title
                        ? "bg-accent text-white shadow-lg"
                        : "bg-white text-bodyText border border-border hover:bg-bgsecondary"
                    }`}
                  >
                    {item?.course_title}
                  </button>
                ))}
            </div>

            {/* Image on Mobile */}
            {platformCurrentData?.image && (
              <div className="flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                <div
                  key={`mobile-${imageKey}`}
                  className="relative w-full max-w-xs sm:max-w-sm md:max-w-md aspect-square rounded-[40px] sm:rounded-[45px] md:rounded-[50px] overflow-hidden animate-fade-in"
                >
                  <Image
                    src={platformCurrentData.image}
                    alt={
                      platformCurrentData?.course_title ||
                      platformCurrentData?.header ||
                      "Course Image"
                    }
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, 50vw"
                  />
                </div>
              </div>
            )}

            {/* Description on Mobile */}
            {platformCurrentData && (
              <div className="mb-4 sm:mb-5 md:mb-6 text-center px-2 sm:px-4">
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-bodyText leading-relaxed">
                  {platformCurrentData?.image_description ||
                    platformCurrentData?.header_description}
                </p>
              </div>
            )}

            {/* Learn More Button on Mobile */}
            {(platformCurrentData?.button_url || platformCurrentData?.banner_url) && (
              <div className="flex justify-center">
                <button
                  onClick={() =>
                    handleButtonClickAction(
                      platformCurrentData?.button_url || platformCurrentData?.banner_url,
                      platformCurrentData?.link_type || "internal"
                    )
                  }
                  className="inline-flex items-center gap-2 bg-headingcolor text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full text-xs sm:text-sm md:text-base lg:text-lg font-medium hover:bg-accent transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer"
                >
                  Learn More
                  <svg
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* Desktop Layout */}
          <div
            className={`hidden lg:grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 transition-all duration-500 ${isScrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
          >
            {/* Left Column  */}
            <div className="flex flex-col justify-center gap-4 sm:gap-4.5 md:gap-5 lg:gap-6 xl:gap-7 order-2 lg:order-1">
              {platformData?.header && (
                <h2 className="font-extrabold text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-headingcolor mb-2 sm:mb-3 md:mb-4">
                  {platformData.header}
                </h2>
              )}
              {platformData?.items
                ?.filter((item) => item.course_title !== "Batch Schedule")
                ?.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleButtonClick(item.course_title)}
                    className={`group bg-white rounded-[35px] sm:rounded-[10px] md:rounded-[20px] lg:rounded-[30px] px-3 sm:px-4 md:px-5 lg:px-6 xl:px-7 py-2 sm:py-2.5 md:py-3 lg:py-3.5 xl:py-4 shadow-md hover:shadow-lg transition-all duration-300 ${selectedButton === item.course_title
                        ? "ring-2 ring-accent shadow-lg"
                        : ""
                      }`}
                  >
                    <div className="flex items-center justify-between gap-3 sm:gap-3.5 md:gap-4 lg:gap-5">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl font-bold text-headingcolor mb-1 sm:mb-1">
                          {item?.course_title}
                        </h3>
                        <p className="text-xs sm:text-xs md:text-sm lg:text-base text-bodyText2 leading-relaxed">
                          {item?.image_description || item?.header_description || "and many more"}
                        </p>
                      </div>
                      {(item?.button_url || item?.banner_url) ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleButtonClickAction(
                              item?.button_url || item?.banner_url,
                              item?.link_type || "internal"
                            );
                          }}
                          className={`flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${selectedButton === item.course_title
                              ? "bg-accent"
                              : "bg-accent group-hover:bg-accent/90"
                            }`}
                        >
                          <svg
                            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      ) : (
                        <div
                          className={`flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-full flex items-center justify-center transition-all duration-300 ${selectedButton === item.course_title
                              ? "bg-accent"
                              : "bg-accent group-hover:bg-accent/90"
                            }`}
                        >
                          <svg
                            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>

            {/* Right Column - Image Only */}
            {platformCurrentData?.image && (
              <div className="flex items-center justify-center order-1 lg:order-2">
                <div
                  key={imageKey}
                  className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl aspect-square rounded-[50px] overflow-hidden animate-fade-in"
                >
                  <Image
                    src={platformCurrentData.image}
                    alt={
                      platformCurrentData?.course_title ||
                      platformCurrentData?.header ||
                      "Course Image"
                    }
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollEffectComponent;
