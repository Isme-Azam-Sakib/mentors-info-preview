import React from "react";
import Image from "next/image";
import { FaMapLocationDot, FaLocationDot, FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const BranchDetails = ({ branchData }) => {
  return (
    <>
      <div>
        <div className="flex flex-wrap my-10 mx-5">
          <div className="w-full xl:w-3/5 lg:w-3/5 md:w-full">
            <div className="w-full my-2">
              <div className="max-w-xl bg-[#b51d21] rounded-2xl shadow-2xl">
                <Image
                  width={1000}
                  height={700}
                  src={branchData?.imageLink || "/images/Test_Center/2.JPG"}
                  alt="branch_image"
                  className="rounded-t-lg w-full"
                />
                <div className="p-5">
                  <h5 className="mb-2 text-xl text-gray-50">
                    {branchData?.name || "Mentors' Branch"}
                  </h5>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full xl:w-2/5 lg:w-2/5 md:w-full">
            <div className="w-full my-2">
              <div className="max-w-sm bg-white border-4 border-[#b51d21] border-dashed rounded-lg drop-shadow-xl">
                <div className="p-4">
                  <span className="flex items-center justify-center mt-2">
                    <FaMapLocationDot className="text-7xl text-[#b51d21] animate-bounce" />
                  </span>
                  <h5 className="mt-2 text-lg font-bold text-gray-900 text-center">
                    {branchData?.name || ""}
                  </h5>
                </div>
                <div className="my-1 p-3">
                  <div className="flex justify-start items-start gap-2 mt-5 mb-2">
                    <div>
                      <FaLocationDot className="text-4xl text-white bg-[#b51d21] p-2 rounded-full my-1" />
                    </div>
                    <div>
                      <span className="text-gray-800 text-justify text-sm">
                        {branchData?.address ||
                          "166/1 Mirpur Road (Beside Dolphin Goli), Kalabagan, Dhaka-1205."}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 my-2">
                    <div>
                      <FaPhone className="text-4xl text-white bg-[#b51d21] p-2 rounded-full my-1" />
                    </div>
                    <div className="">
                      <span className="text-gray-800 text-justify text-sm">
                        {branchData?.phone || "48116710"}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-2 mb-5">
                    <div>
                      <MdEmail className="text-4xl text-white bg-[#b51d21] p-2 rounded-full" />
                    </div>
                    <div className="">
                      <span className="text-gray-800 text-justify text-sm">
                        {branchData?.email || "info@mentors.com.bd"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="my-5">
          <p className="text-center text-xl text-[#b51d21] font-bold">
            For admission purpose visit to the nearest branch
          </p>
        </div>
      </div>
    </>
  );
};
export default BranchDetails;
