import React from "react";
import BreadcrumbBanner from "@/components/Breadcrumb/BreadcrumbBanner";
import FeeStructureTable from "@/components/courseFee/FeeStructureTable";

export const metadata = {
  title: `Course Fee | Mentors'`,
  description: "Course, Test, Package, Registration Fees",
  keywords: [
    "Mentors",
    "IELTS",
    "PTE",
    "SAT",
    "MOCK",
    "Course Fee, Test Fee, Package Fee, Registration Fee",
  ],
};

async function CourseFeePage() {
  //get event
  const feesDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-course-fees`,
    {
      cache: "no-store",
    }
  );
  const feesData = await feesDataRes.json();

  return (
    <>
      <BreadcrumbBanner title="Course Fees" />
      <FeeStructureTable feesData={feesData?.data?.data} />
    </>
  );
}

export default CourseFeePage;
