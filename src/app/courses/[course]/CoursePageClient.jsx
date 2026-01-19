"use client";

import TitleHeader from "@/components/TitleHeader";
import CourseOverview from "@/components/CourseDetails/CourseOverview";
import CourseContents from "@/components/CourseDetails/CourseContents";
import ImageSlider from "@/components/ImageSlider";
import WhyChooseUs from "@/components/CourseDetails/WhyChooseUs";
import LeadCollectCTA from "@/components/LeadCollectCTA";
import FreeCourses from "@/components/CourseDetails/FreeCourses";
import FAQSection from "@/components/CourseDetails/FAQSection";
import OnlineCourseCTA from "@/components/CourseDetails/OnlineCourseCTA";
import Benefits from "@/components/CourseDetails/Benefits";
import PackagePricing from "@/components/CourseDetails/PackagePricing";
import CourseSidebarMenu from "@/components/CourseDetails/CourseSidebarMenu";

const sectionIdMap = {
  overview: "overview",
  course_contents: "course-contents",
  why_choose_us: "why-choose-us",
  free_materials: "free-materials",
  benefits: "benefits",
  join_us: "join-us",
  faq: "faq",
  banners: "banners",
  packages_pricing: "packages-pricing",
  free_courses: "free-courses",
};

const menuConfig = {
  overview: { label: "Overview", iconClass: "fi fi-rr-info" },
  course_contents: { label: "Course Contents", iconClass: "fi fi-rr-list" },
  why_choose_us: { label: "Why Choose Us", iconClass: "fi fi-rr-star" },
  packages_pricing: { label: "Packages & Pricing", iconClass: "fi fi-br-tags" },
  free_courses: { label: "Free Courses", iconClass: "fi fi-br-lesson" },
  benefits: { label: "Benefits", iconClass: "fi fi-sr-gift-box-benefits" },
  faq: { label: "FAQ", iconClass: "fi fi-rs-comments-question" },
};

const hardcodedSectionsConfig = {
  packages_pricing: {
    order: 6,
    is_active: true,
  },
  free_courses: {
    order: 7,
    is_active: true,
  },
};

export default function CoursePageClient({ courseDetails, courseSlug }) {
  if (!courseDetails) {
    return <div className="min-h-screen flex items-center justify-center">Course not found</div>;
  }

  const sections = courseDetails?.data?.sections || {};
  const topBanner = sections.top_banner;
  const topBannerData = topBanner?.data;
  const title = topBannerData?.title || courseDetails?.data?.title || "Course";
  const image = topBannerData?.image || null;

  const backendSections = Object.entries(sections || {})
    .filter(([key, section]) => key !== "top_banner" && section?.is_active)
    .map(([key, section]) => [key, section]);

  const backendSectionKeys = new Set(backendSections.map(([key]) => key));

  const hardcodedSections = Object.entries(hardcodedSectionsConfig || {})
    .filter(([key, config]) => config?.is_active && !backendSectionKeys.has(key))
    .map(([key, config]) => [key, { order: config.order, is_active: true }]);

  const allSections = [...backendSections, ...hardcodedSections];
  const sortedSections = allSections.sort((a, b) => {
    const orderA = a[1]?.order ?? 0;
    const orderB = b[1]?.order ?? 0;
    return orderA - orderB;
  });

  const getBannerSlides = (banners) => {
    return banners?.items
      ?.filter((item) => item.is_active)
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((item) => ({
        image: item.image,
        responsive_image: item.responsive_image || null,
        link: item.link || null,
        title: item.title,
        alt: item.title,
      })) || [];
  };

  const menuSections = sortedSections
    .filter(([key]) => menuConfig[key] && sectionIdMap[key])
    .map(([key]) => ({
      id: sectionIdMap[key],
      label: menuConfig[key].label,
      iconClass: menuConfig[key].iconClass,
    }));

  const renderSection = (key, sectionData) => {
    if (!key) return null;
    
    const sectionId = sectionIdMap[key];
    if (!sectionId) return null;

    switch (key) {
      case "overview":
        return (
          <div key={key} id={sectionId}>
            <CourseOverview overviewData={sectionData} />
          </div>
        );

      case "course_contents":
        return (
          <div key={key} id={sectionId}>
            <CourseContents courseContentsData={sectionData} />
          </div>
        );

      case "banners":
        const bannerSlides = getBannerSlides(sectionData);
        if (bannerSlides.length === 0) return null;
        return (
          <div key={key} className="w-full py-8 sm:py-12 md:py-16 lg:py-10">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
              <ImageSlider slides={bannerSlides} />
            </div>
          </div>
        );

      case "why_choose_us":
        return (
          <div key={key} id={sectionId}>
            <WhyChooseUs whyChooseUsData={sectionData} />
          </div>
        );

      case "free_materials":
        return (
          <div key={key} id={sectionId} className="w-full py-8 sm:py-12 md:py-16 lg:py-10">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-2 xl:px-0">
              <LeadCollectCTA freeMaterialsData={sectionData} />
            </div>
          </div>
        );

      case "benefits":
        return (
          <div key={key} id={sectionId}>
            <Benefits benefitsData={sectionData} />
          </div>
        );

      case "join_us":
        return <OnlineCourseCTA key={key} joinUsData={sectionData} />;

      case "faq":
        return (
          <div key={key} id={sectionId}>
            <FAQSection faqData={sectionData} />
          </div>
        );

      case "packages_pricing":
        return (
          <div key={key} id={sectionId}>
            <PackagePricing courseSlug={courseSlug} />
          </div>
        );

      case "free_courses":
        return (
          <div key={key} id={sectionId}>
            <FreeCourses courseSlug={courseSlug} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <CourseSidebarMenu sections={menuSections} />
      
      <TitleHeader title={title} image={image} />

      {sortedSections.map(([key, sectionData]) => renderSection(key, sectionData))}
    </div>
  );
}
