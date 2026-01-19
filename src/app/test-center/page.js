"use client";
import React from "react";
import { items } from "@/components/Data/testCenter";
import Image from "next/image";
import TitleHeader from "@/components/TitleHeader";

export default function TestCenterPage() {

  return (
    <div>
      <TitleHeader title="Test Center" />
      <div className="ic_container py-12">
        <div className="space-y-12">
          {items.map((testType) => (
            <div key={testType.key}>
              {/* <h2 className="text-3xl font-bold text-headingcolor mb-6">{testType.label} Test Centers</h2> */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {testType.children.map((center) => (
                  <div
                    key={center.key}
                    className="bg-white border border-border rounded-[40px] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden"
                  >
                    <div className="relative h-48 w-full">
                      <Image
                        src={center.imageLink}
                        alt={center.label}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-headingcolor mb-2">
                        {center.label}
                      </h3>
                      <p className="text-bodyText text-sm mb-3 line-clamp-2">
                        {center.address}
                      </p>
                      <div className="flex items-center gap-2 text-bodyText text-sm mb-2">
                        <i className="fi fi-sr-phone-call text-accent"></i>
                        <span className="line-clamp-1">{center.education}</span>
                      </div>
                      <div className="flex items-center gap-2 text-bodyText text-sm">
                        <i className="fi fi-sr-envelope text-accent"></i>
                        <span>{center.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}