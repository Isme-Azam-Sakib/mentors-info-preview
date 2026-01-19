"use client";

import React from "react";
import MessageBox from "@/components/MessageBox/MessageBox";
import Contact from "@/components/Contact/Contact";
import BreadcrumbBanner from "../Breadcrumb/BreadcrumbBanner";

const ContactPageClient = ({
  dhakaBranches,
  otherBranches,
  overseasBranches,
}) => {
  return (
    <div>
      <BreadcrumbBanner title="Contact Us" />

      <div className="ic_container">
        <div className="flex flex-row items-center justify-between my-16 md:flex-col-reverse md:items-center">
          <div>
            <h3 className="fs_40">
              Or visit
              <br /> one of our branches
            </h3>
            <p className="fs_18">
              Planning on getting admitted to mentors? <br />
              Visit any of our offices to get yourself admitted.
            </p>
          </div>
          <div>
            <MessageBox />
          </div>
        </div>

        <div>
          {/* <h1 className="fs_40 cl_white">Our Other Branches</h1> */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-10">
            {dhakaBranches?.map((center) => (
              <Contact
                key={center?.id}
                title={center?.name}
                address={center?.address}
                // studyAbroadNumbers={center?.study_abroad}
                educationNumbers={center?.hotline}
                email={center?.email}
                url={center?.map_url}
              />
            ))}
          </div>
        </div>
      </div>
      
      <div className="bg-[#F8F8F8]">
        <div className="ic_container_grey">
          <h1 className="fs_40 ">Our Other Branches</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-10">
            {otherBranches?.map((center) => (
              <Contact
                key={center?.id}
                is_main={0}
                title={center?.name}
                address={center?.address}
                educationNumbers={center?.hotline}
                email={center?.email}
                url={center?.map_url}
              />
            ))}
          </div>
          <h1 className="fs_40">Overseas Office</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-10">
            {overseasBranches?.map((center) => (
              <Contact
                key={center?.id}
                is_main={0}
                title={center?.name}
                address={center?.address}
                phone={center?.hotline}
                url={center?.map_url}
                email={center?.email}
              />
            ))}
          </div>
          <h1 className="fs_40 txt_center">Find us here...</h1>
        </div>

        <div className="w-full h-auto bg-[url('/images/map.png')] bg-cover bg-no-repeat">
          <img src="/images/slip2.png" className="w-full h-auto" alt="Map" />
        </div>
      </div>
    </div>
  );
};

export default ContactPageClient;
