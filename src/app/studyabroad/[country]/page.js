import React, { Suspense } from "react";
import GeneralCountryPageWrapper from "@/components/GeneralCountryPageWrapper";

// Import country-specific details
import { usaDetails } from "@/components/Data/usa";
import { ukDetails } from "@/components/Data/uk";
// import { uaeDetails } from "@/components/Data/uae";
import { canadaDetails } from "@/components/Data/canada";
import { australiaDetails } from "@/components/Data/australia";
import { malaysiaDetails } from "@/components/Data/malaysia";
import { japanDetails } from "@/components/Data/japan";
import { newzealandDetails } from "@/components/Data/newzealand";
import { swedenDetails } from "@/components/Data/sweden";
import { denmarkDetails } from "@/components/Data/denmark";
import { irelandDetails } from "@/components/Data/ireland";
import { redirect } from "next/navigation";

const countryPages = {
  usa: usaDetails,
  uk: ukDetails,
  malaysia: malaysiaDetails,
  canada: canadaDetails,
  // uae: uaeDetails,
  australia: australiaDetails,
  japan: japanDetails,
  newzealand: newzealandDetails,
  sweden: swedenDetails,
  denmark: denmarkDetails,
  ireland: irelandDetails,
};

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { country } = resolvedParams;

  const countryDetails = countryPages[country] || null;
  return {
    title: `${countryDetails.title} | Mentors'`,
    description: countryDetails?.heroDescription,
    keywords: [countryDetails?.title, "Mentors", "Study Abroad"],
  };
}

export async function generateStaticParams() {
  return Object.keys(countryPages).map((country) => ({
    country,
  }));
}

export default async function CountryPage({ params }) {
  // Await params to ensure it is resolved before destructuring
  const resolvedParams = await params;
  const { country } = resolvedParams;

  const countryDetails = countryPages[country] || null;

  if (!countryDetails) {
    return redirect("/404");
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GeneralCountryPageWrapper countryDetails={countryDetails} />
    </Suspense>
  );
}
