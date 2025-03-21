"use client";
import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faClock,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./EventDetails.module.css";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader/Loader";

const EventDetailsClient = ({ eventId, eventData, upcomingEvents }) => {
  const [event, setEvent] = useState(null);
  const [relatedEvents, setRelatedEvents] = useState([]);
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(null);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const router = useRouter();
  const handleLearnMore = (eventId) => {
    router.push(`/events/${eventId}`);
  };

  const {
    title,
    description,
    image,
    location,
    date,
    time,
    meta_description,
    meta_title,
  } = eventData?.data || {};

  // Countdown logic
  useEffect(() => {
    if (date) {
      const targetDate = new Date(date);
      const interval = setInterval(() => {
        const now = new Date();
        const difference = targetDate - now;
        if (difference <= 0) {
          clearInterval(interval);
          setCountdown(null);
        } else {
          setCountdown({
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60),
          });
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [date]);

  console.log("countdown", countdown);

  const toggleDescription = () => setShowFullDescription(!showFullDescription);

  // const truncatedDescription =
  //   event.content.length > 350
  //     ? `${event.content.substring(0, 350)}...`
  //     : event.content;
  // const stripHtmlTags = (htmlString) => {
  //   const div = document.createElement("div");
  //   div.innerHTML = htmlString;
  //   return div.textContent || div.innerText || "";
  // };
  // const eventDate = new Date(event.event_date).toLocaleDateString("en-US", {
  //   year: "numeric",
  //   month: "long",
  //   day: "numeric",
  // });
  // const eventTime = new Date(event.event_date).toLocaleTimeString("en-US", {
  //   hour: "2-digit",
  //   minute: "2-digit",
  //   hour12: true,
  // });

  const sliderSettings = {
    infinite: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    adaptiveHeight: true,

    responsive: [
      { breakpoint: 1399, settings: { slidesToShow: 3, slidesToScroll: 1 } },

      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 1, arrows: false },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2, slidesToScroll: 1, arrows: false },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 2, slidesToScroll: 1, arrows: false },
      },
      {
        breakpoint: 400,
        settings: { slidesToShow: 2, slidesToScroll: 1, arrows: false },
      }, // Ensure 1 slide is shown at smallest breakpoint
    ],
  };

  return (
    <div className="ic_container">
      <div className={styles.eventDetails}>
        {countdown && (
          <div className={styles.countdownMainContainer}>
            <div className={styles.event_title}>
              <h2 className="fs_26 cl_white">{title}</h2>
            </div>
            <div className={styles.countdownContainer}>
              <p>Event starts in:</p>
              <div className={styles.countdown}>
                <div>
                  <span>{String(countdown.days).padStart(2, "0")}</span>
                  <span>Days</span>
                </div>
                <div className="fs_40">:</div>
                <div>
                  <span>{String(countdown.hours).padStart(2, "0")}</span>
                  <span>Hours</span>
                </div>
                <div className="fs_40">:</div>
                <div>
                  <span>{String(countdown.minutes).padStart(2, "0")}</span>
                  <span>Minutes</span>
                </div>
                <div className="fs_40">:</div>
                <div>
                  <span>{String(countdown.seconds).padStart(2, "0")}</span>
                  <span>Seconds</span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div className={styles.heroSection}>
          <div className={styles.heroImage}>
            <img src={image} alt={"details"} />
          </div>
          <div className={styles.heroText}>
            <h1 className="fs_26">{title || ""}</h1>
            <div className={styles.heroDetails}>
              <p className="fs_16 font-bold">
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  className={styles.icon}
                />{" "}
                {date}
              </p>
              <p className="fs_16 font-bold">
                <FontAwesomeIcon icon={faClock} className={styles.icon} />{" "}
                {time}
              </p>
              <p className="fs_16 font-bold">
                <FontAwesomeIcon icon={faLocationDot} className={styles.icon} />{" "}
                {location}
              </p>
            </div>
            <p className="fs_16 my-5">{description}</p>
          </div>
        </div>

        {/* Slider for Recent Events */}
        <div className={styles.moreEvents}>
          <h2 className="fs_24">View Upcoming Events</h2>
          <Slider {...sliderSettings}>
            {upcomingEvents?.map((e) => (
              <div key={e.id} className={styles.eventSlide}>
                <div className={styles.event}>
                  <img
                    src={e.image}
                    alt={e.title}
                    className={styles.eventSlideImage}
                  />
                  <h3 className="fs_16">{e.title}</h3>
                  <div className={styles.time}>
                    <p className="fs_14">
                      <FontAwesomeIcon
                        icon={faCalendarDays}
                        className={styles.icon}
                      />{" "}
                      {e?.date}
                    </p>
                    <p className="fs_14">
                      <FontAwesomeIcon icon={faClock} className={styles.icon} />{" "}
                      {e?.time}
                    </p>
                  </div>
                  <p className="fs_14">
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className={styles.icon}
                    />{" "}
                    {e?.location}
                  </p>
                  <button
                    className={styles.learnMore}
                    onClick={() => handleLearnMore(e.id)}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsClient;
