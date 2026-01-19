import React from "react";
import TitleHeader from "@/components/TitleHeader";
import { privacyPolicyData } from "@/components/Data/privacyPolicy";

export const metadata = {
  title: "Privacy Policy || Mentors' Information Site",
  description: "Privacy Policy - Learn how MENTORS' uses and protects your information",
  keywords: [
    "Mentors'",
    "Privacy Policy",
    "Data Protection",
    "Privacy",
    "Mentors' Learning",
  ],
};

const PrivacyPolicyPage = () => {
  const { introduction, informationWeCollect, howWeUseData, cookiesAndTracking, thirdPartySharing, yourRights } = privacyPolicyData;

  return (
    <>
      <TitleHeader title="Privacy Policy" />
      
      <div className="min-h-screen py-10 md:py-16">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
        <div className="prose prose-lg max-w-none">
          {/* Section 1: Introduction */}
          <section className="mb-12 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                01
              </span>
              <h2 className="text-2xl font-bold text-gray-900">
                {introduction.title}
              </h2>
            </div>
            <div className="space-y-4">
              {introduction.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <hr className="max-w-4xl mx-auto border-gray-300 my-12" />

          {/* Section 2: Information We Collect */}
          <section className="mb-12 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                02
              </span>
              <h2 className="text-2xl font-bold text-gray-900">
                {informationWeCollect.title}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              {informationWeCollect.introText}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {informationWeCollect.categories.map((category, index) => (
                <div
                  key={index}
                  className="p-5 rounded-[30px] border border-gray-200 bg-white shadow-sm"
                >
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <i className="fi fi-bs-shield-check"></i>
                    {category.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="max-w-4xl mx-auto border-gray-300 my-12" />

          {/* Section 3: How We Use Your Data */}
          <section className="mb-12 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                03
              </span>
              <h2 className="text-2xl font-bold text-gray-900">
                {howWeUseData.title}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              {howWeUseData.introText}
            </p>
            <ul className="space-y-3">
              {howWeUseData.uses.map((use, index) => (
                <li key={index} className="flex gap-3 items-start text-gray-700">
                  <span className="text-black mt-1">✓</span>
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </section>

          <hr className="max-w-4xl mx-auto border-gray-300 my-12" />

          {/* Section 4: Cookies & Tracking */}
          <section className="mb-12 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                04
              </span>
              <h2 className="text-2xl font-bold text-gray-900">
                {cookiesAndTracking.title}
              </h2>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-2 text-gray-900">
                {cookiesAndTracking.cookiePolicyTitle}
              </h4>
              <p className="text-gray-700 leading-relaxed">
                {cookiesAndTracking.description}
              </p>
            </div>
          </section>

          <hr className="max-w-4xl mx-auto border-gray-300 my-12" />

          {/* Section 5: Third-Party Sharing */}
          <section className="mb-12 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                05
              </span>
              <h2 className="text-2xl font-bold text-gray-900">
                {thirdPartySharing.title}
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              {thirdPartySharing.description}
            </p>
          </section>

          {/* Section 6: Your Rights */}
          <section className="mb-12 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                06
              </span>
              <h2 className="text-2xl font-bold text-gray-900">
                {yourRights.title}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {yourRights.rights.map((right, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <h4 className="font-bold text-gray-900">{right.title}</h4>
                  <p className="text-sm text-gray-600">{right.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;

