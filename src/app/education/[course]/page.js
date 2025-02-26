import { ielts } from "@/components/Data/course/ielts";
import { ged } from "@/components/Data/course/ged";
import { pte } from "@/components/Data/course/pte";
import { kids_english } from "@/components/Data/course/kids_english";
import { spoken_english } from "@/components/Data/course/spoken_english";
import { advanced_writing_course } from "@/components/Data/course/advanced_writing_course";
import { digital_learning } from "@/components/Data/course/digital_learning";
import { melt } from "@/components/Data/course/melt";
import { ibaBba } from "@/components/Data/course/iba_bba";
import { ibaMba } from "@/components/Data/course/iba_mba";
import { grammar_writing } from "@/components/Data/course/grammar_writing";
import { sat } from "@/components/Data/course/sat";
import GeneralCoursePageWrapper from "@/components/GeneralCoursePageWrapper";
import { Suspense } from "react";

const coursePages = {
  ielts: ielts,
  spoken_english: spoken_english,
  "advanced-writing-course": advanced_writing_course,
  grammar_writing: grammar_writing,
  ged: ged,
  pte: pte,
  kids_english: kids_english,
  digital_learning: digital_learning,
  melt: melt,
  iba_bba: ibaBba,
  iba_mba: ibaMba,
  sat: sat,
};

export default async function CoursePage({ params }) {
  // Ensure params is awaited before accessing properties
  const resolvedParams = await params;
  const { course } = resolvedParams;

  const courseDetails = coursePages[course] || null;
  console.log('courseDetails', courseDetails)
  if (!courseDetails) {
    return <div>Course not found</div>;
  }

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <GeneralCoursePageWrapper courseDetails={courseDetails} />
    </Suspense>
  );
}

// Generate dynamic paths
export async function generateStaticParams() {
  const paths = Object.keys(coursePages).map((course) => ({
    course,
  }));
  return paths;
}
