import React from "react";
import BlogDetailsWrapper from "@/components/Blog_slider/BlogDetailsWrapper";
import { Suspense } from "react";

export default async function Page({ params }) {
  // Await params to access `id` properly
  const { id } = await params;

  return (
    <Suspense fallback={<div>Loading Blog Details...</div>}>
      <BlogDetailsWrapper blogId={id} />
    </Suspense>
  );
}
