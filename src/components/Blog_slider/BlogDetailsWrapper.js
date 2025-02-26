"use client";

import React, { useEffect, useState } from "react";
import BlogDetails from "./BlogDetails";

const BlogDetailsWrapper = ({ blogId }) => {
  const [blogData, setBlogData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const response = await fetch(`/api/blog_details?id=${blogId}`);
        const data = await response.json();

        if (data.success) {
          setBlogData(data.data);
        } else {
          setError(data.message || "Failed to load blog details");
        }
      } catch (error) {
        console.log(error);
        setError("An error occurred while fetching blog data");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogData();
  }, [blogId]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!blogData) {
    return <p>Blog not found.</p>;
  }

  return <BlogDetails blogData={blogData} />;
};

export default BlogDetailsWrapper;
