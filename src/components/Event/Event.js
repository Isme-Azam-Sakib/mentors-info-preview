"use client";
import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import EventCard from "./EventCard";

const Event = ({ eventData, title }) => {
  const getFilteredEvents = (filter, data) => {
    let filtered = [];
    
    if (filter === "recent") {
      filtered = data?.filter(
        (event) =>
          event?.active === "active" && event?.event_type === "recent"
      ) || [];
    } else if (filter === "upcoming") {
      filtered = data?.filter(
        (event) =>
          event?.status === "active" && event?.event_type === "upcoming"
      ) || [];
    } else {
      filtered = data || [];
    }
    
    const uniqueEvents = [];
    const seenIds = new Set();
    
    filtered.forEach((event) => {
      const id = event?.event_id || event?.id;
      if (id && !seenIds.has(id)) {
        seenIds.add(id);
        uniqueEvents.push(event);
      }
    });
    
    return uniqueEvents;
  };

  const getInitialFilter = () => {
    const upcomingEvents = getFilteredEvents("upcoming", eventData);
    return upcomingEvents?.length > 0 ? "upcoming" : "all";
  };

  const [allEvents, setAllEvents] = useState(() => {
    const initialFilter = getInitialFilter();
    return getFilteredEvents(initialFilter, eventData);
  });
  const [activeFilter, setActiveFilter] = useState(() => getInitialFilter());
  const sliderRef = useRef(null);

  const filterEvents = (filter) => {
    setActiveFilter(filter);
    setAllEvents(getFilteredEvents(filter, eventData));
  };

  const getSliderSettings = () => {
    const baseSlidesToShow = 2.5;
    const shouldInfinite = allEvents?.length > baseSlidesToShow;
    
    return {
      infinite: shouldInfinite,
      slidesToShow: baseSlidesToShow,
      slidesToScroll: 1,
      arrows: false,
      autoplay: false,
      adaptiveHeight: false,
      cssEase: "linear",
      initialSlide: 0,
      rtl: false,
      responsive: [
        { 
          breakpoint: 1399, 
          settings: { 
            slidesToShow: 2.5, 
            slidesToScroll: 1,
            infinite: shouldInfinite,
            initialSlide: 0
          } 
        },
        { 
          breakpoint: 1280, 
          settings: { 
            slidesToShow: 2, 
            slidesToScroll: 1,
            infinite: shouldInfinite,
            initialSlide: 0
          } 
        },
        {
          breakpoint: 1024,
          settings: { 
            slidesToShow: 2, 
            slidesToScroll: 1,
            infinite: allEvents?.length > 2,
            initialSlide: 0
          },
        },
        {
          breakpoint: 768,
          settings: { 
            slidesToShow: 2, 
            slidesToScroll: 1,
            infinite: allEvents?.length > 2,
            initialSlide: 0
          },
        },
        {
          breakpoint: 576,
          settings: { 
            slidesToShow: 2, 
            slidesToScroll: 1,
            infinite: allEvents?.length > 1,
            initialSlide: 0
          },
        },
      ],
    };
  };

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(0);
    }
  }, [activeFilter, allEvents]);

  const handlePrev = () => {
    sliderRef.current?.slickPrev();
  };

  const handleNext = () => {
    sliderRef.current?.slickNext();
  };  

  return (
    <div className="ic_container">
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8 lg:gap-8 xl:gap-10 my-6 sm:my-8 md:my-10 lg:my-20">
        <div className="w-full lg:w-1/3 flex flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          <h1 className="font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-black leading-tight text-center lg:text-left">
            {title || "Have A Look At Our Events "}
          </h1>
          <div className="flex flex-row lg:flex-col gap-2 sm:gap-3 md:gap-4 justify-center lg:justify-start">
            <button
              onClick={() => filterEvents("upcoming")}
              className={`font-medium text-sm sm:text-base md:text-lg lg:text-xl px-4 sm:px-5 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 lg:py-4 rounded-[50px] transition-all duration-300 flex-1 sm:flex-none ${
                activeFilter === "upcoming"
                  ? "bg-accent text-white"
                  : "bg-white border border-headingcolor text-headingcolor hover:bg-gray-50"
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => filterEvents("all")}
              className={`font-medium text-sm sm:text-base md:text-lg lg:text-xl px-4 sm:px-5 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 lg:py-4 rounded-[50px] transition-all duration-300 flex-1 sm:flex-none ${
                activeFilter === "all"
                  ? "bg-accent text-white"
                  : "bg-white border border-headingcolor text-headingcolor hover:bg-gray-50"
              }`}
            >
              All Events
            </button>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6 justify-center lg:justify-end">
            <button
              onClick={handlePrev}
              className="text-headingcolor hover:text-accent transition-colors duration-300"
              aria-label="Previous"
            >
              <i className="fi fi-br-angle-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl"></i>
            </button>
            <button
              onClick={handleNext}
              className="text-headingcolor hover:text-accent transition-colors duration-300"
              aria-label="Next"
            >
              <i className="fi fi-br-angle-right text-3xl sm:text-4xl md:text-5xl lg:text-6xl"></i>
            </button>
          </div>
        </div>

        <div className="w-full lg:w-2/3 event-slider-container">
          {allEvents?.length > 0 ? (
            <Slider 
              key={`slider-${activeFilter}-${allEvents.length}`}
              ref={sliderRef} 
              {...getSliderSettings()}
              className="event-slider"
            >
              {allEvents?.map((event, index) => (
                <div key={`${event.event_id || event.id}-${index}`} className="px-1.5 sm:px-2 md:px-2.5 lg:px-3">
                  <EventCard event={event} />
                </div>
              ))}
            </Slider>
          ) : (
            <div className="flex items-center justify-center py-8 sm:py-10 md:py-12 lg:py-16">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-600">No upcoming events for now.<br/> Switch to all events</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Event;
