import React from "react";
import EventDetailsClient from "@/components/Event/EventDetailsClient";

export default async function Page({ params }) {
  // Await `params` to access `event_id` properly
  const { event_id } = await params;
  console.log("Event ID: ", event_id);
  //get event details
  const eventDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-event-details/${event_id}`,
    {
      cache: "no-store",
    }
  );
  const eventData = await eventDataRes.json();

  //get upcoming events
  const upcomingEventsRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-events?type=upcoming`,
    {
      cache: "no-store",
    }
  );
  const upcomingEvents = await upcomingEventsRes.json();
  console.log("Upcoming Events: ", upcomingEvents);

  console.log("Event Data: ", eventData);

  // Pass the resolved event ID to the client component
  return (
    <EventDetailsClient
      eventId={event_id}
      eventData={eventData}
      upcomingEvents={upcomingEvents?.data}
    />
  );
}
