import React from "react";
import Link from "next/link";

function GBreak1({ educationPlatformData }) {
  return (
    <div className="ic_container">
      <div className="section_gap">
        <main className="flex flex-row justify-between items-center gap-[15%] cursor-pointer w-full xl:gap-[10%] lg:flex-col lg:items-center lg:text-center lg:gap-7 md:gap-7">
          <div className="header">
            <h1 className="text-[40px] xl:text-[38px] lg:text-[30px]">
              {educationPlatformData?.header}
            </h1>
            <p
              className="leading-[25px] text-[18px] xl:leading-[22px] xl:text-[16px] lg:leading-[20px] lg:text-[14px]"
              dangerouslySetInnerHTML={{
                __html: educationPlatformData?.description,
              }}
            ></p>
          </div>
          <div className="grid grid-cols-2 gap-3 xl:gap-[2%] lg:grid-cols-3 lg:gap-2 md:grid-cols-2 sm:grid-cols-1">
            {educationPlatformData?.items?.map((item, index) => (
              <Link
                className="bg-[#fff3f3] border-2 border-[#ffdada] rounded-[10px] p-[0.7rem] text-center no-underline transition-all duration-150 w-[240px] h-[70px] flex flex-col items-center shadow-[0_4px_6px_rgba(0,0,0,0.1)] text-black hover:bg-[rgb(255,223,223)] hover:text-[#b51d21] xl:w-[220px] xl:h-[60px] xl:p-1 lg:w-[240px] lg:h-[80px] lg:p-[1.2rem] md:w-[210px] md:h-[70px] sm:w-[300px] sm:h-[90px] group"
                href={item?.link_url}
                key={index}
                target={item?.link_type === "external" ? "_blank" : "_self"}
              >
                <img
                  src={item?.image}
                  className="w-[30px] h-auto transition-[filter] duration-300 xl:w-[25px] lg:w-[30px] md:w-[25px] sm:w-[30px] group-hover:[filter:invert(30%)_sepia(50%)_saturate(500%)_hue-rotate(360deg)_brightness(90%)_contrast(100%)]"
                  alt={item?.text}
                />
                <h3 className="xl:text-[16px] lg:text-[18px]">{item?.text}</h3>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default GBreak1;
