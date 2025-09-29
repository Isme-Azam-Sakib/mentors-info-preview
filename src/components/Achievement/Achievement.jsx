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
  ];
  return (
    <div className="ic_container">
      <div className="block lg:flex my-10 bg-[#f9f9f9] p-10 shadow-md">
        <div className="relative mx-auto w-[90%]">
          <div className="overflow-hidden">
            <div className="flex">
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-2">
                  <IASBadge />
                </div>
                {achievementData?.map((item, index) => (
                  <div key={index} className="p-2">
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
