"use client"

import BreadcrumbBanner from "@/components/InnerBreadcrumb/BreadcrumbBanner";
import RightImgLeftContainer from "@/components/PageComponent/Reuse/RightImgLeftContent";
import ModuleSection from "@/components/PageComponent/Reuse/ModuleSection";
import PackageBox from "@/components/PageComponent/Reuse/PackageBox";
import ContentBox from "@/components/PageComponent/Reuse/ContentBox";
import LeftImgRightContent from "@/components/PageComponent/Reuse/LeftImgRightContent";

const AdvancedWriting = ({data }) => {
  return (
    <div className="container mx-auto px-4">
      {/* Banner */}
      {data.banner && (
        <BreadcrumbBanner image={data?.banner?.image} />
      )}

      {/* Sections */}
      {data.sections.map((section, index) => {
        switch (section.type) {
          case "hero":
            return (
              <RightImgLeftContainer section={section} />
            );

          case "overview":
            return (
              <ModuleSection modules={section} />
            );
          case "course_structure":
            return (
              <PackageBox section={section} />
            );
          case "course_contents":
            return (
              <ContentBox section={section} />
            );
          case "who_should_enroll":
            return (
              <ModuleSection modules={section?.data} />
            );
          case "why_choose_us":
            return (
              <LeftImgRightContent section={section} />
            );

          // case "why_choose_us":
          //   return (
          //     <div key={index} className="why-choose-us py-8">
          //       <h2 className="text-2xl font-bold">{section.heading}</h2>
          //       <img src={section.image} alt={section.heading} className="mx-auto mt-4" />
          //       {section?.content.map((reason, idx) => (
          //         <div key={idx} className="border p-4 mt-4">
          //           <h3 className="text-xl font-semibold">{reason.title}</h3>
          //           <p>{reason.description}</p>
          //         </div>
          //       ))}
          //     </div>
          //   );

          case "why_improve_writing":
            return (
              <div key={index} className="why-improve-writing py-8">
                <h2 className="text-2xl font-bold">{section.heading}</h2>
                <p>{section.content}</p>
                {section.benefits.map((benefit, idx) => (
                  <div key={idx} className="border p-4 mt-4">
                    <h3 className="text-xl font-semibold">{benefit.label}</h3>
                    <ul className="list-disc ml-6">
                      {benefit.list.map((item, idy) => (
                        <li key={idy}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            );

          case "cta":
            return (
              <div key={index} className="cta text-center py-8">
                <h2 className="text-2xl font-bold">{section.heading}</h2>
                <p>{section.text}</p>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  )
}

export default AdvancedWriting