"use client";

import React from "react";
import BreadcrumbBanner from "@/components/Breadcrumb/BreadcrumbBanner";
import FeeStructureTable from "@/components/courseFee/FeeStructureTable";
import { Suspense } from "react";
function CourseFeePage() {
  return (

    <Suspense fallback={<div>loading</div>}>
        <BreadcrumbBanner title="Course Fees" />
        <FeeStructureTable />
    </Suspense>

  );
}

export default CourseFeePage;
