"use client";

import React, { useState } from "react";

const calculateOriginalPrice = (currentPrice, discountPercent = 30) => {
  if (!currentPrice) return null;
  const price = typeof currentPrice === 'string' 
    ? parseFloat(currentPrice.replace(/[^\d.]/g, '')) 
    : parseFloat(currentPrice);
  if (isNaN(price)) return null;
  return Math.round(price / (1 - discountPercent / 100));
};

const formatPrice = (price) => {
  if (!price) return null;
  const numPrice = typeof price === 'string' 
    ? parseFloat(price.replace(/[^\d.]/g, '')) 
    : parseFloat(price);
  if (isNaN(numPrice)) return price;
  return numPrice.toLocaleString('en-US');
};

const FeeCard = ({ course, isRegistrationService = false }) => {
  const onCampusPrice = course?.on_campus_fee;
  const onlinePrice = course?.online_fee;
  const discountPercent = 30;

  const onCampusOriginal = !isRegistrationService && onCampusPrice ? calculateOriginalPrice(onCampusPrice, discountPercent) : null;
  const onlineOriginal = !isRegistrationService && onlinePrice ? calculateOriginalPrice(onlinePrice, discountPercent) : null;

  const remarks = isRegistrationService && onlinePrice && onlinePrice !== "-" && onlinePrice !== "_" 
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
          {onCampusPrice && onCampusPrice !== "-" && (
            <>
              <div className="flex-1 min-w-[150px]">
                <div className="flex items-center gap-2 mb-2">
                  <i className="fi fi-ss-visit text-gray-900 text-base md:text-lg"></i>
                  <span className="text-sm md:text-base font-semibold text-gray-900">
                    {isRegistrationService ? "Registration Fee" : "On Campus Fee"}
                  </span>
                </div>
                {!isRegistrationService && (
                  <div className="flex items-baseline gap-2 flex-wrap">
                    {onCampusOriginal && (
                      <>
                        <span className="text-sm text-gray-500 line-through">
                          {formatPrice(onCampusOriginal)}
                        </span>
                        <span className="bg-[#FCEFEF] text-accent text-xs font-semibold px-2 py-1 rounded-md">
                          {discountPercent}% off
                        </span>
                      </>
                    )}
                  </div>
                )}
                <p className="text-xl md:text-2xl lg:text-3xl font-bold text-accent mt-1">
                  ৳ {formatPrice(onCampusPrice)}
                </p>
              </div>
              {!isRegistrationService && onlinePrice && onlinePrice !== "_" && onlinePrice !== "-" && (
                <div className="w-px bg-gray-200 hidden sm:block"></div>
              )}
            </>
          )}

          {!isRegistrationService && onlinePrice && onlinePrice !== "_" && onlinePrice !== "-" && (
            <div className="flex-1 min-w-[150px]">
              <div className="flex items-center gap-2 mb-2">
                <i className="fi fi-sr-video-camera-alt text-gray-900 text-base md:text-lg"></i>
                <span className="text-sm md:text-base font-semibold text-gray-900">Online Fee</span>
              </div>
              <div className="flex items-baseline gap-2 flex-wrap">
                {onlineOriginal && (
                  <>
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(onlineOriginal)}
                    </span>
                    <span className="bg-[#FCEFEF] text-accent text-xs font-semibold px-2 py-1 rounded-md">
                      {discountPercent}% off
                    </span>
                  </>
                )}
              </div>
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
    "AWC"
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
    } else if (filter === "AWC") {
      return courseNameLower.includes("advanced");
    }
    return true;
  };

  const getFilteredCourses = (courses) => {
    if (!activeFilter) return courses || [];
    return courses?.filter((course) => filterCourse(course?.course_name, activeFilter)) || [];
  };

  return (
    <div className="ic_container py-6 md:py-8 ">
      <div className="mb-6 md:mb-8 max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="text-base md:text-lg font-bold text-gray-900 whitespace-nowrap">
            Quick Searches :
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            {quickSearchFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(activeFilter === filter ? null : filter)}
                className={`px-4 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-200 whitespace-nowrap ${
                  activeFilter === filter
                    ? "border-2 border-accent bg-white text-gray-900"
                    : "border border-gray-300 bg-white text-gray-900 hover:border-gray-400"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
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
