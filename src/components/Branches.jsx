"use client";
import React, { forwardRef, useState } from "react";
import Contact from "@/components/Contact/Contact";

const Branches = forwardRef(
  ({ dhakaBranches, otherBranches, overseasBranches, id, className, enableViewAllButton = false }, _ref) => {
    const [showAllOffices, setShowAllOffices] = useState(!enableViewAllButton);

    const filterActiveBranches = (branches) => {
      return branches?.filter((branch) => branch?.is_active !== false) || [];
    };

    const activeDhakaBranches = filterActiveBranches(dhakaBranches);
    const activeOtherBranches = filterActiveBranches(otherBranches);
    const activeOverseasBranches = filterActiveBranches(overseasBranches);

    const hasOtherBranches = activeOtherBranches && activeOtherBranches.length > 0;
    const hasOverseasBranches = activeOverseasBranches && activeOverseasBranches.length > 0;
    const showViewAllButton = enableViewAllButton && (hasOtherBranches || hasOverseasBranches) && !showAllOffices;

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
                      branchId={center?.id}
                      is_main={1}
                      title={center?.name}
                      address={center?.address}
                      educationNumbers={center?.hotline}
                      email={center?.email}
                      url={center?.map_url}
                      locationInsideDhaka={true}
                    />
                  ))}
                  {showViewAllButton && (
                    <button
                      onClick={() => setShowAllOffices(true)}
                      className="group relative bg-white rounded-[30px] lg:rounded-[40px] p-5 sm:p-6 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col items-center justify-center min-h-[200px] border-gray-300" 
                    >
                      <div className="absolute inset-0 bg-gray-100 scale-0 group-hover:scale-100 origin-bottom-right transition-transform duration-300 rounded-[30px] lg:rounded-[40px] z-0"></div>
                      <div className="relative z-10 text-center">
                        <i className="fi fi-rr-arrow-down text-4xl sm:text-5xl text-accent mb-3 sm:mb-4"></i>
                        <h2 className="text-xl sm:text-2xl md:text-2xl font-bold text-headingcolor">
                          View All Offices
                        </h2>
                      </div>
                    </button>
                  )}
                </div>
              </div>
            )}

            {(showAllOffices || !enableViewAllButton) && activeOtherBranches && activeOtherBranches.length > 0 && (
              <div className="mb-12 sm:mb-16">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-headingcolor text-center mb-8 sm:mb-10 md:mb-12">
                  Other Branches
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {activeOtherBranches.map((center) => (
                    <Contact
                      key={center?.id}
                      branchId={center?.id}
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

            {(showAllOffices || !enableViewAllButton) && activeOverseasBranches && activeOverseasBranches.length > 0 && (
              <div className="mb-12 sm:mb-16">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-headingcolor text-center mb-8 sm:mb-10 md:mb-12">
                  Overseas Branch
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {activeOverseasBranches.map((center) => (
                    <Contact
                      key={center?.id}
                      branchId={center?.id}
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
