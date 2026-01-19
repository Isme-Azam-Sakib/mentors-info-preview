"use client";

import React, { useState, useEffect } from "react";

const CourseSidebarMenu = ({ sections }) => {
  const [activeSection, setActiveSection] = useState(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [validSections, setValidSections] = useState([]);

  useEffect(() => {
    const checkSections = () => {
      const existingSections = sections.filter((section) => {
        const element = document.getElementById(section.id);
        return element !== null;
      });
      setValidSections(existingSections);
    };

    checkSections();
    const timeoutId = setTimeout(checkSections, 100);

    return () => clearTimeout(timeoutId);
  }, [sections]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      for (let i = validSections.length - 1; i >= 0; i--) {
        const section = document.getElementById(validSections[i].id);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop - 100 && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(validSections[i].id);
            return;
          }
        }
      }
    };

    if (validSections.length > 0) {
      window.addEventListener("scroll", handleScroll);
      handleScroll();

      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [validSections]);

  const handleClick = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const offset = 100;
      const sectionTop = section.offsetTop;
      window.scrollTo({
        top: sectionTop - offset,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <div className="hidden md:block fixed left-0 top-1/2 -translate-y-1/2 z-50">
      <div
        className={`bg-gray-100 rounded-r-2xl rounded-bl-2xl shadow-lg py-4 px-2 flex flex-col items-center gap-2 transition-all duration-300 ease-in-out ${
          isCollapsed
            ? "opacity-0 -translate-x-full pointer-events-none"
            : "opacity-100 translate-x-0"
        }`}
      >
        {validSections.map((section) => (
          <button
            key={section.id}
            onClick={() => handleClick(section.id)}
            className={`relative group flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${activeSection === section.id
              ? "bg-black text-white"
              : "bg-transparent text-gray-600 hover:text-gray-800"
              }`}
            aria-label={section.label}
          >
            <i className={section.iconClass + " text-base"}></i>
            <span className="absolute left-full ml-3 bg-black text-white text-xs px-3 py-1.5 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              {section.label}
            </span>
          </button>
        ))}
        <div className="w-8 h-px bg-gray-300 my-1"></div>
        <button
          onClick={() => setIsCollapsed(true)}
          className="flex items-center justify-center w-10 h-10 rounded-full text-gray-600 hover:text-gray-800 transition-colors"
          aria-label="Close menu"
        >
          <i className="fi fi-rr-cross text-base"></i>
        </button>
      </div>
      <button
        onClick={() => setIsCollapsed(false)}
        className={`bg-gray-200 hover:bg-gray-300 rounded-r-lg p-3 transition-all duration-300 ease-in-out ${
          isCollapsed
            ? "opacity-100 translate-x-0"
            : "opacity-0 -translate-x-full pointer-events-none"
        }`}
        aria-label="Open menu"
      >
        <i className="fi fi-rr-list text-gray-600 text-lg"></i>
      </button>
    </div>
  );
};

export default CourseSidebarMenu;
