import React from "react";
import BreadcrumbBanner from "@/components/Breadcrumb/BreadcrumbBanner";
import Countries from "@/components/StudyAbroad/LandingPage/Countries";
import { Suspense } from "react";

export const metadata = {
  title: `Study Abroad | Mentors'`,
  description: "Get one step closer to your study abroad dream with Mentors’",
  keywords: ["Study Abroad", "Mentors", "VISA Processing"],
};
function page() {
  return (
    <Suspense>
      <>
        <BreadcrumbBanner
          title="Get one step closer to your study abroad dream with Mentors’"
          image="/images/image_18.png"
        />
        <div className="ic_container">
          <Countries />
        </div>
      </>
    </Suspense>
  );
}

export default page;
