"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const LearningCTA = ({ onlineLearningData }) => {
  return (
    <div className="ic_container">
      <div className="section_gap">
        <div className="py-8 sm:py-12 md:py-16 lg:py-8 rounded-[20px] sm:rounded-[30px] md:rounded-[40px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12 items-center px-4 sm:px-6 md:px-8 lg:px-12">
            <div className="flex items-center justify-center lg:justify-start overflow-visible">
              <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl h-[320px] sm:h-[380px] md:h-[440px] lg:h-[500px] xl:h-[560px] flex items-center justify-center ">
                <div 
                  className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full"
                  style={{
                    backgroundColor: 'rgba(255, 154, 91, 0.41)',
                    filter: 'blur(50px)',
                    zIndex: 0,
                  }}
                />
                <div 
                  className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full"
                  style={{
                    backgroundColor: 'rgba(180, 230, 255, 0.35)',
                    filter: 'blur(50px)',
                    zIndex: 0,
                  }}
                />
               
                <div className="relative z-10 w-full h-full">
                  <Image
                    src="/images/GBreak_2_Images/learning-hero.png"
                    alt="Online Learning"
                    fill
                    className="object-contain"
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-start lg:ml-10 text-left space-y-4 sm:space-y-5 md:space-y-6">
              {onlineLearningData?.title_one && (
                <p className="text-base sm:text-lg md:text-xl text-headingcolor font-medium">
                  {onlineLearningData.title_one}
                </p>
              )}
              
              {onlineLearningData?.title_two && (
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-accent leading-tight">
                  {onlineLearningData.title_two}
                </h2>
              )}

              {onlineLearningData?.description && (
                <p className="text-base sm:text-lg md:text-xl text-bodyText leading-relaxed max-w-2xl">
                  {onlineLearningData.description}
                </p>
              )}

              {onlineLearningData?.button_txt && (
                <Link
                  href={onlineLearningData?.button_link || "#"}
                  target={onlineLearningData?.button_link?.startsWith("http") ? "_blank" : "_self"}
                >
                  <button className="group bg-transparent border border-headingcolor text-headingcolor font-medium text-sm sm:text-base px-5 sm:px-6 md:px-8 py-2 sm:py-2 md:py-3 rounded-[50px] hover:bg-black hover:border-black hover:text-white hover:pr-10 sm:hover:pr-12 md:hover:pr-14 transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2"
                 
                  >
                    <span>{onlineLearningData.button_txt}</span>
                    <i className="fi fi-rr-arrow-small-right text-xl sm:text-2xl md:text-3xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[30px] sm:group-hover:max-w-[36px] md:group-hover:max-w-[42px] transform translate-x-[10px] group-hover:translate-x-5 transition-all duration-300 overflow-hidden"></i>
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningCTA;
