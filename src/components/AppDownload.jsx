"use client";
import React from "react";
import Image from "next/image";

const AppDownload = () => {
    return (
        <div className="ic_container overflow-visible">
            <div className="overflow-visible my-20">
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
                    <div className="relative rounded-[50px] sm:rounded-[40px] lg:rounded-[50px] overflow-visible shadow-lg">
                        <div className="absolute inset-0 rounded-[50px] sm:rounded-[40px] lg:rounded-[50px] overflow-hidden pointer-events-none z-0">
                            <div
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                    background: "linear-gradient(to right, #1a1a1a 0%, #4a1a2e 60%, #6b2a3d 90%,#4a1a2e 100%)",
                                }}
                            />
                            <div
                                className="absolute inset-0 pointer-events-none opacity-30"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.3' numOctaves='8' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.7'/%3E%3C/svg%3E")`,
                                    backgroundRepeat: "repeat",
                                    backgroundSize: "200px 200px",
                                }}
                            />
                        </div>

                        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-end lg:items-center p-6 sm:p-8 md:p-10 lg:p-12 min-h-[200px] lg:min-h-[400px] overflow-visible z-10">
                            <div className="order-1 lg:order-1 z-10 flex flex-col items-center lg:items-start text-left space-y-6 sm:space-y-8">
                                <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
                                    Get Our Free App
                                </h2>
                                <p className="text-sm sm:text-base md:text-lg text-white/80 leading-relaxed max-w-lg">
                                    Download our free app on your phone and get access to all the benefits of this course and unlock learning on the go.
                                </p>

                                <div className="flex flex-row gap-1 mt-4">
                                    <a
                                        href="https://play.google.com/store/apps/details?id=com.mentors.learningStudyAbroad&hl=en"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex flex-col items-center sm:items-start hover:opacity-90 transition-opacity"
                                    >
                                        <div className="relative w-[140px] sm:w-[160px] md:w-[180px] h-[140px] sm:h-[160px] md:h-[180px] mb-3 cursor-pointer">
                                            <Image
                                                src="/images/CTA/qr-android.png"
                                                alt="Google Play QR Code"
                                                fill
                                                className="object-contain rounded-lg"
                                            />
                                        </div>
                                    </a>

                                    <a
                                        href="https://apps.apple.com/us/app/mentors/id6740511256"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex flex-col items-center sm:items-start hover:opacity-90 transition-opacity"
                                    >
                                        <div className="relative w-[140px] sm:w-[160px] md:w-[180px] h-[140px] sm:h-[160px] md:h-[180px] mb-3 cursor-pointer">
                                            <Image
                                                src="/images/CTA/qr-apple.png"
                                                alt="App Store QR Code"
                                                fill
                                                className="object-contain rounded-lg"
                                            />
                                        </div>
                                    </a>
                                </div>
                            </div>

                            <div className="order-2 lg:order-2 relative flex items-end justify-center lg:justify-end lg:absolute lg:right-0 lg:bottom-0 lg:w-[50%] xl:w-[48%] overflow-visible z-20 h-[400px] sm:h-[450px] md:h-[500px] lg:h-[calc(100%+6rem)] lg:-top-24 md:-bottom-10 sm:-bottom-8 -bottom-6">
                                <div className="relative w-full max-w-md lg:max-w-none h-full flex items-end overflow-visible">
                                    <div className="relative w-full h-full overflow-visible lg:right-8 z-10 flex items-end">
                                        <Image
                                            src="/images/CTA/iphone.png"
                                            alt="Mentors' App Preview"
                                            fill
                                            className="object-contain object-bottom"
                                            priority
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 48vw"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppDownload;
