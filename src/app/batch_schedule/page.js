"use client";

import React, { Suspense, useState, useEffect, useRef } from "react";
import Batch_Schedule from "../../components/Batch_Schedule";
import BreadcrumbBanner from "@/components/Breadcrumb/BreadcrumbBanner";
import TitleHeader from "@/components/TitleHeader";
import { getRecentlySearched } from "@/app/utils/recentlySearched";
import ImageSlider from "@/components/ImageSlider";
import LeadCollectCTA from "@/components/LeadCollectCTA";
import LazyLoadWrapper from "@/components/LazyLoadWrapper";

function BatchSchedulePage() {
  const [recentlySearched, setRecentlySearched] = useState([]);
  const batchScheduleRef = useRef(null);

  const slides = [
    {
      image: "/images/slides/slide-ielts.jpg",
      alt: "Batch Schedule",
      link: "https://mentorslearning.com/courselive/online-ielts-regular"
    },
    {
      image: "/images/slides/slide-spoken-english.jpg",
      alt: "Batch Schedule",
      link: "https://mentorslearning.com/courselive/online-spoken-english-and-phonetics"
    },
    {
      image: "/images/slides/slide-pte.jpg",
      alt: "Batch Schedule",
      link: "https://mentorslearning.com/bundle/pte-basic-package"
    }
  ];

  useEffect(() => {
    setRecentlySearched(getRecentlySearched());
  }, []);

  const handleSearchAgain = (location, course) => {
    if (batchScheduleRef.current) {
      batchScheduleRef.current.triggerSearch(location, course);
    }
  };

  const handleSearchTriggered = () => {
    setRecentlySearched(getRecentlySearched());
  };
  return (
    <>

      <style dangerouslySetInnerHTML={{
        __html: `
          .custom-scrollbar {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
            transition: opacity 0.5s ease-in-out;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(203, 213, 225, 0);
            border-radius: 4px;
            transition: background 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .custom-scrollbar:hover::-webkit-scrollbar-thumb {
            background: rgba(203, 213, 225, 0.6);
          }
          .custom-scrollbar:hover::-webkit-scrollbar-thumb:hover {
            background: rgba(148, 163, 184, 0.8);
          }
          .custom-scrollbar:hover {
            scrollbar-width: thin;
            scrollbar-color: rgba(203, 213, 225, 0.6) transparent;
          }
        `
      }} />
      <TitleHeader
        title="Batch Schedule"
        image="/images/batch_schedule.png"
      />
      <div className="ic_container py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 lg:gap-8 lg:h-[calc(100vh-200px)]">
          {/* Left Column */}
          <div className="lg:overflow-y-auto lg:pr-2 lg:custom-scrollbar">
            <Suspense fallback={<div>Loading Batch Schedule...</div>}>
              <ImageSlider
                slides={slides}
                autoPlay={true}
                autoPlayInterval={10000}
                className="sm:my-10"
              />

              <Batch_Schedule ref={batchScheduleRef} onSearchTriggered={handleSearchTriggered} />

              {/* <LazyLoadWrapper
                threshold={0.8}
                duration={200}
                once={false}
                fadeIn={true}
                slideUp={true}
              >
                <LeadCollectCTA
                  heading="Get Free Materials"
                  subtitle="Download free materials"
                  buttonText="Download Now"
                  downloadUrl="https://mentorslearning.com"
                  className="my-10"
                />
              </LazyLoadWrapper> */}
            </Suspense>
          </div>

          {/* Right Column */}
          <div className="space-y-8 lg:overflow-y-auto lg:pr-2 lg:custom-scrollbar">
            {/* Hot Searches Section */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-headingcolor mb-4 flex items-center gap-2">
                <i className="fi fi-sr-flame text-accent"></i>
                <span>Hot Searches:</span>
              </h2>
              <div className="space-y-3">
                {/* Placeholder Hot Search Cards */}
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="rounded-[30px] p-4 border border-border hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center">
                      {/* Left Section - Course & Location */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <i className="fi fi-sr-graduation-cap text-accent"></i>
                          <span className="text-base font-semibold text-headingcolor">
                            Spoken English & Phonetics
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <i className="fi fi-sr-marker text-accent"></i>
                          <span className="text-sm text-bodyText">Uttara - 1</span>
                        </div>
                      </div>

                      {/* Vertical Divider */}
                      <div className="w-px h-12 bg-gray-200 mx-4"></div>

                      {/* Middle Section - Available Batches */}
                      <div className="flex flex-col items-center justify-center ">
                        <p className="text-xl md:text-2xl font-bold text-accent">03</p>
                        <p className="text-xs text-headingcolor mt-1">Available <br /> batches</p>
                      </div>

                      {/* Vertical Divider */}
                      <div className="w-px h-12 bg-gray-200 mx-4"></div>

                      {/* Right Section - Seats Left */}
                      <div className="flex flex-col items-center justify-center ">
                        <p className="text-xl md:text-2xl font-bold text-accent">24</p>
                        <p className="text-xs text-headingcolor mt-1">Seats Left</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recently Searched Section */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-headingcolor mb-4 flex items-center gap-2">
                <i className="fi fi-sr-clock text-headingcolor"></i>
                <span>Recently Searched:</span>
              </h2>
              <div className="space-y-3">
                {recentlySearched.length === 0 ? (
                  <p className="text-bodyText2 text-sm text-center py-4">No recent searches</p>
                ) : (
                  recentlySearched.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[30px] p-4 border border-border hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-center">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <i className="fi fi-sr-graduation-cap text-accent"></i>
                            <span className="text-xs text-bodyText2">Course</span>
                          </div>
                          <p className="text-base font-semibold text-headingcolor">
                            {item.course}
                          </p>
                        </div>

                        <div className="w-px h-12 bg-gray-200 mx-4"></div>

                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <i className="fi fi-sr-marker text-accent"></i>
                            <span className="text-xs text-bodyText2">Branch</span>
                          </div>
                          <p className="text-base font-semibold text-headingcolor">
                            {item.location}
                          </p>
                        </div>

                        <div className="w-px h-12 bg-gray-200 mx-4"></div>

                        <div className="flex items-center justify-center">
                          <button
                            onClick={() => handleSearchAgain(item.location, item.course)}
                            className="cursor-pointer"
                            aria-label="Search again"
                          >
                            <i className="fi fi-br-refresh text-headingcolor hover:text-accent text-lg transition-all hover:rotate-180 duration-300"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BatchSchedulePage;
