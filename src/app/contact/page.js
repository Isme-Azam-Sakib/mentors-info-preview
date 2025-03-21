import React, { Suspense } from "react";
import ContactPageClient from "@/components/Contact/ContactPageClient";

export default async function Page() {
  //get location
  const locationDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-branches`,
    {
      cache: "no-store",
    }
  );
  const locationData = await locationDataRes.json();

  console.log("Location Data: ", locationData);

  const dhakaBranches = locationData?.data?.["Other"];
  const otherBranches = locationData?.data?.["Our Other Branches"];
  const overseasBranches = locationData?.data?.["Overseas Office"];
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ContactPageClient
        dhakaBranches={dhakaBranches}
        otherBranches={otherBranches}
        overseasBranches={overseasBranches}
      />
    </Suspense>
  );
}
