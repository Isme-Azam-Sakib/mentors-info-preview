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

const Event = () => {
  const [allEvents, setAllEvents] = useState([]); // All events fetched from the API
  const [filteredEvents, setFilteredEvents] = useState([]); // Events displayed based on the active filter
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("all"); // Tracks the active filter
  const router = useRouter();

  const fetchEvents = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/getEvents`);
      const data = await response.json();

      if (response.ok && data.success) {
        setAllEvents(data.data);
        setFilteredEvents(data.data); // Set initial events to display all
      } else {
        setError(data.message || "Failed to fetch events.");
      }
    } catch (err) {
      setError("An error occurred while fetching events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const filterEvents = (filter) => {
    setActiveFilter(filter);

    if (filter === "recent") {
      setFilteredEvents(
        allEvents.filter((event) => event.active && !event.is_upcoming)
      );
    } else if (filter === "upcoming") {
      setFilteredEvents(
        allEvents.filter((event) => event.active && event.is_upcoming)
      );
    } else {
      setFilteredEvents(allEvents); // Show all events
    }
  };

  const handleLearnMore = (eventId) => {
    router.push(`/events/${eventId}`);
  };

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
        {loading ? (
          <Loader />
        ) : error ? (
          <p className={styles.error}>{error}</p>
        ) : filteredEvents.length > 0 ? (
          <div className={styles.slider_Container}>
            <Slider {...sliderSettings}>
              {filteredEvents.map((event) => (
                <div className={styles.slide} key={event.event_id || event.id}>
                  <div className={styles.grey_holder}>
                    {event.is_upcoming ? (
                      <div className={styles.upcoming}>Upcoming</div>
                    ) : null}
                    <Image
                      className={styles.slide_Image}
                      src={
                        event?.cover_image != null &&
                        event?.cover_image != "" &&
                        event?.cover_image.startsWith("/")
                          ? event?.cover_image || "/images/default.png"
                          : "/images/default.png"
                      }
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
                        {event.venue}
                      </p>
                      <p className="fs_16">
                        <FontAwesomeIcon
                          icon={faStopwatch}
                          className={styles.stars}
                        />
                        {new Date(event.event_date).toLocaleDateString(
                          "en-GB",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                        ,{" "}
                        {new Date(event.event_date).toLocaleTimeString(
                          "en-GB",
                          {
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: true,
                          }
                        )}
                      </p>
                      <button
                        className={styles.learnMore}
                        onClick={() => handleLearnMore(event.id)}
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        ) : (
          <p>No events found.</p>
        )}
      </div>
    </div>
  );
};

export default Event;
