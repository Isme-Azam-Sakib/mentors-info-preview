"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLeadCollectModal } from "@/contexts/LeadCollectModalContext";
import SvgIcon from "../SvgIcon";

export default function Benefits({ benefitsData }) {
    const pathname = usePathname();
    const { openModal } = useLeadCollectModal();
    if (!benefitsData || !benefitsData.is_active || !benefitsData.data) {
        return null;
    }

    const { title, subtitle, statistics } = benefitsData.data || {};
    const activeStatistics = statistics
        ?.filter((stat) => stat.is_active)
        .sort((a, b) => (a.order || 0) - (b.order || 0));

    if (!title || !activeStatistics || activeStatistics.length === 0) {
        return null;
    }

    const buildingIcon = (
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
    );

    const renderIcon = (iconUrl, alt, sizeClass = "w-5 h-5 text-gray-400") => {
        if (!iconUrl) {
            return (
                <div className={sizeClass}>
                    {buildingIcon}
                </div>
            );
        }

        return (
            <SvgIcon
                src={iconUrl}
                alt={alt}
                className={sizeClass}
            />
        );
    };

    const handleApplyOnline = (e) => {
        e.preventDefault();
        const modalConfig = {
            title: "Apply Online",
            pages: [
                {
                    id: "page1",
                    headerText: "Enter your phone number",
                    fields: [
                        { name: "phone", label: "Phone Number", type: "tel", required: true }
                    ],
                    showBack: false,
                    nextButton: { text: "Next", icon: ">" }
                },
                {
                    id: "page2",
                    headerText: "What should we call you?",
                    fields: [
                        { name: "fullName", label: "Full Name", type: "text", required: true },
                        { name: "email", label: "Email", type: "email", required: false }
                    ],
                    showBack: true,
                    backButton: { text: "Back", icon: "<" },
                    nextButton: { text: "Next", icon: ">" }
                },
                {
                    id: "page3",
                    headerText: "You're almost done...",
                    fields: [
                        { name: "interestedCourse", label: "Interested Course", type: "text", required: true }
                    ],
                    showBack: true,
                    backButton: { text: "Back", icon: "<" },
                    nextButton: { text: "Next", icon: ">" }
                }
            ],
            submitPage: {
                headerText: "We'll reach out to you soon!",
                submitButton: { text: "Submit", icon: "paper-plane" },
                additionalLink: { text: "Explore Free Courses", url: "https://mentorslearning.com", icon: "compass" },
                hideDownloadButton: true
            }
        };

        openModal(
            {
                modalConfig,
                apiEndpoint: "/api/lead-collect",
                downloadUrl: "#",
                buttonText: "Download Now"
            },
            {
                sourcePage: pathname || "/",
                buttonText: "Apply Online",
                ctaId: "benefits_apply_online"
            }
        );
    };

    const handleFreeCourses = (e) => {
        e.preventDefault();
        const modalConfig = {
            title: "Free Courses",
            pages: [
                {
                    id: "page1",
                    headerText: "Enter your phone number",
                    fields: [
                        { name: "phone", label: "Phone Number", type: "tel", required: true }
                    ],
                    showBack: false,
                    nextButton: { text: "Next", icon: ">" }
                },
                {
                    id: "page2",
                    headerText: "What should we call you?",
                    fields: [
                        { name: "fullName", label: "Full Name", type: "text", required: true },
                        { name: "email", label: "Email", type: "email", required: false }
                    ],
                    showBack: true,
                    backButton: { text: "Back", icon: "<" },
                    nextButton: { text: "Next", icon: ">" }
                },
                {
                    id: "page3",
                    headerText: "You're almost done...",
                    fields: [
                        { name: "interestedCourse", label: "Interested Course", type: "text", required: true }
                    ],
                    showBack: true,
                    backButton: { text: "Back", icon: "<" },
                    nextButton: { text: "Next", icon: ">" }
                }
            ],
            submitPage: {
                headerText: "We'll reach out to you soon!",
                submitButton: { text: "Submit", icon: "paper-plane" },
                redirectAfterSubmit: {
                    url: "https://mentorslearning.com",
                    target: "_blank",
                    delay: 2000,
                    message: "Redirecting you to free courses..."
                }
            }
        };

        openModal(
            {
                modalConfig,
                apiEndpoint: "/api/lead-collect",
                downloadUrl: "#",
                buttonText: "Download Now"
            },
            {
                sourcePage: pathname || "/",
                buttonText: "Free Courses",
                ctaId: "benefits_free_courses"
            }
        );
    };

    return (
        <div className="w-full py-8 sm:py-12 md:py-16 lg:py-10">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
                    {/* left col */}
                    <div className="bg-bgsecondary rounded-[30px] sm:rounded-[40px] p-6 sm:p-8 md:p-10 lg:p-12">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-headingcolor mb-3 sm:mb-4">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
                                {subtitle}
                            </p>
                        )}

                        <div className="mb-6 sm:mb-8">
                            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-4 sm:mb-5 md:mb-6">
                                {activeStatistics.slice(0, 2).map((stat, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-[20px] p-4 sm:p-5 md:px-6 md:py-10 hover:border-accent transition-all duration-300 border border-gray-200 relative"
                                    >
                                        <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                                            {renderIcon(stat.icon, stat.title, "w-6 h-6")}
                                        </div>
                                        <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-headingcolor mb-2">
                                            {stat.stats_number}
                                        </div>
                                        <div className="text-sm sm:text-base md:text-lg text-headingcolor">
                                            {stat.title}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {activeStatistics[2] && (
                                <div className="bg-white rounded-[20px] p-4 sm:p-5 md:px-6 md:py-10 hover:border-accent transition-all duration-300 border border-gray-200 relative">
                                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 ">
                                        {renderIcon(activeStatistics[2].icon, activeStatistics[2].title, "w-6 h-6")}
                                    </div>  
                                    <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-headingcolor mb-2">
                                        {activeStatistics[2].stats_number}
                                    </div>
                                    <div className="text-sm sm:text-base md:text-lg text-headingcolor">
                                        {activeStatistics[2].title}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                            <button
                                onClick={handleApplyOnline}
                                className="flex-1 bg-accent text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-[50px] text-sm sm:text-base font-medium hover:opacity-90 transition-opacity"
                                style={{
                                    // animationName: 'pulseAccentShadow',
                                    animationDuration: '3s',
                                    animationTimingFunction: 'ease-in-out',
                                    animationIterationCount: 'infinite',
                                    boxShadow: '0 2px 12px rgba(215, 25, 33, 0.4)'
                                }}>
                                Apply Online
                            </button>
                            <button
                                onClick={handleFreeCourses}
                                className="flex-1 bg-accent text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-[50px] text-sm sm:text-base font-medium hover:opacity-90 transition-opacity"
                                style={{
                                    // animationName: 'pulseAccentShadow',
                                    animationDuration: '3s',
                                    animationTimingFunction: 'ease-in-out',
                                    animationIterationCount: 'infinite',
                                    boxShadow: '0 2px 12px rgba(215, 25, 33, 0.4)'
                                }}>
                                Free Courses
                            </button>
                        </div>
                    </div>

                    {/* right col */}
                    <div className="flex flex-col">
                        <div className="relative w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] mb-0">
                            <Image
                                src="/images/CTA/iphone2.png"
                                alt="Mentors' App Preview"
                                fill
                                className="object-contain object-bottom"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>

                        <div className="relative rounded-[30px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden">
                            <div className="absolute inset-0 pointer-events-none z-0">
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

                            <div className="relative z-10 p-6 sm:p-8 md:p-4">
                                <div className="grid grid-cols-2 gap-6 lg:gap-8 items-center">
                                    <div className="flex flex-col space-y-4 sm:space-y-6">
                                        <h2 className="font-extrabold text-md sm:text-xl md:text-2xl lg:text-3xl text-white leading-tight">
                                            Get Our Free App
                                        </h2>
                                        <p className="text-xs sm:text-sm md:text-md text-white/80 leading-tight max-w-lg">
                                            Download our free app on your phone and get access to all the benefits of this course and unlock learning on the go.
                                        </p>
                                    </div>

                                    <div className="flex flex-row gap-4 justify-center lg:justify-end">
                                        <Link
                                            href="https://play.google.com/store/apps/details?id=com.mentors.learningStudyAbroad&hl=en"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="relative w-[140px] sm:w-[160px] md:w-[180px] h-[140px] sm:h-[160px] md:h-[180px] hover:opacity-90 transition-opacity"
                                        >
                                            <Image
                                                src="/images/CTA/qr-android.png"
                                                alt="Google Play QR Code"
                                                fill
                                                className="object-contain"
                                            />
                                        </Link>
                                        <Link
                                            href="https://apps.apple.com/us/app/mentors/id6740511256"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="relative w-[140px] sm:w-[160px] md:w-[180px] h-[140px] sm:h-[160px] md:h-[180px] hover:opacity-90 transition-opacity"
                                        >
                                            <Image
                                                src="/images/CTA/qr-apple.png"
                                                alt="App Store QR Code"
                                                fill
                                                className="object-contain"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
