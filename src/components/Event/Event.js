"use client";
import React, { useState, useEffect } from "react";
import styles from "./Event.module.css";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapPin, faStopwatch } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader/Loader";

const sliderSettings = {
  infinite: true,
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: true,
  autoplay: true,
  autoplaySpeed: 3000,
  adaptiveHeight: true,
  cssEase: "linear",
  responsive: [
    { breakpoint: 1399, settings: { slidesToShow: 4, slidesToScroll: 1 } },
    { breakpoint: 1280, settings: { slidesToShow: 3, slidesToScroll: 1 } },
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
      settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false },
    },
    {
      breakpoint: 400,
      settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false },
    },
  ],
};

const Event = ({ eventData }) => {
  const [allEvents, setAllEvents] = useState(eventData); // All events fetched from the API
  const [filteredEvents, setFilteredEvents] = useState([]); // Events displayed based on the active filter
  const [activeFilter, setActiveFilter] = useState("all"); // Tracks the active filter
  const router = useRouter();

  const filterEvents = (filter) => {
    setActiveFilter(filter);

    if (filter === "recent") {
      setAllEvents(
        allEvents.filter(
          (event) =>
            event?.active === "active" && event?.event_type === "recent"
        )
      );
    } else if (filter === "upcoming") {
      setAllEvents(
        eventData?.filter(
          (event) =>
            event?.status === "active" && event?.event_type === "upcoming"
        )
      );
    } else {
      setAllEvents(eventData); // Show all events
    }
  };

  const handleLearnMore = (eventId) => {
    router.push(`/events/${eventId}`);
  };

  console.log("Event Data: ", allEvents);

  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <h1 className="text-sm md:text-xl my-2">
          Have A Look At <br />
          Our Events
        </h1>
        <div
          className={`${styles.buttons} left-[0px] md:left-[-40px] relative`}
        >
          <button
            onClick={() => filterEvents("recent")}
            className={`${styles.button} fs_18 ${
              activeFilter === "recent" ? styles.active : ""
            }`}
          >
            Recent Events
          </button>
          <button
            onClick={() => filterEvents("upcoming")}
            className={`${styles.button} fs_18 ${
              activeFilter === "upcoming" ? styles.active : ""
            }`}
          >
            Upcoming Events
          </button>
          <button
            onClick={() => filterEvents("all")}
            className={`${styles.button} fs_18 ${
              activeFilter === "all" ? styles.active : ""
            }`}
          >
            All Events
          </button>
        </div>
      </div>
      <div className="ic_container">
        <div className={styles.slider_Container}>
          {allEvents?.length > 0 && (
            <Slider {...sliderSettings}>
              {allEvents?.map((event) => (
                <div className={styles.slide} key={event.event_id || event.id}>
                  <div className={styles.grey_holder}>
                    {event?.is_upcoming ? (
                      <div className={styles.upcoming}>Upcoming</div>
                    ) : null}

                    <Image
                      className={styles.slide_Image}
                      src={event?.image || "/images/default.png"}
                      width={60}
                      height={60}
                      layout="responsive"
                      alt={`Slide Image`}
                    />

                    <div className={styles.grey_content}>
                      <h3 className="fs_18">{event.title}</h3>
                      <p className="fs_16">
                        <FontAwesomeIcon
                          icon={faMapPin}
                          className={styles.stars}
                        />
                        {event?.location}
                      </p>
                      <p className="fs_16">
                        <FontAwesomeIcon
                          icon={faStopwatch}
                          className={styles.stars}
                        />
                        {event?.date}, {event?.time}
                      </p>
                      <button
                        className={styles.learnMore}
                        onClick={() => handleLearnMore(event?.id)}
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          )}
        </div>
        {allEvents?.length === 0 && (
          <div className={styles.noEvent}>
            <h2 className="text-2xl">No events found</h2>
          </div>
        )}
        {/* {loading ? (
          <Loader />
        ) : error ? (
          <p className={styles.error}>{error}</p>
        ) : filteredEvents.length > 0 ? (
         
        ) : (
          <p>No events found.</p>
        )} */}
      </div>
    </div>
  );
};

export default Event;
