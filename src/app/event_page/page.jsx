import React from "react";
import Event from "@/components/Event/Event";

const page = async () => {
  //get location
  const eventDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-events`,
    {
      cache: "no-store",
    }
  );
  const eventData = await eventDataRes.json();
  console.log("Event Data: ", eventData);

  return (
    <div>
      <Event eventData={eventData?.data?.data} />
    </div>
  );
};

export default page;
