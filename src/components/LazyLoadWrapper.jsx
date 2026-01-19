"use client";
import React, { useEffect, useRef, useState } from "react";

const LazyLoadWrapper = ({
  children,
  threshold = 0.7,
  rootMargin = "0px",
  fadeIn = true,
  slideUp = true,
  duration = 500,
  className = "",
  once = false,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  const handleScroll = () => {
    const container = elementRef.current;
    if (container) {
      const containerTop = container.getBoundingClientRect().top;
      const viewportHeight = window.innerHeight;
      const thresholdValue = typeof threshold === 'number' ? threshold : 0.7;

      if (containerTop <= viewportHeight * thresholdValue) {
        setIsVisible(true);
      } else {
        if (!once) {
          setIsVisible(false);
        }
      }
    }
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold, once]);

  const transitionStyle = {
    transitionDuration: `${duration}ms`,
    transitionTimingFunction: "ease-out",
  };

  const getAnimationClasses = () => {
    const classes = [];
    
    if (fadeIn) {
      classes.push(isVisible ? "opacity-100" : "opacity-0");
    }
    
    if (slideUp) {
      classes.push(isVisible ? "translate-y-0" : "translate-y-8");
    }

    return classes.join(" ");
  };

  return (
    <div
      ref={elementRef}
      className={`transition-all ${getAnimationClasses()} ${className}`}
      style={transitionStyle}
    >
      {children}
    </div>
  );
};

export default LazyLoadWrapper;