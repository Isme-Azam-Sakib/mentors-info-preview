"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const StudyAbroadCTA = ({
  heading = "Planning on higher education in abroad?",
  subtitle = "Explore Mentors' Study Abroad and get free expert consultation for your dream destination.",
  buttonText = "Learn More",
  buttonUrl = "https://studyabroadmentors.com/",
  backgroundPattern = "/images/study-abroad-cta/msa-cta-bg.png",
  ctaImage = "/images/study-abroad-cta/msa-hero.png",
}) => {
  return (
    <div className="ic_container overflow-visible">
      <div className="overflow-visible my-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
          <div className="relative rounded-[30px] sm:rounded-3xl lg:rounded-[50px] overflow-visible bg-[#FEFEFE] shadow-lg">
            <div className="absolute inset-0 rounded-[30px] sm:rounded-3xl lg:rounded-[50px] overflow-hidden pointer-events-none z-0">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `url(${backgroundPattern})`,
                  backgroundRepeat: "repeat",
                  backgroundSize: "60px 60px",
                  backgroundPosition: "0 0",
                  opacity: 0.25,
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(circle, rgba(139, 69, 19, 0.12) 1.5px, transparent 1.5px)`,
                  backgroundRepeat: "repeat",
                  backgroundSize: "20px 20px",
                  backgroundPosition: "0 0",
                }}
              />
            </div>

            <div className="relative grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-8 items-center p-6 sm:p-8 md:p-10 lg:p-12 min-h-[400px] lg:min-h-[450px] overflow-visible">
              <div className="order-1 lg:order-1 z-10 ">
                <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-headingcolor mb-4 sm:mb-5 md:mb-6 leading-tight">
                  {heading.includes("abroad?") ? (
                    <>
                      {heading.split("abroad?")[0]}
                      <span className="text-accent">abroad?</span>
                    </>
                  ) : (
                    heading
                  )}
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-bodyText mb-6 sm:mb-8 leading-relaxed max-w-lg">
                  {subtitle}
                </p>
                <Link href={buttonUrl} target="_blank">
                  <button className="group bg-transparent border border-headingcolor text-headingcolor font-medium text-sm sm:text-base px-5 sm:px-6 md:px-8 py-2 sm:py-2 md:py-3 rounded-[50px] hover:bg-black hover:border-black hover:text-white hover:pr-10 sm:hover:pr-12 md:hover:pr-14 transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2">
                    <span>{buttonText}</span>
                    <i className="fi fi-rr-arrow-small-right text-xl sm:text-2xl md:text-3xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[30px] sm:group-hover:max-w-[36px] md:group-hover:max-w-[42px] transform translate-x-[10px] group-hover:translate-x-5 transition-all duration-300 overflow-hidden"></i>
                  </button>
                </Link>
              </div>

              <div className="order-2 lg:order-2 relative flex items-end justify-center lg:justify-end lg:absolute lg:right-0 lg:-top-8 lg:bottom-0 lg:w-[50%] xl:w-[48%] overflow-visible z-20 h-[280px] sm:h-[320px] md:h-[360px] lg:h-full">
                <div className="relative w-full max-w-md lg:max-w-none h-full lg:flex lg:items-end overflow-visible">
                  <div
                    className="absolute inset-0 opacity-60"
                    style={{
                      background: "radial-gradient(circle at center, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 40%, transparent 70%)",
                      transform: "scale(1.5) translate(-15%, -15%)",
                    }}
                  />
                  <div className="relative w-full h-full overflow-visible lg:right-8 lg:bottom-8">
                    <Image
                      src={ctaImage}
                      alt="Graduate holding diploma"
                      fill
                      className="object-contain object-bottom lg:object-right-bottom"
                      priority
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 48vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyAbroadCTA;