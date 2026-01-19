"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { freeCourses, courseFreeCoursesMapping } from "@/components/Data/freeCourses";

export default function FreeCourses({ courseSlug }) {
  const getCoursesForSlug = (slug) => {
    if (!slug || !courseFreeCoursesMapping[slug]) {
      return [];
    }
    const courseKeys = courseFreeCoursesMapping[slug];
    return courseKeys.map((key) => freeCourses[key]).filter(Boolean);
  };

  const courses = courseSlug ? getCoursesForSlug(courseSlug) : Object.values(freeCourses);
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(4);

  useEffect(() => {
    const updateSlidesToShow = () => {
      const width = window.innerWidth;
      if (width >= 1280) {
        setSlidesToShow(4);
      } else if (width >= 1024) {
        setSlidesToShow(3);
      } else if (width >= 768) {
        setSlidesToShow(3);
      } else {
        setSlidesToShow(2);
      }
    };

    updateSlidesToShow();
    window.addEventListener('resize', updateSlidesToShow);
    return () => window.removeEventListener('resize', updateSlidesToShow);
  }, []);

  if (!courses || courses.length === 0) {
    return null;
  }

  const handlePrev = () => {
    sliderRef.current?.slickPrev();
  };

  const handleNext = () => {
    sliderRef.current?.slickNext();
  };

  const getSliderSettings = () => {
    return {
      infinite: courses.length > slidesToShow,
      slidesToShow: slidesToShow,
      slidesToScroll: 1,
      arrows: false,
      autoplay: false,
      adaptiveHeight: false,
      cssEase: "linear",
      initialSlide: 0,
      rtl: false,
      swipe: true,
      swipeToSlide: true,
      touchMove: true,
      beforeChange: (current, next) => setCurrentSlide(next),
    };
  };

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(0);
    }
  }, [courses]);

  useEffect(() => {
    const styleId = 'free-courses-slider-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        .free-courses-slider-container .slick-slider {
          overflow: visible !important;
          position: relative;
        }
        .free-courses-slider-container .slick-list {
          overflow-y: visible !important;
          overflow-x: hidden !important;
          padding: 8px 0 !important;
          margin: -8px 0 !important;
          max-height: none !important;
          height: auto !important;
        }
        .free-courses-slider-container .slick-track {
          display: flex !important;
          align-items: stretch !important;
          height: auto !important;
        }
        .free-courses-slider-container .slick-slide {
          height: auto !important;
        }
        .free-courses-slider-container .slick-slide > div {
          height: 100%;
        }
      `;
      document.head.appendChild(style);
    }
    return () => {
      const styleElement = document.getElementById(styleId);
      if (styleElement) {
        styleElement.remove();
      }
    };
  }, []);

  const showNavigation = courses.length > 2;

  return (
    <div className="w-full py-4 sm:py-6 md:py-8 lg:py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
        <div className="mb-8 sm:mb-12 md:mb-16 relative">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 relative z-10">
              <div className="text-accent opacity-10 flex-shrink-0">
                <i className="fi fi-br-lesson text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-6xl"></i>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-headingcolor -ml-4 sm:-ml-6 md:-ml-8 leading-tight">
                Free Recorded Courses
              </h2>
            </div>
            {showNavigation && (
              <div className="flex items-center gap-2 sm:gap-3 md:gap-4 w-full lg:w-auto justify-start lg:justify-end">
                <button
                  onClick={handlePrev}
                  disabled={currentSlide === 0}
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 border border-gray-300 rounded-lg flex items-center justify-center text-headingcolor hover:text-accent hover:border-accent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Previous"
                >
                  <i className="fi fi-br-angle-left text-base sm:text-lg md:text-xl lg:text-2xl"></i>
                </button>
                <button
                  onClick={handleNext}
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 border border-gray-300 rounded-lg flex items-center justify-center text-headingcolor hover:text-accent hover:border-accent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Next"
                >
                  <i className="fi fi-br-angle-right text-base sm:text-lg md:text-xl lg:text-2xl"></i>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative overflow-y-visible overflow-x-hidden py-8">
          <div className="free-courses-slider-container">
            <Slider
              ref={sliderRef}
              {...getSliderSettings()}
              className="free-courses-slider"
            >
              {courses.map((course, index) => {
                return (
                  <div key={`${course.link}-${index}`} className="px-1.5 sm:px-2 md:px-2.5 lg:px-3">
                    <Link
                      href={course.link || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full cursor-pointer block"
                    >
                      <div className="relative w-full aspect-[16/9] flex-shrink-0">
                        <Image
                          src={course.image || "/images/default.png"}
                          alt={course.title || "Course"}
                          fill
                          className="object-cover rounded-t-2xl sm:rounded-t-3xl"
                          sizes="(max-width: 1024px) 50vw, 25vw"
                        />
                      </div>

                      <div className="flex-1 p-3 sm:p-4 md:p-5 bg-white flex flex-col rounded-b-2xl sm:rounded-b-3xl">
                        <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-black mb-3 sm:mb-4 line-clamp-2 leading-tight">
                          {course.title || "Course Title"}
                        </h3>

                        <div className="flex items-center gap-4 sm:gap-5 md:gap-6 mb-3 sm:mb-4">
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                            </svg>
                            <span className="text-xs sm:text-sm md:text-base text-black">
                              Lessons : {course.lesson || "0"}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs sm:text-sm md:text-base text-black">
                              {course.duration || "0 min"}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-3 mt-auto text-center">
                          <span className="text-xs sm:text-sm md:text-base text-gray-400 line-through">
                            {course.price || "৳ 0"}
                          </span>
                          <span className="text-sm sm:text-base md:text-lg font-bold text-black">
                            Free
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
}
