"use client";

import React from "react";
import StudyAbroadHeroSection from "./StudyAbroad/StudyAbroadHeroSection/StudyAbroadHeroSection";
import BreadcrumbBanner from "./Breadcrumb/BreadcrumbBanner";
import Pattern from "./StudyAbroad/StudyAbroadVerticalScrollClass/Pattern";
import { redirect } from "next/navigation";

function GeneralCountryPage({ countryDetails }) {
  const {
    title,
    bannerImage,
    heroTitle,
    heroDescription,
    heroTitle_image,
    generalInformation,
    partnerInstitutes,
    scholarships,
    scholarshipIntroduction,
    visaProcessing,
    admission,
  } = countryDetails;

  if (!countryDetails) {
    return redirect("/404");
  }

  return (
    <>
      <BreadcrumbBanner title={title} image={bannerImage} />
      <div className="ic_container">
        <StudyAbroadHeroSection
          title={heroTitle}
          description={heroDescription}
          image1={heroTitle_image}
        />
        <Pattern
          generalInformation={generalInformation}
          partnerInstitutes={partnerInstitutes}
          scholarships={scholarships}
          scholarshipIntroduction={scholarshipIntroduction}
          visaProcessing={visaProcessing}
          admission={admission}
        />
      </div>
    </>
  );
}

export default GeneralCountryPage;
