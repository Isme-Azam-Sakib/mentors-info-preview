"use client";

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarDays,
  faClock,
  faLocationDot,
  faArrowLeft
} from '@fortawesome/free-solid-svg-icons';

/**
 * @typedef {Object} EventData
 * @property {string} title
 * @property {string} description
 * @property {string} image
 * @property {string} location
 * @property {string} date
 * @property {string} time
 * @property {boolean} [has_form]
 * @property {string} [form_link]
 */

const formatDate = (dateString, timeString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const datePart = date.toLocaleDateString("en-US", {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).replace(/\//g, '-');

  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');

  return `${yyyy}-${mm}-${dd}, ${timeString || ''}`;
};

function useCountdown(targetDateStr, targetTimeStr) {
  const targetISO = useMemo(() => {
    if (!targetDateStr) return null;
    const date = new Date(targetDateStr);
    if (targetTimeStr) {
      const timeMatch = targetTimeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
      if (timeMatch) {
        let [_, h, m, ampm] = timeMatch;
        let hours = parseInt(h, 10);
        const minutes = parseInt(m, 10);
        if (ampm) {
          ampm = ampm.toUpperCase();
          if (ampm === 'PM' && hours !== 12) hours += 12;
          if (ampm === 'AM' && hours === 12) hours = 0;
        }
        date.setHours(hours, minutes, 0, 0);
      }
    }
    return date.getTime();
  }, [targetDateStr, targetTimeStr]);

  const calculateTimeLeft = () => {
    if (!targetISO) return { days: 0, hours: 0, minutes: 0, seconds: 0, diff: 0 };
    const now = new Date().getTime();
    const diff = targetISO - now;

    if (diff < 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, diff };

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      diff
    };
  };

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, diff: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetISO]);

  if (!mounted) return { days: 0, hours: 0, minutes: 0, seconds: 0, diff: 0 };
  return timeLeft;
}

export default function EventDetailsClient({ eventId, eventData, upcomingEvents }) {
  const event = eventData?.data || {};
  const {
    title,
    description,
    image,
    location,
    date,
    time,
    has_form,
    form_link
  } = event;

  const countdown = useCountdown(date, time);
  const isPast = countdown.diff < 0;

  // const FacebookEventWidget = () => {
  //   return (
  //     <div className="flex justify-center my-8">
  //       <iframe
  //         src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FMentorsSA&tabs=events&width=340&height=500&small_header=false&adapt_container_width=false&hide_cover=false&show_facepile=false&appId"
  //         width="340"
  //         height="500"
  //         style={{ border: 'none', overflow: 'hidden' }}
  //         scrolling="no"
  //         frameBorder="0"
  //         allowFullScreen={true}
  //         allow="clipboard-write; encrypted-media; picture-in-picture; web-share"
  //         title="Mentors Study Abroad Events"
  //       />
  //     </div>
  //   );
  // };

  return (
    <div className="min-h-screen pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8 md:space-y-12">

        {/* Countdown Bar */}
        {!isPast && (
          <div className="w-full mb-8">
            <div className="bg-black text-white rounded-[2rem] px-4 md:px-8 py-8 shadow-xl">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <h3 className="hidden sm:block text-xl sm:text-2xl font-semibold text-center lg:text-left">
                  Event Starts in :
                </h3>
                <div className="grid grid-cols-4 sm:flex sm:flex-row gap-2 sm:gap-6 md:gap-8 lg:gap-10 w-full sm:w-auto items-center justify-center">
                  {[
                    { value: countdown.days, label: 'Day(s)' },
                    { value: countdown.hours, label: 'Hour(s)' },
                    { value: countdown.minutes, label: 'Minute(s)' },
                    { value: countdown.seconds, label: 'Second(s)' }
                  ].map((t, idx, arr) => (
                    <div key={t.label} className="flex flex-col sm:flex-row items-center sm:items-end gap-1 sm:gap-2 justify-center">
                      <span className="text-2xl md:text-3xl lg:text-4xl font-bold tabular-nums">
                        {String(t.value).padStart(2, '0')}
                      </span>
                      <span className="opacity-80 text-[10px] sm:text-sm sm:text-base">
                        {t.label}
                      </span>
                      {idx < arr.length - 1 && (
                        <span className="mx-2 opacity-40 hidden sm:inline text-2xl">|</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}


        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column: Text Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black capitalize leading-tight">
              {title}
            </h1>

            <div
              className="prose prose-sm sm:prose-base lg:prose-lg max-w-none text-gray-700 prose-p:mb-2 prose-ul:list-none prose-ul:pl-0 prose-li:flex prose-li:items-start prose-li:gap-2 prose-li:before:content-['✓'] prose-li:before:text-green-500 prose-li:before:font-bold  whitespace-pre-line"
              dangerouslySetInnerHTML={{ __html: description }}
            />

            {form_link && (
              <div className="pt-4">
                <a
                  href={form_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full sm:w-auto text-center bg-accent text-white px-8 py-3.5 rounded-full font-semibold hover:bg-accent/90 transition-all shadow-md active:scale-95"
                >
                  Register Now
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Image */}
          <div className="relative order-1 lg:order-2">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
              <img
                src={image}
                alt={title}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        {/* Upcoming Events Section */}
        {upcomingEvents && upcomingEvents.length > 0 && (
          <div className="mt-16 sm:mt-24">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-8 sm:mb-12">View Upcoming Events</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((e) => (
                <div key={e.id} className="hover:bg-white rounded-[30px] md:rounded-[35px] lg:rounded-[40px] p-3 shadow-border border border-border hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                  {/* Image Container */}
                  <div className="relative rounded-[20px] md:rounded-[25px] lg:rounded-[30px] overflow-hidden aspect-[16/9] mb-4">
                    <img
                      src={e.image}
                      alt={e.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-black text-white text-[10px] sm:text-xs font-medium px-2.5 py-1 rounded-full">
                      Upcoming
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="px-1 flex-1 flex flex-col">
                    <h3 className="font-bold text-gray-900 mb-3 capitalize text-sm leading-snug line-clamp-2 min-h-[2.5em]">
                      {e.title}
                    </h3>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-start gap-2.5 text-bodytext2 text-sm sm:text-md">
                        <i className="fi fi-br-calendar-clock text-accent text-lg"></i>
                        <span className="line-clamp-1">{e.location}</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-bodytext2 text-sm sm:text-md">
                        <i className="fi fi-ss-map-marker text-accent text-lg"></i>
                        <span>{formatDate(e.date, e.time)}</span>
                      </div>
                    </div>

                    <Link
                      href={`/events/${e.id}`}
                      target={"_self"}
                    >
                      <button className="w-full group bg-transparent border border-headingcolor text-headingcolor font-medium text-sm sm:text-base px-5 sm:px-6 md:px-8 py-2 sm:py-2 rounded-[50px] hover:bg-black hover:border-black hover:text-white hover:pr-10 sm:hover:pr-12 md:hover:pr-14 transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2"

                      >
                        <span>Learn More</span>
                        <i className="fi fi-rr-arrow-small-right text-xl sm:text-2xl md:text-3xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[30px] sm:group-hover:max-w-[36px] md:group-hover:max-w-[42px] transform translate-x-[10px] group-hover:translate-x-24 transition-all duration-300 overflow-hidden"></i>
                      </button>
                    </Link>

                  </div>
                </div>
              ))}
            </div>

            {/* <FacebookEventWidget />  */}

          </div>
        )}
      </div>
    </div>
  );
}
