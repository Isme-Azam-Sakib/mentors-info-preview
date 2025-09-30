import React from "react";
import Image from "next/image";
import IASBadge from "../IASBadge";

export default function Achievement() {
  const achievementData = [
    {
      id: 1,
      image: "/images/achievement/british_council.png",
      alt: "British Council",
    },
    { id: 2, image: "/images/achievement/ged.png", alt: "GED" },
    { id: 3, image: "/images/achievement/PTE.png", alt: "PTE" },
    { id: 4, image: "/images/achievement/AIRC_LOGO.png", alt: "AIRC" },
  ];
  return (
    <div className="ic_container">
      <div className="block lg:flex my-10 bg-[#f9f9f9] px-2 py-10 shadow-md">
        <div className="relative mx-auto w-[90%]">
          <div className="overflow-hidden">
            <div className="flex">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <div>
                  <IASBadge />
                </div>
                {achievementData?.map((item, index) => (
                  <div key={index}>
                    <div>
                      <Image
                        src={item?.image || "/images/default.png"}
                        width={250}
                        height={150}
                        alt={item?.alt || "image"}
                        className="h-[150px] w-full object-contain px-4 py-3"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
