"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestimonialCard = ({ testimonial }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const [maxHeight, setMaxHeight] = useState('6rem');
  const textRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const checkTextOverflow = () => {
      if (textRef.current) {
        const textElement = textRef.current;
        const lineHeight = parseFloat(window.getComputedStyle(textElement).lineHeight);
        const collapsedHeight = lineHeight * 4;
        const fullHeight = textElement.scrollHeight;

        if (fullHeight > collapsedHeight) {
          setShowReadMore(true);
          setMaxHeight(`${collapsedHeight}px`);
        } else {
          setShowReadMore(false);
        }
      }
    };

    setTimeout(checkTextOverflow, 100);
    window.addEventListener('resize', checkTextOverflow);
    return () => window.removeEventListener('resize', checkTextOverflow);
  }, [testimonial?.description]);

  const getInitials = (name) => {
    if (!name || name.trim() === "") return "?";
    const parts = name.trim().split(" ").filter((n) => n.length > 0);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const toggleExpand = () => {
    if (textRef.current) {
      if (!isExpanded) {
        const fullHeight = textRef.current.scrollHeight;
        setMaxHeight(`${fullHeight}px`);
      } else {
        const lineHeight = parseFloat(window.getComputedStyle(textRef.current).lineHeight);
        setMaxHeight(`${lineHeight * 4}px`);
      }
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div
      ref={containerRef}
      className="rounded-[15px] sm:rounded-[20px] md:rounded-[25px] lg:rounded-[30px] xl:rounded-[35px] hover:shadow-md border border-border overflow-visible p-3 sm:p-4 md:p-5 lg:p-6 transition-shadow duration-300 flex flex-col relative h-full"
    >
      <div className="absolute top-2 sm:top-3 md:top-4 right-2 sm:right-3 md:right-4 z-0">
        <Image
          src="/quotation.png"
          alt="Quotation mark"
          width={48}
          height={48}
          className="w-6 sm:w-8 md:w-10 lg:w-12 h-auto opacity-60"
        />
      </div>

      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-3 md:mb-4 relative z-10">
        <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-yellow-400">
          {testimonial?.image ? (
            <Image
              src={testimonial.image}
              alt={testimonial.title || "Reviewer"}
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-yellow-400 text-white flex items-center justify-center font-bold text-xs sm:text-sm md:text-base lg:text-lg">
              {getInitials(testimonial?.title || "")}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-black text-xs sm:text-sm md:text-base lg:text-lg truncate">
            {testimonial?.title || "Reviewer"}
          </h4>
          {/* {testimonial?.designation && (
            <p className="text-gray-600 text-[10px] sm:text-xs md:text-sm lg:text-base">
              {testimonial.designation}
            </p>
          )} */}
        </div>
      </div>

      <div className="flex flex-col relative z-10 flex-1">
        <blockquote
          ref={textRef}
          style={{
            maxHeight: maxHeight,
            transition: 'max-height 0.4s ease-in-out',
            overflow: 'hidden'
          }}
          className="text-gray-700 leading-relaxed text-xs sm:text-sm md:text-base lg:text-md"
        >
          {testimonial?.description || ""}
        </blockquote>

        {showReadMore && (
          <button
            onClick={toggleExpand}
            className="mt-2 sm:mt-3 md:mt-4 text-accent font-medium text-xs sm:text-sm md:text-base hover:underline transition-all duration-300 self-start"
          >
            {isExpanded ? 'Read less' : 'Read more'}
          </button>
        )}
      </div>
    </div>
  );
};

const Testimony = ({ testimonialData }) => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handlePrev = () => {
    sliderRef.current?.slickPrev();
  };

  const handleNext = () => {
    sliderRef.current?.slickNext();
  };

  const getSliderSettings = () => {
    const items = testimonialData?.items || [];
    const shouldInfinite = items.length > 3;

    return {
      infinite: shouldInfinite,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: false,
      autoplay: false,
      adaptiveHeight: false,
      cssEase: "linear",
      initialSlide: 0,
      rtl: false,
      beforeChange: (current, next) => setCurrentSlide(next),
      responsive: [
        {
          breakpoint: 1280,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: items.length > 3,
            initialSlide: 0,
          },
        },
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            infinite: items.length > 2,
            initialSlide: 0,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            infinite: items.length > 2,
            initialSlide: 0,
          },
        },
        {
          breakpoint: 640,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: items.length > 1,
            initialSlide: 0,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: items.length > 1,
            initialSlide: 0,
          },
        },
      ],
    };
  };

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(0);
    }
  }, [testimonialData]);

  useEffect(() => {
    const styleId = 'testimonial-slider-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        .testimonial-slider-container .slick-slider {
          overflow: visible !important;
          position: relative;
        }
        .testimonial-slider-container .slick-list {
          overflow-y: visible !important;
          overflow-x: hidden !important;
          padding: 8px 0 !important;
          margin: -8px 0 !important;
          max-height: none !important;
          height: auto !important;
        }
        .testimonial-slider-container .slick-track {
          display: flex !important;
          align-items: stretch !important;
          height: auto !important;
        }
        .testimonial-slider-container .slick-slide {
          height: auto !important;
        }
        .testimonial-slider-container .slick-slide > div {
          height: 100%;
        }
      `;
      document.head.appendChild(style);
    }
    return () => {
      const styleElement = document.getElementById(styleId);
      if (styleElement) {
        styleElement.remove();
      }
    };
  }, []);

  const items = testimonialData?.items || [];

  return (
    <div className="ic_container">
      <div className="my-12 sm:my-6 md:my-8 lg:my-20 xl:my-20 px-2 lg:px-0">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6 mb-4 sm:mb-5 md:mb-6 lg:mb-8 xl:mb-10">
            <div className="flex-1 w-full lg:w-auto">
              <h1 className="font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-black mb-1 sm:mb-2 md:mb-3 lg:mb-4">
                {testimonialData?.header || "Stories From Our Learners"}
              </h1>
              {testimonialData?.subheader && (
                <p className="text-gray-600 text-xs sm:text-sm md:text-base lg:text-lg">
                  {testimonialData.subheader}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 w-full lg:w-auto justify-start lg:justify-end">
              <button
                onClick={handlePrev}
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 border border-gray-300 rounded-lg flex items-center justify-center text-headingcolor hover:text-accent hover:border-accent transition-all duration-300"
                aria-label="Previous"
              >
                <i className="fi fi-br-angle-left text-base sm:text-lg md:text-xl lg:text-2xl"></i>
              </button>
              <button
                onClick={handleNext}
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 border border-gray-300 rounded-lg flex items-center justify-center text-headingcolor hover:text-accent hover:border-accent transition-all duration-300"
                aria-label="Next"
              >
                <i className="fi fi-br-angle-right text-base sm:text-lg md:text-xl lg:text-2xl"></i>
              </button>
            </div>
          </div>

          {items.length > 0 ? (
            <div className="testimonial-slider-container">
              <Slider
                ref={sliderRef}
                {...getSliderSettings()}
                className="testimonial-slider"
              >
                {items.map((item, index) => (
                  <div key={index} className="px-1.5 sm:px-2 md:px-2.5 lg:px-3">
                    <TestimonialCard testimonial={item} />
                  </div>
                ))}
              </Slider>
            </div>
          ) : (
            <div className="flex items-center justify-center py-8 sm:py-10 md:py-12">
              <p className="text-base sm:text-lg md:text-xl text-gray-600">No testimonials found</p>
            </div>
          )}
      </div>
    </div>
  );
};

export default Testimony;
