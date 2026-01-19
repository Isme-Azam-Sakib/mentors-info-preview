"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import IASBadge from "./IASBadge";
import { partnerData } from "./Data/partner/partner";

export default function Accreditations() {
    const achievementData = [
        {
            id: 1,
            image: "/images/achievement/british_council.png",
            alt: "British Council",
        },
        { id: 2, image: "/images/achievement/ged.png", alt: "GED" },
        { id: 3, image: "/images/achievement/PTE.png", alt: "Pearson" },
        { id: 4, image: "/images/achievement/AIRC_LOGO.png", alt: "AIRC" },
    ];

    const allPartners = partnerData.slice(0, 4);

    const accreditationItems = [
        { id: "icef", isBadge: true },
        ...achievementData,
    ].slice(0, 4);

    return (
        <div className="ic_container">
            <div className="px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10 my-6 sm:my-8 md:my-10">
                <h2 className="font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-4 sm:mb-6 md:mb-8 text-black">
                    Our Accreditations & Partners
                </h2>
                <div className="space-y-4 sm:space-y-5 md:space-y-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                        {accreditationItems.map((item, index) => (
                            <div
                                key={item.id || index}
                                className="bg-white rounded-[30px] sm:rounded-[35px] md:rounded-[40px] transition-all duration-300 hover:shadow-xl p-3 sm:p-4 flex items-center justify-center h-[120px] sm:h-[130px] md:h-[150px]"
                            >
                                {item.isBadge ? (
                                    <IASBadge />
                                ) : item.image ? (
                                    <Image
                                        src={item.image || "/images/default.png"}
                                        width={250}
                                        height={150}
                                        alt={item.alt || "Logo"}
                                        className="h-full w-auto object-contain"
                                    />
                                ) : null}
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                        {allPartners.map((partner) => (
                            <div
                                key={partner.id}
                                className="bg-white rounded-[30px] sm:rounded-[35px] md:rounded-[40px] transition-all duration-300 hover:shadow-xl p-3 sm:p-4 flex items-center justify-center h-[120px] sm:h-[130px] md:h-[150px]"
                            >
                                <Image
                                    src={partner.image || "/images/default.png"}
                                    width={250}
                                    height={150}
                                    alt={partner.title || "Partner Logo"}
                                    className="h-full w-auto object-contain"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center mt-4 sm:mt-5 md:mt-6">
                        <Link href="/partner">
                            <button className="group bg-transparent border border-headingcolor text-headingcolor font-medium text-sm sm:text-base px-5 sm:px-6 md:px-8 py-2 sm:py-2 md:py-3 rounded-[50px] hover:bg-black hover:border-black hover:text-white hover:pr-10 sm:hover:pr-12 md:hover:pr-14 transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2">
                                <span>View All</span>
                                <i className="fi fi-rr-arrow-small-right text-xl sm:text-2xl md:text-3xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[30px] sm:group-hover:max-w-[36px] md:group-hover:max-w-[42px] transform translate-x-[10px] group-hover:translate-x-5 transition-all duration-300 overflow-hidden"></i>
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
