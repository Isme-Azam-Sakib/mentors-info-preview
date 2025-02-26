"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./BlogDetails.module.css";
import BlogSlider from "@/components/Blog_slider/BlogSlider";

const BlogDetails = ({ blogData }) => {
  const [isReadMore, setIsReadMore] = useState(false);
  const router = useRouter();

  const toggleReadMore = () => setIsReadMore(!isReadMore);

  const showReadMoreButton = blogData.description.length > 400;

  // Format date
  const formattedDate = new Date(blogData.date).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // Format time
  const formattedTime = new Date(blogData.date).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div className="ic_container">
      <div className={styles.inner_container}>
        <div>
          <h1
            className="fs_26 cl_red"
            dangerouslySetInnerHTML={{ __html: blogData.title }}
          ></h1>
          <p className="fs_14 cl_grey4">
            {`${formattedDate}, ${formattedTime}`} &nbsp;&nbsp;
            <span className="cl_red">{blogData.posted_by}</span>
          </p>
          {blogData.sub_description && (
            <div className={styles.subtitle}>
              <p
                className="fs_18"
                dangerouslySetInnerHTML={{
                  __html: `<b>${blogData.sub_description}</b>`,
                }}
              ></p>
            </div>
          )}

          <div className={styles.content}>
            <p className="fs_16">
              <span
                dangerouslySetInnerHTML={{
                  __html: isReadMore
                    ? blogData.description
                    : `${blogData.description.substring(0, 400)}`,
                }}
              ></span>
              {showReadMoreButton && (
                <span
                  onClick={toggleReadMore}
                  className={`${styles.readMoreButton} fs_14 cl_red pointer`}
                >
                  {isReadMore ? "Read Less" : "...Read More"}
                </span>
              )}
            </p>
          </div>
          <button className="normal_button" onClick={() => router.back()}>
            Go Back
          </button>
        </div>
        <img
          src={blogData.imageUrl}
          alt={blogData.title}
          className={styles.image}
        />
      </div>
      <div>
        <h1 className="fs_26">View More Related Blogs</h1>
        <BlogSlider />
      </div>
    </div>
  );
};

export default BlogDetails;
