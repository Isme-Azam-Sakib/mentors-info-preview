import styles from "./page.module.css";
import HeroSection from "@/components/HeroSection/HeroSection";
import GBreak1 from "@/components/GraphicalBreak/GBreak1";
import Gbreak2 from "@/components/GraphicalBreak/Gbreak2";
import Testimony from "@/components/Testimony/Tesimony";
import Location from "@/components/Location/Location";
import Event from "@/components/Event/Event";
import Meta from "@/components/Meta";
import OtherLocation from "@/components/OtherLocation/OtherLocation";
import ScrollEffectComponent from "@/components/ScrollEffect/ScrollEffectComponent";
import PartnerNew from "../components/Partner/PartnerNew";
import Achievement from "../components/Achievement/Achievement";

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
      <HeroSection bannerData={bannerData?.content} />
      <ScrollEffectComponent platformData={platformData?.content} />
      <Achievement />
      <GBreak1 educationPlatformData={educationPlatformData?.content} />
      <Event
        eventData={eventData?.data}
        title={eventSecData?.content?.header}
      />
      <div className="section_gap">
        {/* <h1 className="section_title">Our Blogs</h1>
        <BlogSlider slides={slides} /> */}
      </div>
      <Gbreak2 onlineLearningData={onlineLearningData?.content} />
      <Testimony testimonialData={testimonialData?.content} />
      <PartnerNew />
      <Location dhakaBranches={dhakaBranches} />
      <section id="other-branches">
        <OtherLocation
          otherBranches={otherBranches}
          overseasBranches={overseasBranches}
        />
      </section>
    </main>
  );
}
