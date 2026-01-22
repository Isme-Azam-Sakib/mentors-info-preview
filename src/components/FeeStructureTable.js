"use client";

import React, { useState, useRef, useEffect } from "react";
import ImageSlider from "./ImageSlider";

const calculateDiscountedPrice = (originalPrice, discountPercent) => {
  if (!originalPrice || discountPercent == null) return null;
  const price = typeof originalPrice === 'string'
    ? parseFloat(originalPrice.replace(/[^\d.]/g, ''))
    : parseFloat(originalPrice);
  const discount = typeof discountPercent === 'string'
    ? parseFloat(discountPercent.replace(/[^\d.]/g, ''))
    : parseFloat(discountPercent);
  if (isNaN(price) || isNaN(discount)) return null;
  return Math.round(price * (1 - discount / 100));
};

const formatPrice = (price) => {
  if (!price) return null;
  const numPrice = typeof price === 'string'
    ? parseFloat(price.replace(/[^\d.]/g, ''))
    : parseFloat(price);
  if (isNaN(numPrice)) return price;
  return numPrice.toLocaleString('en-US');
};

const slides = [
  {
    image: "/images/slides/slide-ielts.jpg",
    alt: "Batch Schedule",
    link: "https://mentorslearning.com/courselive/online-ielts-regular"
  },
  {
    image: "/images/slides/slide-spoken-english.jpg",
    alt: "Batch Schedule",
    link: "https://mentorslearning.com/courselive/online-spoken-english-and-phonetics"
  },
  {
    image: "/images/slides/slide-pte.jpg",
    alt: "Batch Schedule",
    link: "https://mentorslearning.com/bundle/pte-basic-package"
  }
];

