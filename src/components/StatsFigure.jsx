"use client";
import React, { useState, useEffect, useRef } from "react";

const AnimatedNumber = ({ value, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);
  const formatRef = useRef(null);

  useEffect(() => {
    const cleanVal = value.toString().replace(/,/g, "");
    const hasM = /M/i.test(cleanVal);
    const hasK = /K/i.test(cleanVal);
    const hasPlus = cleanVal.includes("+");
    
    const numStr = cleanVal.replace(/[^0-9.]/g, "");
    let num = parseFloat(numStr) || 0;
    
    if (hasM) {
      num *= 1000000;
    } else if (hasK) {
      num *= 1000;
    }
    
    formatRef.current = { num, hasM, hasK, hasPlus };
  }, [value]);

  const formatNumber = (num) => {
    if (!formatRef.current) return "0";
    const format = formatRef.current;
    
    if (format.hasM) {
      const millions = num / 1000000;
      const formatted = millions.toFixed(2).replace(/\.?0+$/, "");
      return formatted + "M";
    }
    if (format.hasK) {
      const thousands = num / 1000;
      return Math.floor(thousands) + "K";
    }
    if (num >= 1000) {
      return Math.floor(num).toLocaleString();
    }
    return Math.floor(num).toString();
  };

  useEffect(() => {
    if (!formatRef.current) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const startTime = Date.now();
            const startValue = 0;
            const targetValue = formatRef.current.num;

            const animate = () => {
              const now = Date.now();
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);

              const easeOutQuart = 1 - Math.pow(1 - progress, 4);
              const currentValue = startValue + (targetValue - startValue) * easeOutQuart;

              setCount(currentValue);

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setCount(targetValue);
              }
            };

            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [value, duration, hasAnimated]);

  const formatted = formatNumber(count);
  const suffix = formatRef.current?.hasPlus ? "+" : "";

  return (
    <span ref={elementRef}>
      {formatted}{suffix}
    </span>
  );
};

const StatsFigure = ({ educationPlatformData }) => {
  const statsData = [
    {
      icon: "/images/icons/courses.svg",
      number: "100+",
      label: "Courses",
    },
    {
      icon: "/images/icons/locations.svg",
      number: "19+",
      label: "Locations",
    },
    {
      icon: "/images/icons/students.svg",
      number: "30,000+",
      label: "Students",
    },
    {
      icon: "/images/icons/instructors.svg",
      number: "100+",
      label: "Expert Instructors",
    },
    {
      icon: "/images/icons/alumni.svg",
      number: "1.01M+",
      label: "Alumni",
    },
    {
      icon: "/images/icons/universities.svg",
      number: "200+",
      label: "Partner Universities",
    },
  ];

  const parseHeaderWithHighlights = (header) => {
    if (!header) return "";
    
    const parts = header.split(/(Countries top|education|learning|platform)/gi);
    return parts.map((part, index) => {
      const lowerPart = part.toLowerCase();
      if (lowerPart === "education" || lowerPart === "learning" || lowerPart === "platform") {
        return (
          <span key={index} className="text-accent">
            {part}
          </span>
        );
      }
      return <React.Fragment key={index}>{part}</React.Fragment>;
    });
  };

  return (
    <div className="ic_container">
      <div className="section_gap">
        <div className="py-8 md:py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 xl:gap-16 items-center">

              {/* Left Section - Header and Description */}
              <div className="order-1 lg:order-1 lg:col-span-1">
                {educationPlatformData?.header && (
                  <h1 className="text-3xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-headingcolor mb-4 sm:mb-5 md:mb-6 leading-tight">
                    {parseHeaderWithHighlights(educationPlatformData.header)}
                  </h1>
                )}
                {educationPlatformData?.description && (
                  <p
                    className="text-sm sm:text-sm md:text-base lg:text-md text-bodyText leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: educationPlatformData.description,
                    }}
                  ></p>
                )}
              </div>

              {/* Right Section - Stats Grid */}
              <div className="order-2 lg:order-2 lg:col-span-2">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
                  {statsData.map((stat, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 md:p-6 lg:p-7 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
                    >
                      <div className="mb-3 sm:mb-4 md:mb-5">
                        <img
                          src={stat.icon}
                          alt={stat.label}
                          className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-10 lg:w-10 lg:h-10 mx-auto object-contain"
                        />
                      </div>
                      <div className="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-headingcolor mb-2 sm:mb-2.5 md:mb-3">
                        <AnimatedNumber 
                          value={stat.number} 
                          duration={2000}
                        />
                      </div>
                      <div className="text-xs sm:text-sm md:text-base lg:text-md font-medium text-bodyText">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsFigure;