"use client";
import React from "react";
import { partnerData } from "@/components/Data/partner/partner";
import Image from "next/image";

const PartnerDetails = () => {
  const handleCall = (phone) => {
    window.location.href = `tel:${phone ? phone : "09610883388"}`;
  };
  return (
    <div>
      {partnerData?.map((item, index) => (
        <div key={index} className="px-5 md:px-10 lg:px-20">
          <div
            key={index}
            className={
              "flex items-center gap-4 my-2 " +
              (index != partnerData?.length - 1 &&
                " border-b border-b-[#DCDCDC]")
            }
          >
            <div className="w-[30%] md:w-[20%]">
              <Image
                src={item?.image || "/images/default.png"}
                width={261}
                height={250}
                alt={item?.title || `Slide ${item?.id}`}
                className="h-64 w-64 object-contain"
              />
            </div>
            <div className="w-[70%] md:w-[80%]">
              <p className="text-[#575757] text-base lg:text-xl pb-4">
                {item?.description || ""}
              </p>
              
              <button
                onClick={() => handleCall(item?.hotline || "09610883388")}
                className="group bg-transparent border border-headingcolor text-headingcolor font-medium text-sm sm:text-sm md:text-md px-2 sm:px-2 md:px-6 py-1 rounded-[50px] hover:bg-accent hover:border-accent hover:text-white hover:pr-10 sm:hover:pr-12 md:hover:pr-14 transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2"
              >
                <span>Call Hotline</span>
                <i className="fi fi-ss-customer-service text-xl sm:text-xl md:text-2xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[30px] sm:group-hover:max-w-[36px] md:group-hover:max-w-[22px] transform translate-x-[10px] group-hover:translate-x-5 transition-all duration-300 overflow-visible"></i>
              </button>

            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PartnerDetails;
