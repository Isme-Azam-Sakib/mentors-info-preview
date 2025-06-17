import React from "react";
import EducationHeroSection from "./Edu/EducationHeroSection/EducationHeroSection";
import BreadcrumbBanner from "@/components/InnerBreadcrumb/BreadcrumbBanner";
import Pattern from "./Edu/EducationVerticalMenuPattern/Pattern";
import ModuleSection from "./PageComponent/Reuse/ModuleSection";
// import TestPattern from './Edu/TestPattern';

function GeneralCoursePage({ courseDetails }) {
  const {
    Bannertitle,
    bannerImage,
    title,
    subTitle,
    description,
    image1,
    module1title,
    module1des,
    module2title,
    module2des,
    module3title,
    module3des,
    module4title,
    module4des,
    module5title,
    module5des,
    module6title,
    module6des,
    module7title,
    module7des,
    module8title,
    module8des,
    why_mentors,
    packages,
    price,
    free_material,
    Why,
    course_feature,
    exam_structure,
    eligibility,
  } = courseDetails;

  if (!courseDetails) {
    return <div>Course not found.</div>;
  }

  const whyData = [
    {
      position: 5,
      type: "who_should_enroll",
      data: [
        {
          heading: "Who Should Enroll?",
          content: [
            "Students preparing for competitive exams (e.g., BCS, university entrance exams, and other government exams).",
            "IELTS candidates who want to enhance their writing band score.",
            "University students seeking to improve their academic writing skills.",
            "Professionals looking to refine their business communication skills (emails, resumes, reports, etc.).",
            "Anyone aiming to improve their writing ability for academic or professional purposes.",
          ],
        },
        {
          heading: "Course Benefits",
          content: [
            "Gain mastery over complex grammatical structures and improve sentence variety.",
            "Learn to write effective essays, summaries, applications, and resumes.",
            "Enhance your ability to write clearly and concisely.",
            "Receive expert guidance from experienced instructors with personalized feedback.",
            "Build the confidence to write formal documents and academic papers with ease.",
          ],
        },
      ],
    },
  ];

  return (
    <>
      <BreadcrumbBanner
        title={Bannertitle}
        image={bannerImage}
        subTitle={subTitle}
      />
      <EducationHeroSection
        title={title}
        description={description}
        image1={image1}
        module1title={module1title}
        module1des={module1des}
        module2title={module2title}
        module2des={module2des}
        module3title={module3title}
        module3des={module3des}
        module4title={module4title}
        module4des={module4des}
        module5title={module5title}
        module5des={module5des}
        module6title={module6title}
        module6des={module6des}
        module7title={module7title}
        module7des={module7des}
        module8title={module8title}
        module8des={module8des}
      />
      <div className="ic_container">
        <Pattern
          exam={title}
          why_mentors={why_mentors}
          packages={packages}
          price={price}
          free_material={free_material}
          Why={Why}
          course_feature={course_feature}
          exam_structure={exam_structure}
          eligibility={eligibility}
        />

        {/* <TestPattern/> */}
      </div>
    </>
  );
}

export default GeneralCoursePage;
