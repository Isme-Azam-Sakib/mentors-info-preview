"use client";
import styles from "./page.module.css";
import HeroSection from "@/components/HeroSection/HeroSection";
import GBreak1 from "@/components/GraphicalBreak/GBreak1";
import Gbreak2 from "@/components/GraphicalBreak/Gbreak2";
import Testimony from "@/components/Testimony/Tesimony";
import Location from "@/components/Location/Location";
import Event from "@/components/Event/Event";
import Meta from "@/components/Meta";
import OtherLocation from "@/components/OtherLocation/OtherLocation";
import BlogSlider from "@/components/Blog_slider/BlogSlider";
import ScrollEffectComponent from "@/components/ScrollEffect/ScrollEffectComponent";
import { useRef } from "react";

export default function Home() {
  const otherLocationRef = useRef(null);
  const slides = [
    {
      id: 1,
      title: "Hello world!",
      date: "Jan 10, 2023",
      category: "Category One, Uncategorized",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac placerat mi.",
      sub_description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac placerat mi.",
      comments: 2,
      imageUrl: "/images/dummy_event/1.png",
    },
    {
      id: 2,
      title: "Donec egestas quam at mi sagittis",
      date: "Mar 06, 2023",
      category: "Category One, Uncategorized",
      description:
        "Nullam sodales fermentum nulla, duis fringilla sem ornare sit amet.",
      sub_description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac placerat mi.",
      comments: 1,
      imageUrl: "/images/dummy_event/2.jpg",
    },
    {
      id: 3,
      title: "Post Title Number Three",
      date: "Apr 22, 2023",
      category: "Category One, Uncategorized",
      description:
        "Quisque arcu quam eu est rutrum faucibus. Cura nunc non risus arcu lorem dapibus.",
      sub_description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac placerat mi.",
      comments: 1,
      imageUrl: "/images/dummy_event/3.jpg",
    },
    {
      id: 4,
      title: "Post Title Number Four",
      date: "Apr 22, 2023",
      category: "Category One, Uncategorized",
      description:
        "Quisque arcu quam eu est rutrum faucibus. Cura nunc non risus arcu lorem dapibus.",
      sub_description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur ac placerat mi.",
      comments: 1,
      imageUrl: "/images/dummy_event/4.jpg",
    },
  ];

  return (
    <main className={styles.main}>
      <Meta title="Mentors' Information Site" />
      <HeroSection />
      <ScrollEffectComponent />
      <GBreak1 />
      <Event />
      <div className="section_gap">
        {/* <h1 className="section_title">Our Blogs</h1>
        <BlogSlider slides={slides} /> */}
      </div>
      <Gbreak2 />
      <Testimony />
      <Location
        scrollToOtherLocation={() =>
          otherLocationRef.current.scrollIntoView({ behavior: "smooth" })
        }
      />
      <OtherLocation ref={otherLocationRef} />
    </main>
  );
}
