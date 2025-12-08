"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { partnerData } from "@/components/Data/partner/partner";

export default function PartnerNew() {
  const visibleSlides = 3; // number of slides visible at a time
  const transitionMs = 300;

  // Helper: split array into chunks
  const chunkArray = (arr, size) =>
    Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
      arr.slice(i * size, i * size + size)
    );

  const baseGroups = chunkArray(partnerData, visibleSlides);
  const needsLoop = baseGroups.length > 1;

  // Add clones for infinite looping
  const slideGroups = needsLoop
    ? [baseGroups[baseGroups.length - 1], ...baseGroups, baseGroups[0]]
    : baseGroups;

  const startIndex = needsLoop ? 1 : 0;
  const [currentGroup, setCurrentGroup] = useState(startIndex);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const totalGroups = slideGroups.length;
  const groupWidthPercent = 100 / totalGroups;
  const itemWidthPercent = 100 / visibleSlides;

  const nextGroup = useCallback(() => {
    setIsTransitioning(true);
    setCurrentGroup((c) => c + 1);
  }, []);
  const prevGroup = useCallback(() => {
    setIsTransitioning(true);
    setCurrentGroup((c) => c - 1);
  }, []);

  // Auto-scroll every 3s
  const intervalRef = useRef(null);
  const restartAuto = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(nextGroup, 4000);
  }, [nextGroup]);

  useEffect(() => {
    restartAuto();
    return () => clearInterval(intervalRef.current);
  }, [restartAuto]);

  // Handle clone jumps
  useEffect(() => {
    if (!needsLoop) return;

    if (currentGroup === 0) {
      const t = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentGroup(totalGroups - 2);
        setTimeout(() => setIsTransitioning(true), 20);
      }, transitionMs);
      return () => clearTimeout(t);
    }

    if (currentGroup === totalGroups - 1) {
      const t = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentGroup(1);
        setTimeout(() => setIsTransitioning(true), 20);
      }, transitionMs);
      return () => clearTimeout(t);
    }
  }, [currentGroup, needsLoop, totalGroups]);

  const handlePrev = () => {
    prevGroup();
    restartAuto();
  };
  const handleNext = () => {
    nextGroup();
    restartAuto();
  };

  return (
    <div className="ic_container">
      <div className="block lg:flex my-10">
        <div className="relative mx-auto w-full lg:w-[10%] py-1 px-2 lg:px-0">
          <p className="font-bold text-3xl">Our Partners</p>
          <Link
            href="/partner"
            className="flex items-center gap-3 cursor-pointer"
          >
            <p className="font-normal text-lg hover:font-semibold">View All</p>
            <IoIosArrowRoundForward className="text-3xl text-[#E60000] hover:text-4xl" />
          </Link>
        </div>
        <div className="relative mx-auto w-[80%]">
          {/* Left arrow */}
          <button
            onClick={handlePrev}
            className="absolute -left-3 top-16 z-10 flex h-6 w-6  items-center justify-center md:h-8 md:w-8 bg-white rounded-full shadow-md shadow-slate-400 p-2"
          >
            <svg
              viewBox="0 0 1024 1024"
              className="h-4 w-4 fill-zinc-700 md:h-6 md:w-6"
            >
              <path d="M685.248 104.704a64 64 0 010 90.496L368.448 512l316.8 316.8a64 64 0 01-90.496 90.496L232.704 557.248a64 64 0 010-90.496l362.048-362.048a64 64 0 0190.496 0z" />
            </svg>
          </button>

          {/* Right arrow */}
          <button
            onClick={handleNext}
            className="absolute -right-3 top-16 z-10 flex h-6 w-6 items-center justify-center md:h-8 md:w-8 bg-white rounded-full shadow-md shadow-slate-400 p-2"
          >
            <svg
              viewBox="0 0 1024 1024"
              className="h-4 w-4 fill-zinc-700 md:h-6 md:w-6"
              transform="rotate(180)"
            >
              <path d="M685.248 104.704a64 64 0 010 90.496L368.448 512l316.8 316.8a64 64 0 01-90.496 90.496L232.704 557.248a64 64 0 010-90.496l362.048-362.048a64 64 0 0190.496 0z" />
            </svg>
          </button>

          {/* Slider */}
          <div className="overflow-hidden">
            <div
              className="flex"
              style={{
                width: `${totalGroups * 100}%`,
                transform: `translateX(-${
                  currentGroup * (100 / totalGroups)
                }%)`,
                transition: isTransitioning
                  ? "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)"
                  : "none",
              }}
            >
              {slideGroups.map((group, gi) => (
                <div
                  key={gi}
                  className="flex flex-shrink-0 gap-8"
                  style={{ minWidth: `${100 / totalGroups}%` }}
                >
                  {group?.map((item) => (
                    <div
                      key={item?.id}
                      className="p-2"
                      style={{ width: `${itemWidthPercent}%` }}
                    >
                      <div
                        // href={item?.link || "#"}
                        className="flex justify-center items-center bg-white rounded-xl border-2 border-[#F2F2F2]"
                      >
                        <Image
                          src={item?.image || "/images/default.png"}
                          width={250}
                          height={125}
                          alt={item?.title || `Slide ${item?.id}`}
                          className="w-[250px] object-contain px-4 py-3"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
