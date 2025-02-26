"use client"
import React from 'react';
import styles from './EventCard.module.css';

const EventCard = ({ event }) => {
  return (
    <div className={styles.card}>
      {event.isUpcoming && <div className={styles.upcoming}>Upcoming</div>}
      <img src={event.image} alt={event.title} className={styles.image} />
      <div className={styles.content}>
        <h3>{event.title}</h3>
        <p>{event.description}</p>
        <p>{event.location}</p>
        <p>{event.date}</p>
        <button className={styles.learnMore}>Learn More</button>
      </div>
    </div>
  );
};

export default EventCard;