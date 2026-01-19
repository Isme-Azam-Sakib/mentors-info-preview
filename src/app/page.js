import styles from "./page.module.css";
import HeroSection from "@/components/HeroSection/HeroSection";
import GBreak1 from "@/components/GraphicalBreak/GBreak1";
import Gbreak2 from "@/components/GraphicalBreak/Gbreak2";
import Testimony from "@/components/Testimony";
import Event from "@/components/Event/Event";
import Meta from "@/components/Meta";
import Branches from "@/components/Branches";
import ScrollEffectComponent from "@/components/ScrollEffect/ScrollEffectComponent";
import StatsFigure from "@/components/StatsFigure";
import StudyAbroadCTA from "@/components/StudyAbroadCTA";
import LazyLoadWrapper from "@/components/LazyLoadWrapper";
import Accreditations from "@/components/Accreditations";
import LearningCTA from "@/components/LearningCTA";
import LeadCollectCTA from "@/components/LeadCollectCTA";
import AppDownload from "@/components/AppDownload";

export const metadata = {
  title: "Mentors' Information Site",
  description: "Your one-stop solution for all educational needs",
  keywords: [
    "Mentors’",
    "Study abroad",
    "Education",
    "Mentors’ Learning",
    "Batch schedule",
    "Course Finder",
  ],
};

export default async function Home() {
  //get location
  const locationDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-branches`,
    {
      cache: "no-store",
    }
  );
  const locationData = await locationDataRes.json();

  const dhakaBranches = locationData?.data?.["Other"];
  const otherBranches = locationData?.data?.["Our Other Branches"];
  const overseasBranches = locationData?.data?.["Overseas Office"];

  //get event
  const eventDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-events`,
    {
      cache: "no-store",
    }
  );
  const eventData = await eventDataRes.json();
  //pages data
  const pagesDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-page-details/home`,
    {
      cache: "no-store",
    }
  );
  const pagesData = await pagesDataRes.json();

  const pageContent = pagesData?.data?.page_contents;
  //banner data
  const bannerData = pageContent?.find(
    (content) => content?.module_name === "home_banner"
  );
  //platform data
  const platformData = pageContent?.find(
    (content) => content?.module_name === "our_platform"
  );
  //event data
  const eventSecData = pageContent?.find(
    (content) => content?.module_name === "our_events"
  );
  //online learning data
  const onlineLearningData = pageContent?.find(
    (content) => content?.module_name === "online_learning"
  );

  //education platform data

  const educationPlatformData = pageContent?.find(
    (content) => content?.module_name === "education_platform"
  );

  //testimonial data
  const testimonialData = pageContent?.find(
    (content) => content?.module_name === "say_about_us"
  );

  return (
    <main className={styles.main}>
      {/* <Meta title="Mentors' Information Site" /> */}


      {/* Hero Section */}
      <HeroSection bannerData={bannerData?.content} />

      {/* Study Abroad CTA */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
        <StudyAbroadCTA />
      </LazyLoadWrapper>

      {/* Stats Figure */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
        <StatsFigure educationPlatformData={educationPlatformData?.content} />
      </LazyLoadWrapper>

      {/* One platform for limitless material */}
      <ScrollEffectComponent platformData={platformData?.content} />

      {/* Accreditations */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
        {/* <Achievement /> */}
        <Accreditations />
      </LazyLoadWrapper>

      {/* Online Learning CTA */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
        <LearningCTA onlineLearningData={onlineLearningData?.content} />
      </LazyLoadWrapper>




      {/* <GBreak1 educationPlatformData={educationPlatformData?.content} /> */}

      {/* Our Events */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
        <Event
          eventData={eventData?.data}
          title={eventSecData?.content?.header}
        />
      </LazyLoadWrapper>


      <div className="section_gap">
        {/* <h1 className="section_title">Our Blogs</h1>
        <BlogSlider slides={slides} /> */}
      </div>


      {/* <Gbreak2 onlineLearningData={onlineLearningData?.content} /> */}

      {/* Testimony */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
        <Testimony testimonialData={testimonialData?.content} />
      </LazyLoadWrapper>

      {/* Lead Collect CTA */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
        <LeadCollectCTA
          heading="Get Free Materials"
          subtitle="Download free materials"
          buttonText="Download Now"
          downloadUrl="https://mentorslearning.com"
        />
      </LazyLoadWrapper>

      {/* <PartnerNew /> */}


      {/* Our Locations */}
      {/* <Location dhakaBranches={dhakaBranches} /> */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
      </LazyLoadWrapper>

      {/* Our Other Branches */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
        <Branches
          // id="other-branches"
          dhakaBranches={dhakaBranches}
        />
      </LazyLoadWrapper>


      {/* Download app section */}
      <LazyLoadWrapper
        threshold={0.8}
        duration={200}
        once={false}
        fadeIn={true}
        slideUp={true}
      >
        <AppDownload />
      </LazyLoadWrapper>

    </main>
  );
}
