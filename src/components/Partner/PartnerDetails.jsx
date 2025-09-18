"use client";
import React from "react";
import { partnerData } from "@/components/Data/partner/partner";
import Image from "next/image";
import { MdSupportAgent } from "react-icons/md";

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
              <p className="text-[#575757] text-base lg:text-xl">
                {item?.description || ""}
              </p>
              <button
                onClick={() => handleCall(item?.hotline || "09610883388")}
                className="flex px-4 py-2 items-center justify-center gap-2 rounded-full bg-transparent hover:bg-[#E60000] text-black hover:text-white border border-[#E60000] my-3 font-normal start outline-[#E60000] outline-1 text-base lg:text-xl"
              >
                Call Hotline
                <MdSupportAgent className="text-3xl text-[#E60000] hover:text-white" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PartnerDetails;
