import React from "react";
import BreadcrumbBanner from "@/components/InnerBreadcrumb/BreadcrumbBanner";
import styles from "../../components/Edu/EducationHeroSection/EducationHeroSection.module.css";
import Link from "next/link";
import { FaHome, FaWpforms } from "react-icons/fa";

const page = () => {
  const bannerImage = "/images/breadcrumb_banner/website_kids_english.jpg";
  const title = "Junior Kid Fest 2025";
  const subTitle = "Join Biggest Kids Festival of the Year!";
  const description =
    "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi doloribus quasi, perferendis nobis totam iure quidem blanditiis corrupti ab, nisi quae suscipit mollitia obcaecati, in placeat accusamus debitis illo vitae.";
  return (
    <>
      <BreadcrumbBanner image={bannerImage} />
      <div className="my-5">
        <div className={styles.education_top}>
          <div className={styles.left}>
            <h1 className="fs_40">{title}</h1>
            <p className="fs_18">{description}</p>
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
              href="/"
              className=" px-5 flex justify-center items-center py-3 text-sm font-medium leading-5 shadow-2xl text-white transition-all duration-400 border border-transparent rounded-lg focus:outline-none bg-rose-600 hover:bg-green-600"
            >
              <FaWpforms className="text-2xl mx-2" /> Join/Register Now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
