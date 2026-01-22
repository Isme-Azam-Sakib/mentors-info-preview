import { Suspense } from "react";
import CoursePageClient from "./CoursePageClient";
import { ielts } from "@/components/Data/courses/ielts";

async function getCourseData(courseSlug) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/course/${courseSlug}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching course data:", error);
    return null;
  }
}

// function getStaticCourseData(courseSlug) {
//   if (courseSlug === "ielts") {
//     return ielts;
//   }
//   return null;
// }

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { course } = resolvedParams;

  const courseDetails = await getCourseData(course);
  // const courseDetails = getStaticCourseData(course);
  const title = courseDetails?.data?.title || "Course";
  const description = courseDetails?.data?.sections?.overview?.data?.description || "";

  return {
    title: `${title} | Mentors'`,
    description: description,
    keywords: [
      title,
      "Mentors'",
      "Education",
      "Mentors' Learning",
    ],
};
}

export default async function CoursePage({ params }) {
  const resolvedParams = await params;
  const { course } = resolvedParams;

  const courseDetails = await getCourseData(course);
  // const courseDetails = getStaticCourseData(course);

  if (!courseDetails || !courseDetails.success) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Course not found</p>
      </div>
    );
  }

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CoursePageClient courseDetails={courseDetails} courseSlug={course} />
    </Suspense>
  );
}
