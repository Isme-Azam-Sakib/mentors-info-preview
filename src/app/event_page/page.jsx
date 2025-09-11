import React from "react";
import Event from "@/components/Event/Event";
export const metadata = {
  title: `Events | Mentors'`,
  description: "Mentors' Events",
  keywords: [
    "Events",
    "Mentors",
    "Seminar",
    "Assessment",
    "Expo",
    "Orientation",
    "Application Day",
    "Study Abroad",
  ],
};

const page = async () => {
  //get event
  const eventDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-events`,
    {
      cache: "no-store",
    }
  );
  const eventData = await eventDataRes.json();

  return (
    <div>
      <Event eventData={eventData?.data} />
    </div>
  );
};

export default page;
