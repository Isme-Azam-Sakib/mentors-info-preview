import React from "react";
import BreadcrumbBanner from "@/components/InnerBreadcrumb/BreadcrumbBanner";
import styles from "../../components/Edu/EducationHeroSection/EducationHeroSection.module.css";
import Link from "next/link";
import { FaHome, FaWpforms } from "react-icons/fa";

const page = () => {
  const bannerImage = "/images/breadcrumb_banner/website_kids_english.jpg";
  const title = "Mentors' Kids' Fest";
  const subTitle = "Join Biggest Kids Festival of the Year!";
  const description = "";
  return (
    <>
      <BreadcrumbBanner image={bannerImage} />
      <div className="my-5">
        <div className={styles.education_top}>
          <div className={styles.left}>
            <h1 className="fs_40">{title}</h1>
            <p className="fs_18">
              A fun-filled day will be held for kids, featuring a Spelling Bee
              competition, Abacus Olympiad, vocabulary games, write-up contest,
              exciting games and activities, experience zones, a parenting
              session, puppet show, graduation ceremony, and a special celebrity
              appearance. <br /> <br />
              Join the Mentors&apos; Kids&apos; Fest at our Mirpur Branch on 9
              January 2026 (Friday).
              <br />
              <br />
              Ensure your child’s participation! Register now!
            </p>
          </div>
          <div className={styles.right}>
            <img src={bannerImage} alt="Image 1" className={styles.image1} />
          </div>
        </div>
        <div className="w-full my-10">
          <p className="text-center text-2xl md:text-3xl font-light leading-normal mb-8">
            Join Now
          </p>
          <div className="flex justify-center items-center">
            <Link
              href="https://forms.gle/gR6hqmiT4ytsTaYk8"
              target="_blank"
              className=" px-5 flex justify-center items-center py-3 text-sm font-medium leading-5 shadow-2xl text-white transition-all duration-400 border border-transparent rounded-lg focus:outline-none bg-rose-600 hover:bg-green-600"
            >
              <FaWpforms className="text-2xl mx-2" /> Register Now!
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
