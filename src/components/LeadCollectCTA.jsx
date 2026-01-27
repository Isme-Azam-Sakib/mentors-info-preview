"use client";
import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLeadCollectModal } from "@/contexts/LeadCollectModalContext";

const LeadCollectCTA = ({
  freeMaterialsData,
  heading,
  subtitle,
  buttonText = "Download Now",
  downloadUrl,
  backgroundImage,
  apiEndpoint = "/api/lead-collect",
  modalConfig = {
    title: "Get Free Materials",
    pages: [
      {
        id: "page1",
        headerText: "Enter your phone number",
        fields: [
          { name: "phone", label: "Phone Number", type: "tel", required: true }
        ],
        showBack: false,
        nextButton: { text: "Next", icon: ">" }
      }
    ],
    submitPage: {
      headerText: "We'll reach out to you soon!",
      submitButton: { text: "Submit", icon: "paper-plane" }
    }
  },
  trackingData
}) => {
  const { openModal } = useLeadCollectModal();
  const pathname = usePathname();

  const data = freeMaterialsData?.data || {};
  const finalHeading = heading || data.title || "Get Free Materials To Ace In IELTS";
  const finalSubtitle = subtitle || data.subtitle || "Download free IELTS materials";
  const finalDownloadUrl = downloadUrl || data.link || "#";
  const finalBackgroundImage = backgroundImage || data.image || "/images/CTA/cta1.jpg";

  const finalTrackingData = {
    sourcePage: pathname || "home",
    buttonText: buttonText || "Download Now",
    ctaId: "free_materials_cta",
    ...trackingData
  };

  const handleOpenModal = (e) => {
    e.preventDefault();
    openModal(
      {
        modalConfig,
        apiEndpoint,
        downloadUrl: finalDownloadUrl,
        buttonText
      },
      finalTrackingData
    );
  };

  return (
    <>
      <div className="ic_container overflow-visible">
        <div className="overflow-visible">
          <div className="relative max-w-7xl mx-auto overflow-visible">
            <div className="relative rounded-[50px] overflow-hidden shadow-lg">
              <div className="absolute inset-0 z-0">
                <Image
                  src={finalBackgroundImage}
                  alt="CTA Background"
                  fill
                  className="object-cover"
                // style={{ filter: 'blur(4px)' }}
                />
              </div>

              <div
                className="absolute inset-0 z-[1]"
                style={{ backgroundColor: 'rgba(34, 34, 34, 0.82)' }}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-4 lg:gap-6 items-center p-4 sm:p-6 md:p-8 lg:p-10 min-h-[200px] sm:min-h-[220px] md:min-h-[250px]">
                <div className="flex flex-col items-center lg:items-start text-left space-y-2 sm:space-y-3 md:space-y-4">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                    {finalHeading}
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed">
                    {finalSubtitle}
                  </p>
                </div>

                <div className="flex items-center justify-center lg:justify-end">
                  <button
                    onClick={handleOpenModal}
                    className="group bg-transparent border-2 border-white text-white font-medium text-sm sm:text-base md:text-lg px-6 sm:px-8 md:px-10 py-2 sm:py-4 md:py-4 lg:py-4 rounded-full hover:bg-white hover:text-gray-900 hover:pr-12 sm:hover:pr-14 md:hover:pr-16 transition-all duration-300 flex items-center justify-center gap-3 backdrop-blur-[4px]"
                  >
                    <span>{buttonText}</span>
                    <i className="fi fi-rr-cloud-download text-xl sm:text-2xl md:text-3xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[30px] sm:group-hover:max-w-[36px] md:group-hover:max-w-[42px] transform translate-x-[10px] group-hover:translate-x-5 transition-all duration-300 overflow-hidden"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LeadCollectCTA;
