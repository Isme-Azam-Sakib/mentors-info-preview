"use client"
import Head from "next/head";
import React from "react";

const Meta = ({ title, description, keyword }) => {

  return (
    <Head>
      {/* Document Title */}
      <title>{ title}</title>
      {/* Meta Description  */}
      <meta name="description" content={description} />
      {/* Keyword */}
      <meta name="keywords" content={keyword} />
      {/* Author */}
      <meta name="author" content=" " />
      <link
        rel="icon"
        href={"/images/favicon.png"}
        sizes="32x32"
      />
      <link
        rel="icon"
        href={"/images/favicon.png"}
        sizes="192x192"
      />
      <link
        rel="apple-touch-icon"
        href={"/images/favicon.png"}
      />
    </Head>
  );
};

Meta.defaultProps = {
  title: "Mentors' Information Website",
  description: "Mentors' Information Website",
  keyword: "mentors, Study abroad, Education, Batch schedule, Course Finder",
};

export default Meta;
