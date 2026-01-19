import React from "react";
import TitleHeader from "@/components/TitleHeader";
import ContactPageClient from "./ContactPageClient";

export const metadata = {
  title: "Contact Us || Mentors' Information Site",
  description: "Get in touch with Mentors' - Contact us for admissions, courses, and more",
  keywords: [
    "Mentors'",
    "Contact",
    "Contact Us",
    "Mentors' Learning",
    "Admissions",
  ],
};

export default async function ContactPage() {
  const footerDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-footer-menus`,
    {
      cache: "no-store",
    }
  );
  const footerData = await footerDataRes.json();

  const locationDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-branches`,
    {
      cache: "no-store",
    }
  );
  const locationData = await locationDataRes.json();

  const dhakaBranches = locationData?.data?.["Other"];
  const otherBranches = locationData?.data?.["Our Other Branches"];
  const overseasBranches = locationData?.data?.["Overseas Office"];

  return (
    <>
      <TitleHeader title="Contact Us" />
      <ContactPageClient 
        socialData={footerData?.data?.social_links}
        dhakaBranches={dhakaBranches}
        otherBranches={otherBranches}
        overseasBranches={overseasBranches}
      />
    </>
  );
}
