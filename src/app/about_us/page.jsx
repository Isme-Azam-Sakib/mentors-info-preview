import React from "react";
import BreadcrumbBanner from "@/components/Breadcrumb/BreadcrumbBanner";
import AboutUs from "../../components/Footer/AboutUs/AboutUs";

function page() {
  return (
    <>
      <BreadcrumbBanner title="About Us" />
      <div className="ic_container">
        <AboutUs />
      </div>
    </>
  );
}

export default page;
