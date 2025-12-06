import React from "react";
import BreadcrumbBanner from "@/components/InnerBreadcrumb/BreadcrumbBanner";
import styles from "../../components/Edu/EducationHeroSection/EducationHeroSection.module.css";
import Link from "next/link";
import { FaHome, FaWpforms } from "react-icons/fa";
import Image from "next/image";

export const metadata = {
  title: "Mentors' Kids' Fest || Mentors' Information Site",
  description: "Your one-stop solution for all educational needs",
  keywords: [
    "Mentors’",
    "Ababcus",
    "Kids' English",
    "Kids' Online Learning",
    "Junior Kids' Online",
    "Study abroad",
    "Education",
    "Mentors’ Learning",
  ],
};
const page = () => {
  const bannerImage = "/images/breadcrumb_banner/website_kids_english.jpg";
  const sectionImage = "/images/fest/kids_fest.png";
  const title = "Mentors' Kids' Fest";
  const subTitle = "Join Biggest Kids Festival of the Year!";
  const description = "";
  return (
    <>
      <style>
        {`
      @keyframes floatUp {
        0% { transform: translateY(0) scale(1); opacity: 0.7; }
        50% { transform: translateY(-20px) scale(1.05); opacity: 1; }
        100% { transform: translateY(0) scale(1); opacity: 0.7; }
      }
    `}
      </style>

      <BreadcrumbBanner image={bannerImage} />

      <div className="relative my-14 px-10 md:px-0">
        {/* Floating bubble decorations */}
        <div className="absolute -top-2 left-6 lg:left-20 w-10 h-10 bg-pink-300 rounded-full opacity-60 animate-[floatUp_4s_ease-in-out_infinite] z-30"></div>
        <div className="absolute -top-2 right-6 lg:right-20 w-14 h-14 bg-blue-300 rounded-full opacity-60 animate-[floatUp_5s_ease-in-out_infinite] z-30"></div>
        <div className="absolute bottom-20 left-10 w-8 h-8 bg-yellow-300 rounded-full opacity-60 animate-[floatUp_3.5s_ease-in-out_infinite]"></div>

        {/* Main card */}
        <div
          className="flex flex-col md:flex-row items-center gap-10 
      bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 
       p-8 md:p-12 border border-pink-100
      relative overflow-hidden mt-5"
        >
          {/* Left */}
          <div className="flex-1 relative z-10 px-10">
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary mb-4 leading-snug">
              {title}
            </h1>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed font-medium">
              A fun-filled day will be held for kids, featuring a Spelling Bee
              competition, Abacus Olympiad, vocabulary games, write-up contest,
              exciting games and activities, experience zones, a parenting
              session, puppet show, graduation ceremony, and a special celebrity
              appearance.
              <br />
              <br />
              Join the Mentors&apos; Kids&apos; Fest at our Mirpur Branch on 9
              January 2026 (Friday).
              <br />
              <br />
              Ensure your child’s participation! Register now!
            </p>
          </div>

          {/* Right */}
          <div className="flex-1 flex justify-center relative z-10 px-10">
            <Image
              width={300}
              height={250}
              src={sectionImage}
              alt="Event Banner"
              className="rounded-2xl w-80 max-w-lg object-cover 
          transition-all duration-500 hover:scale-110 hover:rotate-3"
            />
          </div>

          {/* Decorative shapes inside card */}
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-purple-200 rounded-full opacity-30 blur-xl"></div>
          <div className="absolute -top-10 right-0 w-32 h-32 bg-pink-200 rounded-full opacity-30 blur-xl"></div>
        </div>

        {/* Join Section */}
        <div className="w-full mt-16">
          <p
            className="text-center text-3xl md:text-4xl font-extrabold 
        tracking-wide text-red2 mb-10 drop-shadow"
          >
            To Explore more 🎉
          </p>

          <div className="flex justify-center">
            <Link
              href="https://forms.gle/gR6hqmiT4ytsTaYk8"
              target="_blank"
              className="px-8 py-4 flex items-center gap-2 text-lg font-semibold 
          bg-gradient-to-r from-primary to-red2 
          text-white rounded-2xl shadow-xl transition-all duration-300 
          hover:shadow-2xl hover:scale-105 active:scale-95"
            >
              <FaWpforms className="text-2xl" />
              Register Now!
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
