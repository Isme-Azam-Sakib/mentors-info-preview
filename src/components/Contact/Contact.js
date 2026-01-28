"use client";
import React from "react";

const Contact = ({
  title,
  address,
  studyAbroadNumbers,
  educationNumbers,
  email,
  is_main,
  phone,
  locationInsideDhaka,
  url,
  branchId,
}) => {
  const googleMapsUrl = url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  const handleMapClick = () => {
    window.open(googleMapsUrl, "_blank", "noopener,noreferrer");
  };

  const handleButtonClick = (e) => {
    e.stopPropagation();
    handleMapClick();
  };

  return (
    <div 
      className="group relative bg-white rounded-[30px] lg:rounded-[40px] p-5 sm:p-6 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
      onClick={handleMapClick}
      style={{ cursor: 'url(/cursor-location.svg), pointer' }}
      data-branch-id={branchId}
    >
      <div className="absolute inset-0 bg-gray-100 scale-0 group-hover:scale-100 origin-bottom-right transition-transform duration-300 rounded-[30px] lg:rounded-[40px] z-0"></div>

      <div className="relative z-10">


        
        <h2 className="text-md md:text-xl font-bold text-headingcolor mb-3 sm:mb-4">
          {title}
        </h2>
        <p className="text-xs md:text-sm lg:text-base text-bodyText flex items-start gap-2 mb-4 sm:mb-6 leading-tight">
        <i className="fi fi-sr-marker text-accent mt-1 flex-shrink-0"></i>
          <span>{address}</span>
        </p>

        {/* {locationInsideDhaka ? (
          <>
            {educationNumbers && (
              <p className="text-sm sm:text-base text-bodyText mb-2">
                <strong>Education: </strong>
                {educationNumbers}
              </p>
            )}
          </>
        ) :
          (
            <>
              {educationNumbers && (
                <p className="text-sm sm:text-base text-bodyText mb-2">
                  <strong>Education: </strong>
                  {educationNumbers}
                </p>
              )}
              {studyAbroadNumbers && (
                <p className="text-sm sm:text-base text-bodyText mb-2">
                  <strong>Study Abroad: </strong>
                  {studyAbroadNumbers}
                </p>
              )}
              {phone && (
                <p className="text-sm sm:text-base text-bodyText mb-2">
                  <strong>Contact: </strong>
                  {phone}
                </p>
              )}
            </>)
        } */}

        {/* {email && (
          <p className="text-sm sm:text-base text-bodyText">
            <strong>Email: </strong>
            <a href={`mailto:${email}`} className="text-accent hover:underline">
              {email}
            </a>
          </p>
        )} */}
      </div>

      <div
        className="absolute bottom-0 right-0 z-20"
        onClick={handleButtonClick}
      >
        <span
          className="flex items-center justify-center bg-gray-100 group-hover:bg-transparent px-3 lg:px-8 py-1.5 lg:py-2 text-sm sm:text-base text-bodyText cursor-pointer transition-all duration-300 shadow-sm group-hover:shadow-none"
          style={{ borderTopLeftRadius: "40px", borderBottomRightRadius: "40px" }}
        >
          View Map
        </span>
      </div>
    </div>
  );
};

export default Contact;
