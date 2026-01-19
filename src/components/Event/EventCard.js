"use client";
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const EventCard = ({ event }) => {
  const router = useRouter();

  const handleLearnMore = () => {
    if (event?.id || event?.event_id) {
      router.push(`/events/${event.id || event.event_id}`);
    }
  };

  const isUpcoming = event?.event_type === "upcoming" || event?.isUpcoming;

  return (
    <div className="bg-white rounded-[15px] xs:rounded-[20px] sm:rounded-[25px] md:rounded-[30px] lg:rounded-[35px] xl:rounded-[40px] shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col h-auto min-h-[280px] xs:min-h-[320px] sm:min-h-[380px] md:min-h-[420px] lg:min-h-[450px] xl:min-h-[480px]">
      <div className="relative flex-shrink-0">
        {isUpcoming && (
          <div className="absolute top-1.5 xs:top-2 sm:top-2.5 md:top-3 lg:top-4 right-1.5 xs:right-2 sm:right-2.5 md:right-3 lg:right-4 z-10 bg-black text-white px-1.5 xs:px-2 sm:px-2.5 md:px-3 lg:px-4 py-0.5 xs:py-0.5 sm:py-1 md:py-1.5 rounded-full text-[9px] xs:text-[10px] sm:text-xs md:text-sm font-medium whitespace-nowrap">
            Upcoming
          </div>
        )}
        <div className="relative w-full overflow-hidden rounded-t-[15px] xs:rounded-t-[20px] sm:rounded-t-[25px] md:rounded-t-[30px] lg:rounded-t-[35px] xl:rounded-t-[40px]">
          <div className="aspect-[16/9] w-full relative">
            <Image
              src={event?.image || "/images/default.png"}
              alt={event?.title || "Event"}
              fill
              className="object-cover w-full h-full"
              sizes="(max-width: 375px) 100vw, (max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col flex-1 p-2.5 xs:p-3 sm:p-3.5 md:p-4 lg:p-5 xl:p-6 min-h-0">
        <h3 className="font-bold text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl text-black mb-1.5 xs:mb-2 sm:mb-2.5 md:mb-3 lg:mb-4 line-clamp-2 leading-tight flex-shrink-0">
          {event?.title || "Event Title"}
        </h3>
        <div className="flex flex-col gap-1 xs:gap-1.5 sm:gap-2 md:gap-2.5 mb-2 xs:mb-2.5 sm:mb-3.5 md:mb-4 lg:mb-5 flex-1 min-h-0 overflow-hidden">
          {event?.location && (
            <div className="flex items-start gap-1 xs:gap-1.5 sm:gap-2 text-[10px] xs:text-xs sm:text-sm md:text-base text-gray-600 flex-shrink-0">
              <i className="fi fi-rr-marker text-accent text-[10px] xs:text-xs sm:text-sm md:text-base flex-shrink-0 mt-0.5"></i>
              <span className="line-clamp-2 leading-tight break-words">{event.location}</span>
            </div>
          )}
          {(event?.date || event?.time) && (
            <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2 text-[10px] xs:text-xs sm:text-sm md:text-base text-gray-600 flex-shrink-0">
              <i className="fi fi-rr-calendar-clock text-accent text-[10px] xs:text-xs sm:text-sm md:text-base flex-shrink-0"></i>
              <span className="truncate">
                {event.date && event.time 
                  ? `${event.date}, ${event.time}`
                  : event.date || event.time
                }
              </span>
            </div>
          )}
        </div>
        <button
          onClick={handleLearnMore}
          className="group bg-white border border-gray-300 text-gray-800 font-medium text-[10px] xs:text-xs sm:text-sm md:text-base px-2.5 xs:px-3 sm:px-4 md:px-5 lg:px-6 py-1 xs:py-1.5 sm:py-2 md:py-2.5 rounded-[50px] hover:bg-black hover:border-black hover:text-white hover:pr-6 xs:hover:pr-8 sm:hover:pr-10 md:hover:pr-12 lg:hover:pr-14 transition-all duration-300 hover:shadow-md flex items-center justify-center gap-1 xs:gap-1.5 sm:gap-2 w-full mt-auto flex-shrink-0"
        >
          <span className="whitespace-nowrap">Learn More</span>
          <i className="fi fi-rr-arrow-small-right text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[20px] xs:group-hover:max-w-[24px] sm:group-hover:max-w-[28px] md:group-hover:max-w-[32px] lg:group-hover:max-w-[36px] xl:group-hover:max-w-[42px] transform translate-x-1 xs:translate-x-2 group-hover:translate-x-2 xs:group-hover:translate-x-2 sm:group-hover:translate-x-3 md:group-hover:translate-x-4 transition-all duration-300 overflow-hidden"></i>
        </button>
      </div>
    </div>
  );
};

export default EventCard;
