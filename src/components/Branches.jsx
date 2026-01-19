"use client";
import React, { forwardRef } from "react";
import Contact from "@/components/Contact/Contact";

const Branches = forwardRef(
  ({ dhakaBranches, otherBranches, overseasBranches, id, className }, _ref) => {
    const filterActiveBranches = (branches) => {
      return branches?.filter((branch) => branch?.is_active !== false) || [];
    };

    const activeDhakaBranches = filterActiveBranches(dhakaBranches);
    const activeOtherBranches = filterActiveBranches(otherBranches);
    const activeOverseasBranches = filterActiveBranches(overseasBranches);

    return (
      <div className={`${className || ""}`} id={id}>
        <div className="ic_container">
          <div className="py-8 sm:py-12 md:py-16">
            {activeDhakaBranches && activeDhakaBranches.length > 0 && (
              <div className="mb-12 sm:mb-16">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-headingcolor text-center mb-8 sm:mb-10 md:mb-12">
                  Dhaka Branches
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {activeDhakaBranches.map((center) => (
                    <Contact
                      key={center?.id}
                      is_main={1}
                      title={center?.name}
                      address={center?.address}
                      educationNumbers={center?.hotline}
                      email={center?.email}
                      url={center?.map_url}
                      locationInsideDhaka={true}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeOtherBranches && activeOtherBranches.length > 0 && (
              <div className="mb-12 sm:mb-16">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-headingcolor text-center mb-8 sm:mb-10 md:mb-12">
                  Other Branches
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {activeOtherBranches.map((center) => (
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
              </div>
            )}

            {activeOverseasBranches && activeOverseasBranches.length > 0 && (
              <div className="mb-12 sm:mb-16">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-headingcolor text-center mb-8 sm:mb-10 md:mb-12">
                  Overseas Branch
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {activeOverseasBranches.map((center) => (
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
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);
Branches.displayName = "Branches";

export default Branches;