const FeeCard = ({ course, isRegistrationService = false }) => {
  const pricing = isRegistrationService ? null : course?.pricing;
  const offlineP = pricing?.offline;
  const onlineP = pricing?.online;

  let onCampusPrice = course?.on_campus_fee;
  let onCampusOriginal = null;
  let onCampusDiscount = null;
  const hasDiscount = (d) => d != null && String(d).trim() !== "" && parseFloat(d) > 0;

  if (!isRegistrationService && offlineP?.original_price != null) {
    if (hasDiscount(offlineP.discount)) {
      onCampusPrice = calculateDiscountedPrice(offlineP.original_price, offlineP.discount);
      onCampusOriginal = offlineP.original_price;
      onCampusDiscount = offlineP.discount;
    } else {
      onCampusPrice = offlineP.original_price;
    }
  }

  let onlinePrice = course?.online_fee;
  let onlineOriginal = null;
  let onlineDiscount = null;
  if (!isRegistrationService && onlineP?.original_price != null) {
    if (hasDiscount(onlineP.discount)) {
      onlinePrice = calculateDiscountedPrice(onlineP.original_price, onlineP.discount);
      onlineOriginal = onlineP.original_price;
      onlineDiscount = onlineP.discount;
    } else {
      onlinePrice = onlineP.original_price;
    }
  }

  const hasOnCampus = !isRegistrationService && onCampusPrice != null && onCampusPrice !== "-" && String(onCampusPrice).trim() !== "";
  const hasOnline = !isRegistrationService && onlinePrice != null && onlinePrice !== "_" && onlinePrice !== "-" && String(onlinePrice).trim() !== "";
  const hasFirstCol = isRegistrationService
    ? (onCampusPrice != null && onCampusPrice !== "-" && String(onCampusPrice).trim() !== "")
    : hasOnCampus;

  const remarks = isRegistrationService && onlinePrice != null && onlinePrice !== "-" && onlinePrice !== "_"
    ? `Service Charge: ৳ ${formatPrice(onlinePrice)}`
    : course?.remarks;

  return (
    <div className="bg-transparent rounded-[30px] md:rounded-[35px] lg:rounded-[40px] border border-border hover:shadow-lg transition-shadow duration-300 p-4 md:p-6 max-w-5xl mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-2">
            {course?.course_name}
          </h3>
          {remarks && remarks !== "-" && (
            <p className="text-sm md:text-base text-gray-600">
              {remarks}
            </p>
          )}
        </div>

        <div className="flex flex-row gap-4 lg:gap-6">
          {hasFirstCol && (
            <>
              <div className="flex-1 min-w-[150px]">
                <div className="flex items-center gap-2 mb-2">
                  <i className="fi fi-ss-visit text-gray-900 text-base md:text-lg"></i>
                  <span className="text-sm md:text-base font-semibold text-gray-900">
                    {isRegistrationService ? "Registration Fee" : "On Campus Fee"}
                  </span>
                </div>
                {!isRegistrationService && onCampusOriginal != null && onCampusDiscount != null && (
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(onCampusOriginal)}
                    </span>
                    <span className="bg-[#FCEFEF] text-accent text-xs font-semibold px-2 py-1 rounded-md">
                      {onCampusDiscount}% off
                    </span>
                  </div>
                )}
                <p className="text-xl md:text-2xl lg:text-3xl font-bold text-accent mt-1">
                  ৳ {formatPrice(onCampusPrice)}
                </p>
              </div>
              {hasOnline && (
                <div className="w-px bg-gray-200 hidden sm:block"></div>
              )}
            </>
          )}

          {hasOnline && (
            <div className="flex-1 min-w-[150px]">
              <div className="flex items-center gap-2 mb-2">
                <i className="fi fi-sr-video-camera-alt text-gray-900 text-base md:text-lg"></i>
                <span className="text-sm md:text-base font-semibold text-gray-900">Online Fee</span>
              </div>
              {(onlineOriginal != null && onlineDiscount != null) && (
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-sm text-gray-500 line-through">
                    {formatPrice(onlineOriginal)}
                  </span>
                  <span className="bg-[#FCEFEF] text-accent text-xs font-semibold px-2 py-1 rounded-md">
                    {onlineDiscount}% off
                  </span>
                </div>
              )}
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-accent mt-1">
                ৳ {formatPrice(onlinePrice)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function FeeStructureTable({ feesData }) {
  const [activeFilter, setActiveFilter] = useState(null);
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const quickSearchFilters = [
    "IELTS",
    "PTE",
    "SAT",
    "Spoken English & Phonetics",
    "Foundation Grammar & Writing",
    "Advanced Writing",
    "GED",
    "IBA",
    "BBA",
    "MBA",
    "Private University",
  ];

  const filterCourse = (courseName, filter) => {
    if (!filter) return true;
    const courseNameLower = courseName?.toLowerCase() || "";

    if (filter === "IELTS") {
      return courseNameLower.includes("ielts");
    } else if (filter === "PTE") {
      return courseNameLower.includes("pte");
    } else if (filter === "SAT") {
      return courseNameLower.includes("sat");
    } else if (filter === "Spoken English & Phonetics") {
      return courseNameLower.includes("spoken") || courseNameLower.includes("phonetics");
    } else if (filter === "Foundation Grammar & Writing") {
      return courseNameLower.includes("grammar");
    } else if (filter === "Advanced Writing") {
      return courseNameLower.includes("advanced");
    } else if (filter === "GED") {
      return courseNameLower.includes("ged");
    } else if (filter === "IBA") {
      return courseNameLower.includes("iba");
    } else if (filter === "BBA") {
      return courseNameLower.includes("bba");
    } else if (filter === "MBA") {
      return courseNameLower.includes("mba");
    } else if (filter === "Private University") {
      return courseNameLower.includes("private") || courseNameLower.includes("university");
    }
    return true;
  };

  const getFilteredCourses = (courses) => {
    if (!activeFilter) return courses || [];
    return courses?.filter((course) => filterCourse(course?.course_name, activeFilter)) || [];
  };

  const checkScrollability = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const checkAfterRender = () => {
        setTimeout(() => checkScrollability(), 100);
      };
      checkScrollability();
      checkAfterRender();
      container.addEventListener('scroll', checkScrollability);
      window.addEventListener('resize', checkAfterRender);
      return () => {
        container.removeEventListener('scroll', checkScrollability);
        window.removeEventListener('resize', checkAfterRender);
      };
    }
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  return (
    <div className="ic_container py-6 md:py-8 ">
      <ImageSlider
        slides={slides}
        autoPlay={true}
        autoPlayInterval={10000}
        className="my-10 max-w-5xl mx-auto"
      />

      <div className="my-6 md:my-8 max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4 relative">
          {canScrollLeft && (
            <button
              onClick={scrollLeft}
              className="absolute left-0 z-10 bg-accent shadow-md rounded-full w-10 h-10 hover:bg-black transition-colors"
              aria-label="Scroll left"
            >
              <i className="fi fi-br-angle-left text-white hover:text-white text-lg transition-all duration-200"></i>
            </button>
          )}
          <div
            ref={scrollContainerRef}
            className={`flex items-center gap-6 overflow-x-auto scrollbar-hide flex-1 ${canScrollLeft ? 'pl-20' : ''
              } ${canScrollRight ? 'pr-20' : ''}`}
          >
            {quickSearchFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(activeFilter === filter ? null : filter)}
                className={`text-sm md:text-base text-gray-900 whitespace-nowrap transition-all duration-200 pb-2 ${activeFilter === filter
                  ? "border-b-2 border-accent font-extrabold transition-all duration-200"
                  : "border-b border-gray-300 hover:border-accent"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
          {canScrollRight && (
            <button
              onClick={scrollRight}
              className="absolute right-0 z-10 bg-accent shadow-md rounded-full w-10 h-10 hover:bg-black transition-colors"
              aria-label="Scroll right"
            >
              <i className="fi fi-br-angle-right text-white hover:text-white text-lg transition-all duration-200"></i>
            </button>
          )}
        </div>
      </div>

      {feesData?.map((fees) => {
        const filteredCourses = getFilteredCourses(fees?.course_fee_contents);

        if (fees?.slug === "test-preparation") {
          return (
            <div key={fees?.slug} className="mb-8 md:mb-12">
              <div className="flex items-center gap-2 mb-4 md:mb-6 max-w-5xl mx-auto">
                <i className="fi fi-br-price-tag text-accent text-xl md:text-2xl"></i>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
                  {fees?.name}
                </h2>
              </div>
              <div className="space-y-4 md:space-y-6">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course, index) => (
                    <FeeCard key={index} course={course} />
                  ))
                ) : (
                  <p className="text-center text-gray-600 py-8">
                    No courses found for the selected filter.
                  </p>
                )}
              </div>
              {fees?.special_notes && fees?.special_notes.length > 0 && (
                <div className="mt-6 md:mt-8 space-y-2">
                  {fees?.special_notes?.map((note, index) => (
                    <p className="text-sm md:text-base text-[#a00]" key={index}>
                      ** {note}
                    </p>
                  ))}
                </div>
              )}
            </div>
          );
        }
        return null;
      })}



      {feesData?.map((fees) => {
        const filteredCourses = getFilteredCourses(fees?.course_fee_contents);

        if (fees?.slug === "admission-aid") {
          return (
            <div key={fees?.slug} className="mb-8 md:mb-12">
              <div className="flex items-center gap-2 mb-4 md:mb-6 max-w-5xl mx-auto">
                <i className="fi fi-br-price-tag text-accent text-xl md:text-2xl"></i>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
                  {fees?.name}
                </h2>
              </div>
              <div className="space-y-4 md:space-y-6">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course, index) => (
                    <FeeCard key={index} course={course} />
                  ))
                ) : activeFilter ? (
                  <p className="text-center text-gray-600 py-8">
                    No courses found for the selected filter.
                  </p>
                ) : null}
              </div>
              {fees?.special_notes && fees?.special_notes.length > 0 && (
                <div className="mt-6 md:mt-8 space-y-2 max-w-5xl mx-auto">
                  {fees?.special_notes?.map((note, index) => (
                    <p className="text-sm md:text-base text-[#a00]" key={index}>
                      ** {note}
                    </p>
                  ))}
                </div>
              )}
            </div>
          );
        }

        if (fees?.slug === "registration-services") {
          return (
            <div key={fees?.slug} className="mb-8 md:mb-12">
              <div className="flex items-center gap-2 mb-4 md:mb-6 max-w-5xl mx-auto">
                <i className="fi fi-br-price-tag text-accent text-xl md:text-2xl"></i>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
                  {fees?.name}
                </h2>
              </div>
              <div className="space-y-4 md:space-y-6">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course, index) => (
                    <FeeCard key={index} course={course} isRegistrationService={true} />
                  ))
                ) : activeFilter ? (
                  <p className="text-center text-gray-600 py-8">
                    No courses found for the selected filter.
                  </p>
                ) : null}
              </div>
              {fees?.special_notes && fees?.special_notes.length > 0 && (
                <div className="mt-6 md:mt-8 space-y-2">
                  {fees?.special_notes?.map((note, index) => (
                    <p className="text-sm md:text-base text-[#a00]" key={index}>
                      ** {note}
                    </p>
                  ))}
                </div>
              )}
            </div>
          );
        }

        if (fees?.slug === "ged-heigh") {
          return (
            <div key={fees?.slug} className="mb-8 md:mb-12">
              <div className="flex items-center gap-2 mb-4 md:mb-6 max-w-5xl mx-auto">
                <i className="fi fi-br-price-tag text-accent text-xl md:text-2xl"></i>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
                  {fees?.name}
                </h2>
              </div>
              <div className="space-y-4 md:space-y-6">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course, index) => (
                    <FeeCard key={index} course={course} />
                  ))
                ) : activeFilter ? (
                  <p className="text-center text-gray-600 py-8">
                    No courses found for the selected filter.
                  </p>
                ) : null}
              </div>
              {fees?.special_notes && fees?.special_notes.length > 0 && (
                <div className="mt-6 md:mt-8 space-y-2 max-w-5xl mx-auto">
                  {fees?.special_notes?.map((note, index) => (
                    <p className="text-sm md:text-base text-bodyText2" key={index}>
                      ** {note}
                    </p>
                  ))}
                </div>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
