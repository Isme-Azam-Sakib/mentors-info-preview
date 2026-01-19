"use client";
import React from "react";
import Link from "next/link";

const Gbreak2 = ({ onlineLearningData }) => {
  const images = [
    "/images/GBreak_2_Images/1.png",
    "/images/GBreak_2_Images/2.png",
    "/images/GBreak_2_Images/3.png",
    "/images/GBreak_2_Images/4.png",
    "/images/GBreak_2_Images/5.png",
    "/images/GBreak_2_Images/6.png",
    "/images/GBreak_2_Images/7.png",
    "/images/GBreak_2_Images/8.png",
    "/images/GBreak_2_Images/9.png",
    "/images/GBreak_2_Images/10.png",
    "/images/GBreak_2_Images/11.png",
    "/images/GBreak_2_Images/12.png",
  ];

  return (
    <div className="bg-[rgba(21,34,55,1)] text-center">
      <div className="ic_container">
        <div className="relative z-[2] pt-10 pb-10 sm:pt-[10px] sm:pb-[10px]">
          <div className="w-full h-full absolute top-0 left-0 mb-5 z-[999]" style={{background: 'linear-gradient(to right, rgba(21, 34, 55, 1) 30%, rgba(21, 34, 55, 0.7) 80%)'}}>
            <div className="absolute top-[13%] flex flex-col items-start justify-center text-left text-[26px] text-white md:text-[22px] sm:text-[20px] sm:text-center sm:justify-center sm:items-center sm:text-[18px]">
              <h2>
                {onlineLearningData?.title_one} <br></br>
                {onlineLearningData?.title_two}
                <br></br>
                <span className="text-[#b51d21]">
                  {onlineLearningData?.title_three}
                </span>
              </h2>
              <p className="text-[18px] md:text-[16px] sm:text-[14px] sm:ml-[10px]">{onlineLearningData?.description}</p>
              <Link
                href={onlineLearningData?.button_link || "#"}
                target="_blank"
              >
                <button className="px-4 py-2.5 text-base bg-[#b51d21] text-white border-none rounded mt-2 hover:bg-white hover:text-black transition-colors sm:px-3 sm:py-2 sm:text-[15px]">
                  {onlineLearningData?.button_txt}
                </button>
              </Link>
            </div>
          </div>
          <div className="overflow-hidden whitespace-nowrap my-1">
            <div className="flex animate-scroll-left">
              {images.concat(images).map((src, index) => (
                <div key={index} className="flex-[0_0_auto] m-1">
                  <img
                    src={src}
                    alt={`img-${index}`}
                    className="w-[170px] h-[100px] rounded-[10px]"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden whitespace-nowrap my-1">
            <div className="flex animate-scroll-right">
              {images.concat(images).map((src, index) => (
                <div key={index} className="flex-[0_0_auto] m-1">
                  <img
                    src={src}
                    alt={`img-${index}`}
                    className="w-[170px] h-[100px] rounded-[10px]"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden whitespace-nowrap my-1">
            <div className="flex animate-scroll-left">
              {images.concat(images).map((src, index) => (
                <div key={index} className="flex-[0_0_auto] m-1">
                  <img
                    src={src}
                    alt={`img-${index}`}
                    className="w-[170px] h-[100px] rounded-[10px]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gbreak2;
