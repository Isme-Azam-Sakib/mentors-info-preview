"use client";

import React, { Suspense } from "react";
import Batch_Schedule from "../../components/Batch_Schedule/Batch_Schedule";
import BreadcrumbBanner from "@/components/Breadcrumb/BreadcrumbBanner";

function BatchSchedulePage() {
  return (
    <>
      <BreadcrumbBanner
        title="Batch Schedule"
        image="/images/batch_schedule.png"
      />
      <div className="ic_container">
        <Suspense fallback={<div>Loading Batch Schedule...</div>}>
          <Batch_Schedule />
        </Suspense>
      </div>
    </>
  );
}

export default BatchSchedulePage;
