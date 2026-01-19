import React from "react";
import TitleHeader from "@/components/TitleHeader";
import { rulesAndRegulationData } from "@/components/Data/rulesAndRegulation";

export const metadata = {
  title: "Rules & Regulations || Mentors' Information Site",
  description: "Rules & Regulations - Guidelines for maintaining integrity and professional standards",
  keywords: [
    "Mentors'",
    "Rules",
    "Regulations",
    "Terms",
    "Mentors' Learning",
  ],
};

const RulesAndRegulationsPage = () => {
  const {
    generalProvisions,
    userResponsibilities,
    intellectualProperty,
    paymentTerms,
    codeOfConduct,
  } = rulesAndRegulationData;

  return (
    <>
      <TitleHeader title="Rules & Regulations" />

      <div className="min-h-screen py-10 md:py-16">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6">
          <div className="prose prose-lg max-w-none">
            {/* Section 1: General Provisions */}
            <section className="mb-12 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                  01
                </span>
                <h2 className="text-2xl font-bold text-gray-900">
                  {generalProvisions.title}
                </h2>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                {generalProvisions.subtitle}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {generalProvisions.content}
              </p>
            </section>

            <hr className="max-w-4xl mx-auto border-gray-300 my-12" />

            {/* Section 2: User Responsibilities */}
            <section className="mb-12 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                  02
                </span>
                <h2 className="text-2xl font-bold text-gray-900">
                  {userResponsibilities.title}
                </h2>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                {userResponsibilities.subtitle}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {userResponsibilities.introText}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userResponsibilities.cards.map((card, index) => (
                  <div
                    key={index}
                    className="p-5 rounded-[30px] border border-gray-200 bg-white shadow-sm"
                  >
                    <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <i className="fi fi-rs-badge-check"></i>
                      {card.title}
                    </h3>
                    <ul className="space-y-2 text-sm">
                      {card.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-gray-600 list-disc list-inside">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <hr className="max-w-4xl mx-auto border-gray-300 my-12" />

            {/* Section 3: Intellectual Property */}
            <section className="mb-12 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                  03
                </span>
                <h2 className="text-2xl font-bold text-gray-900">
                  {intellectualProperty.title}
                </h2>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                {intellectualProperty.subtitle}
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                {intellectualProperty.content}
              </p>
              <div>
                <p className="text-gray-700 leading-relaxed">
                  <span className="font-bold text-gray-900">
                    {intellectualProperty.licenseTitle}
                  </span>{" "}
                  {intellectualProperty.licenseContent}
                </p>
              </div>
            </section>

            <hr className="max-w-4xl mx-auto border-gray-300 my-12" />

            {/* Section 4: Payment Terms */}
            <section className="mb-12 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                  04
                </span>
                <h2 className="text-2xl font-bold text-gray-900">
                  {paymentTerms.title}
                </h2>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                {paymentTerms.subtitle}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {paymentTerms.introText}
              </p>
              <div className="overflow-x-auto rounded-[30px] border border-gray-200">
                <table className="w-full text-sm text-left">
                  <thead className="text-sm text-black bg-var(--gray)">
                    <tr>
                      <th className="px-6 py-3 " scope="col">
                        Action
                      </th>
                      <th className="px-6 py-3  text-center" scope="col">
                        Timeframe
                      </th>
                      <th className="px-6 py-3  text-right" scope="col">
                        Refund Policy
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentTerms.tableData.map((row, index) => (
                      <tr
                        key={index}
                        className={`bg-white border-b ${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50"
                        }`}
                      >
                        <td className="px-6 py-4 font-bold text-gray-900">
                          {row.action}
                        </td>
                        <td className="px-6 py-4 text-center text-gray-700">
                          {row.timeframe}
                        </td>
                        <td
                          className={`px-6 py-4 text-right font-bold ${
                            row.refundType === "full"
                              ? "text-green-600"
                              : row.refundType === "none"
                              ? "text-red-500"
                              : "text-gray-700"
                          }`}
                        >
                          {row.refundPolicy}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <hr className="max-w-4xl mx-auto border-gray-300 my-12" />

            {/* Section 5: Code of Conduct */}
            <section className="mb-12 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm">
                  05
                </span>
                <h2 className="text-2xl font-bold text-gray-900">
                  {codeOfConduct.title}
                </h2>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                {codeOfConduct.subtitle}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {codeOfConduct.introText}
              </p>
              <div className="flex flex-col gap-3">
                {codeOfConduct.prohibitedActions.map((action, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <i className="fi fi-br-ban text-accent"></i>
                    <span className="text-gray-700">{action}</span>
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

export default RulesAndRegulationsPage;

