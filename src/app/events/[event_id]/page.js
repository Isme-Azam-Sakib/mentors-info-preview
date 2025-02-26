import React from "react";
import EventDetailsClient from "@/components/Event/EventDetailsClient";

export default async function Page({ params }) {
  // Await `params` to access `event_id` properly
  const { event_id } = await params;

  // Pass the resolved event ID to the client component
  return <EventDetailsClient eventId={event_id} />;
}
