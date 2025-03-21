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

  return (
    <main className={styles.main}>
      <Meta title="Mentors' Information Site" />
      <HeroSection />
      <ScrollEffectComponent />
      <GBreak1 />
      <Event eventData={eventData?.data} />
      <div className="section_gap">
        {/* <h1 className="section_title">Our Blogs</h1>
        <BlogSlider slides={slides} /> */}
      </div>
      <Gbreak2 />
      <Testimony />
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
