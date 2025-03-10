import React from "react";
import BreadcrumbBanner from "@/components/Breadcrumb/BreadcrumbBanner";
import MissionStatement from "../../components/Footer/MissionStatement/MissionStatement";

function page() {
  return (
    <>
      <BreadcrumbBanner title="Mission Statement" />
      <div className="ic_container">
        <MissionStatement />
      </div>
    </>
  );
}

export default page;
