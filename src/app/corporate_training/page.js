import React from 'react'
import BreadcrumbBanner from '@/components/Breadcrumb/BreadcrumbBanner'
import Partner from '@/components/Partner/Partner'
import styles from './corporate_training.module.css'

const partnerData = [
    { image_url: "/images/partners/1.png" },
    { image_url: "/images/partners/2.png" },
    { image_url: "/images/partners/3.png" },
    { image_url: "/images/partners/4.png" },
    { image_url: "/images/partners/3.png" },
    { image_url: "/images/partners/2.png" },
];
const expertiseData = [
    { image_url: "/images/expertise/1.png" },
    { image_url: "/images/expertise/2.png" },
    { image_url: "/images/expertise/3.png" },
    { image_url: "/images/expertise/4.png" },
    { image_url: "/images/expertise/3.png" },
    { image_url: "/images/expertise/2.png" },
];
const stepdata = [
    { image_url: "/images/steps/1.png" },
    { image_url: "/images/steps/2.png" },
    { image_url: "/images/steps/3.png" },
    { image_url: "/images/steps/4.png" },
    { image_url: "/images/steps/5.png" },
    { image_url: "/images/steps/6.png" },
    { image_url: "/images/steps/7.png" },
    { image_url: "/images/steps/8.png" },]
const features = [
    { label: "Course Duration", input: "2 months(8 week)" },
    { label: "No. of classes", input: "22" },
    { label: "No. of Exams", input: "02" },
    { label: "Class Duration", input: "2 hours (2 days a week)" },
    { label: "Certificate", input: "yes" }
];

function Page() {
    return (
        <>
            <BreadcrumbBanner title="Corporate Training" />
            <div className="ic_container">
                <div className={styles.top}>
                    <div>
                        <h2 className="fs_40 fw_700 cl_dark_black mb_6">Elevate Your Team’s Skills: Corporate Training Programs</h2>
                        <p className="fs_16 cl_grey8 mb_6"><span className="fs_18 fw_800 cl_red mb_6">|</span> Empowering Teams to Drive Business Growth</p>
                        <p className="fs_18 cl_grey8 mb_6">Welcome to Mentors’ Corporate Training Programs. For over 11 years, we’ve been transforming teams at leading companies like Navana Group, BRAC, Shakti Foundation, and Habitat with customized training solutions that enhance vital business skills.</p>
                    </div>
                    <div>
                        <h2 className="fs_30 fw_700 cl_red mb_20">Course Features</h2>
                        <div className={styles.featureList}>
                            {features.map((feature, index) => (
                                <div key={index} className={styles.featureItem}>

                                    <span className="fs_16 cl_red"><b>{feature.label}</b></span><span className="fs_16 cl_grey8">{feature.input}</span>

                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="txt_center mb_30 d_block mx_auto">
                    <h2 className="fs_40 fw_700 cl_dark_black mb_30">
                        Our Expertise
                    </h2>
                    <div className={styles.expertise_img}> {/* Grid container */}
                        {expertiseData.map((item, index) => (
                            <div key={index}>
                                <img
                                    src={item.image_url}
                                    alt={`Expertise ${index + 1}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="txt_center mb_30 d_block mx_auto">
                        <h2 className="fs_40 fw_800 cl_dark_black mb_6">
                            Our Partners
                        </h2>
                    </div>
                    <Partner partner={partnerData} /> {/* Pass the entire array here */}
                </div>
            </div>

            <div className="txt_center mb_60 d_block mx_auto">
                <h2 className="fs_40 fw_800 cl_dark_black mb_6">
                    Trainer Qualities
                </h2>
                <p className='cl_grey8 fs_18'>Our commitment to excellence ensures your team receives the highest quality training, translating into tangible results and lasting impact.</p>
                <div className={styles.step_grid}>
                    {stepdata.map((item, index) => (
                        <div key={index} className={styles.stepItem}>
                            <img
                                src={item.image_url}
                                alt={`Step ${index + 1}`}
                                className={styles.stepImage}
                            />
                        </div>
                    ))}
                </div>
            </div>

        </>
    );
}

export default Page;
