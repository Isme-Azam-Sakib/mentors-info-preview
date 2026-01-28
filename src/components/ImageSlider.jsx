"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const ImageSlider = ({
  slides = [],
  autoPlay = true,
  autoPlayInterval = 5000,
  className = ""
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Swipe handling refs
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const isSwipingRef = useRef(false);
  const minSwipeDistance = 50;

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, slides.length]);

  const goToSlide = (index) => {
    if (index === currentSlide || isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const goToPrevious = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const goToNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const onTouchStart = (e) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe || isRightSwipe) {
      isSwipingRef.current = true;
      setTimeout(() => { isSwipingRef.current = false; }, 100);

      if (isLeftSwipe) goToNext();
      if (isRightSwipe) goToPrevious();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const onMouseDown = (e) => {
    // Only handle left click
    if (e.button !== 0) return;
    touchEndX.current = null;
    touchStartX.current = e.clientX;
  };

  const onMouseMove = (e) => {
    if (touchStartX.current === null) return;
    touchEndX.current = e.clientX;
  };

  const onMouseUp = () => {
    if (!touchStartX.current || !touchEndX.current) {
      touchStartX.current = null;
      touchEndX.current = null;
      return;
    }
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe || isRightSwipe) {
      isSwipingRef.current = true;
      setTimeout(() => { isSwipingRef.current = false; }, 100);

      if (isLeftSwipe) goToNext();
      if (isRightSwipe) goToPrevious();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const onMouseLeave = () => {
    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!slides || slides.length === 0) return null;

  return (
    <div className={`relative w-full ${className}`}>
      <div
        className="relative w-full overflow-hidden rounded-[25px] md:rounded-[35px] cursor-grab active:cursor-grabbing px-2 lg:px-0"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
      >
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${currentSlide * 100}%)`
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 w-full"
            >
              {slide?.link ? (
                <Link
                  href={slide.link}
                  className="block w-full h-full relative"
                  target={slide.link.startsWith("http") ? "_blank" : undefined}
                  rel={slide.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={(e) => {
                    if (isTransitioning || isSwipingRef.current) {
                      e.preventDefault();
                    }
                  }}
                  style={{ pointerEvents: isTransitioning ? 'none' : 'auto' }}
                >
                  <div className="relative w-full hidden sm:block" style={{ aspectRatio: "auto" }}>
                    <Image
                      src={slide.image}
                      alt={slide.alt || slide.title || `Slide ${index + 1}`}
                      width={1200}
                      height={300}
                      className="w-full h-auto object-contain pointer-events-none"
                      priority={index === 0}
                    />
                  </div>
                  {slide.responsive_image ? (
                    <div className="relative w-full block sm:hidden" style={{ aspectRatio: "auto" }}>
                      <Image
                        src={slide.responsive_image}
                        alt={slide.alt || slide.title || `Slide ${index + 1}`}
                        width={600}
                        height={300}
                        className="w-full h-auto object-contain pointer-events-none"
                        priority={index === 0}
                      />
                    </div>
                  ) : (
                    <div className="relative w-full block sm:hidden" style={{ aspectRatio: "auto" }}>
                      <Image
                        src={slide.image}
                        alt={slide.alt || slide.title || `Slide ${index + 1}`}
                        width={600}
                        height={300}
                        className="w-full h-auto object-contain pointer-events-none"
                        priority={index === 0}
                      />
                    </div>
                  )}
                </Link>
              ) : (
                <>
                  <div className="relative w-full hidden sm:block" style={{ aspectRatio: "auto" }}>
                    <Image
                      src={slide.image}
                      alt={slide.alt || slide.title || `Slide ${index + 1}`}
                      width={1200}
                      height={300}
                      className="w-full h-auto object-contain"
                      priority={index === 0}
                    />
                  </div>
                  {slide.responsive_image ? (
                    <div className="relative w-full block sm:hidden" style={{ aspectRatio: "auto" }}>
                      <Image
                        src={slide.responsive_image}
                        alt={slide.alt || slide.title || `Slide ${index + 1}`}
                        width={600}
                        height={300}
                        className="w-full h-auto object-contain"
                        priority={index === 0}
                      />
                    </div>
                  ) : (
                    <div className="relative w-full block sm:hidden" style={{ aspectRatio: "auto" }}>
                      <Image
                        src={slide.image}
                        alt={slide.alt || slide.title || `Slide ${index + 1}`}
                        width={600}
                        height={300}
                        className="w-full h-auto object-contain"
                        priority={index === 0}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        {/* {slides.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              disabled={isTransitioning}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 z-30 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 active:scale-95"
              aria-label="Previous slide"
            >
              <i className="fi fi-rr-angle-left text-lg"></i>
            </button>
            <button
              onClick={goToNext}
              disabled={isTransitioning}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 z-30 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 active:scale-95"
              aria-label="Next slide"
            >
              <i className="fi fi-rr-angle-right text-lg"></i>
            </button>
          </>
        )} */}
      </div>

      {slides.length > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4 ">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isTransitioning}
              className={`transition-all duration-300 rounded-[25px] md:rounded-[40px] ${index === currentSlide
                ? "w-2.5 h-2.5 bg-headingcolor scale-110"
                : "w-2 h-2 bg-[#D9D9D9] hover:bg-gray-400 hover:scale-110"
                } disabled:cursor-not-allowed`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageSlider;
