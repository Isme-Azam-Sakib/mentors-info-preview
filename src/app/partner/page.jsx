import React from "react";
import BreadcrumbBanner from "@/components/Breadcrumb/BreadcrumbBanner";
import PartnerDetails from "../../components/Partner/PartnerDetails";

export const metadata = {
  title: `Partners | Mentors'`,
  description: "Mentors' Partners",
  keywords: [
    "Mentors’",
    "Partners",
    "IELTS",
    "PTE",
    "SAT",
    "MOCK",
    "Course Fee, Test Fee, Package Fee, Registration Fee",
  ],
};

function page() {
  return (
    <>
      <BreadcrumbBanner
        title="Our Partners"
        subTitle="Explore the amazing deals provided at mentors’"
        image={"/images/handshake.svg"}
      />
      <div className="ic_container">
        <PartnerDetails />
      </div>
    </>
  );
}

export default page;
