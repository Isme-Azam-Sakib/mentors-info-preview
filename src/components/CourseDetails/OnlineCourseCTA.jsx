"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function OnlineCourseCTA({ joinUsData }) {
  if (!joinUsData || !joinUsData.is_active || !joinUsData.data) {
    return null;
  }

  const { title, subtitle, link, banner_image } = joinUsData.data;

  if (!title || !link) {
    return null;
  }

  return (
    <div className="w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
        <div className="relative bg-gray-900 rounded-[30px] sm:rounded-[35px] md:rounded-[40px] lg:rounded-[50px] overflow-hidden border border-gray-700/50">
          <div className="relative grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-8 items-center p-6 sm:p-8 md:p-10 lg:p-12 min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[450px]">
            <div className="order-1 lg:order-1 z-10 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-4 sm:mb-5 md:mb-6 leading-tight">
                {title}
              </h2>
              {subtitle && (
                <p className="text-sm sm:text-md md:text-md lg:text-md text-gray-300 mb-6 sm:mb-8 leading-relaxed max-w-lg">
                  {subtitle}
                </p>
              )}
              <Link href={link} target="_blank" rel="noopener noreferrer">
                <button className="group bg-transparent border-2 border-white text-white font-medium text-sm sm:text-base md:text-lg px-5 sm:px-6 md:px-8 py-2 sm:py-2 md:py-3 rounded-[50px] hover:bg-white hover:border-white hover:text-gray-900 hover:pr-10 sm:hover:pr-12 md:hover:pr-14 transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2 w-fit">
                  <span>Enroll Now</span>
                  <i className="fi fi-br-up-right-from-square text-lg sm:text-xl md:text-2xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[30px] sm:group-hover:max-w-[36px] md:group-hover:max-w-[42px] transform translate-x-[10px] group-hover:translate-x-5 transition-all duration-300 overflow-hidden"></i>
                </button>
              </Link>
            </div>

            {banner_image && (
              <>
                <div className="order-2 lg:hidden relative w-full overflow-visible">
                  <div className="relative w-full">
                    <Image
                      src={banner_image}
                      alt={title || "Course CTA"}
                      width={1200}
                      height={800}
                      className="w-full h-auto object-bottom"
                      sizes="100vw"
                    />
                  </div>
                </div>
                <div className="hidden lg:block order-2 lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:w-[45%] xl:w-[48%] overflow-visible z-0 lg:h-full">
                  <div className="relative w-full h-full lg:flex lg:items-end overflow-visible">
                    <div className="relative w-full h-full overflow-visible ">
                      <Image
                        src={banner_image}
                        alt={title || "Course CTA"}
                        fill
                        className="object-contain object-right-bottom"
                        sizes="48vw"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
