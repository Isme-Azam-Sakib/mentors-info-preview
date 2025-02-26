import React from "react";
import BlogSlider from "@/components/Blog_slider/BlogSlider";

const page = () => {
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
    // <div className="ic_container">
    <BlogSlider slides={slides} />
    // </div>
  );
};

export default page;
