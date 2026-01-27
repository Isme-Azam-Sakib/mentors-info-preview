import React from "react";
import TitleHeader from "@/components/TitleHeader";
import AboutUs from "../../components/Footer/AboutUs/AboutUs";
import Testimony from "@/components/Testimony";
import SvgIcon from "@/components/SvgIcon";

const Page = async () => {
  const pagesDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-page-details/home`,
    {
      cache: "no-store",
    }
  );
  const pagesData = await pagesDataRes.json();

  const pageContent = pagesData?.data?.page_contents;

  //testimonial data
  const testimonialData = pageContent?.find(
    (content) => content?.module_name === "say_about_us"
  );

  return (
    <>
      <TitleHeader title="About Us" />

      <div className="ic_container py-16 md:py-24">

        {/* Journey mission and vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column: Journey */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              Our Journey
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-base md:text-lg">
              Mentors&apos; is the most reputed educational institution and admission
              consulting house dedicated to preparing students in their
              admissions, standardized tests, and academic studies. We are a
              student-focused institution that offers a vibrant and inspirational
              learning environment. Our Study Abroad services include free
              counseling, application, admission, scholarship assistance, and visa
              processing services to students aspiring to study overseas.
            </p>
            <p className="text-gray-600 mb-12 leading-relaxed text-base md:text-lg">
              We recruit students for more than 150 educational institutes from
              the USA, UK, Canada, Australia, and New Zealand.
            </p>

            <div className="flex gap-16 md:gap-24">
              <div>
                <h3 className="text-5xl md:text-6xl font-extrabold text-[#222]">
                  #01
                </h3>
                <p className="text-gray-600 mt-3 text-lg leading-tight">
                  Education Service
                  <br />
                  in Bangladesh
                </p>
              </div>
              <div>
                <h3 className="text-5xl md:text-6xl font-extrabold text-[#222]">
                  30+
                </h3>
                <p className="text-gray-600 mt-3 text-lg leading-tight">
                  Years of
                  <br />
                  experience
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Mission & Vision */}
          <div className="relative border-l-[1px] border-dashed border-gray-300 ml-3 pl-8 md:pl-12 space-y-16 py-2">
            {/* Mission */}
            <div className="relative">
              {/* Dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-2 w-4 h-4 rounded-full bg-black ring-4 ring-white"></div>

              <h3 className="text-2xl font-bold text-black mb-4">Our Mission</h3>
              <p className="text-gray-600 mb-6 text-sm md:text-base">
                Mentors&apos; is the most reputed educational institution and admission
                consulting house dedicated to preparing students.
              </p>
              <ul className="space-y-3">
                {[
                  "Preparing students in their admissions, standardized tests, and academic studies.",
                  "Preparing students in their admissions, standardized tests.",
                  "Preparing students in their admissions, standardized tests.",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 items-start">
                    <i className="fi fi-rr-check-circle text-[#00C29F] text-lg mt-0.5 min-w-[18px]"></i>
                    <span className="text-gray-500 text-sm md:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision */}
            <div className="relative">
              {/* Dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-2 w-4 h-4 rounded-full bg-black ring-4 ring-white"></div>

              <h3 className="text-2xl font-bold text-black mb-4">Our Vision</h3>
              <p className="text-gray-600 mb-6 text-sm md:text-base">
                Dedicated to preparing students in their admissions, standardized
                tests, and academic studies.
              </p>
              <ul className="space-y-3">
                {[
                  "Preparing students in their admissions, standardized tests, and academic studies.",
                  "Preparing students in their admissions, standardized tests.",
                  "Preparing students in their admissions, standardized tests.",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 items-start">
                    <i className="fi fi-rr-check-circle text-[#00C29F] text-lg mt-0.5 min-w-[18px]"></i>
                    <span className="text-gray-500 text-sm md:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="py-20 md:py-24">
          <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-8 md:mb-12">
            Our Accomplishments
          </h2>

          <div className="bg-bgsecondary rounded-[30px] lg:rounded-[40px] xl:rounded-[50px] p-8 md:p-12 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              {/* Item 1 */}
              <div className="flex flex-col items-center justify-center p-4">
                <SvgIcon
                  src="/images/course_details/teacher.svg"
                  className="w-14 h-14 mb-4 hover:text-accent transition-colors duration-300"
                />
                <h3 className="text-4xl md:text-5xl font-bold text-black mb-2">
                  1254+
                </h3>
                <p className="text-gray-500 text-lg">Qualified Instructors</p>
              </div>

              {/* Item 2 */}
              <div className="flex flex-col items-center justify-center p-4">
                <SvgIcon
                  src="/images/course_details/branches.svg"
                  className="w-14 h-14 mb-4 hover:text-accent transition-colors duration-300"
                />
                <h3 className="text-4xl md:text-5xl font-bold text-black mb-2">
                  19
                </h3>
                <p className="text-gray-500 text-lg">Branches</p>
              </div>

              {/* Item 3 */}
              <div className="flex flex-col items-center justify-center p-4">
                <SvgIcon
                  src="/images/course_details/students.svg"
                  className="w-14 h-14 mb-4 hover:text-accent transition-colors duration-300"
                />
                <h3 className="text-4xl md:text-5xl font-bold text-black mb-2">
                  1.8M+
                </h3>
                <p className="text-gray-500 text-lg">Students Served</p>
              </div>
            </div>
          </div>
        </div>

        <Testimony testimonialData={testimonialData?.content} />
      </div>
    </>
  );
};

export default Page;
