import React from "react";
import PartnerDetails from "../../components/Partner/PartnerDetails";
import TitleHeader from "@/components/TitleHeader";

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
      <div className="ic_container">
        <TitleHeader title="Our Partners" image={"/images/handshake.svg"} />
        <PartnerDetails />
      </div>
    </>
  );
}

export default page;
