import React from 'react';
import EducationHeroSection from './Edu/EducationHeroSection/EducationHeroSection';
import BreadcrumbBanner from '@/components/InnerBreadcrumb/BreadcrumbBanner'
import Pattern from './Edu/EducationVerticalMenuPattern/Pattern';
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


  return (
    <>
      <BreadcrumbBanner title={Bannertitle} image={bannerImage} subTitle={subTitle}/>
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
        module8des={module8des} />
      <div className='ic_container'>
      
        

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