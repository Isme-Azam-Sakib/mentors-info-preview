"use client";
import styles from "./EducationHeroSection.module.css";

const LeftImgRightContent = ({ section }) => {
  const { content, image } = section;

  console.log("section:", section);

  const first3Content = content?.slice(0, 5);
  const restContent = content?.slice(5);

  console.log("first3Content:", first3Content);
  console.log("restContent:", restContent);

  return (
    <>
      <h2 class="fs_40 text-[#b51d21]">Why {`Mentors'`}</h2>
      <div className={styles.education_top}>
        <div className="mr-4">
          <img
            src={image}
            alt="Alter image"
            className={`${styles.image} ${styles.ic_why_enroll_image}`}
          />
          <div className="mt-4">
            {restContent?.map((item, index) => (
              <div key={index} className={`${styles.ic_info_item} mb-3`}>
                {item?.title && <h1 className="fs_26">{item?.title}</h1>}
                <p className="fs_16">{item?.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.right}>
          {Array.isArray(content) ? (
            first3Content?.map((item, index) => (
              <div key={index} className="mb-3">
                {item?.title && <h1 className="fs_26">{item?.title}</h1>}
                <p className="fs_16">{item?.description}</p>
              </div>
            ))
          ) : (
            <div className="mb-3">
              {content?.title && <h1 className="fs_40">{content?.title}</h1>}
              <p className="fs_18">{content?.description}</p>
            </div>
          )}
        </div>
      </div>
      {/* <div className={styles.ic_info_item_wrap}>
        {restContent?.map((item, index) => (
          <div key={index} className={`${styles.ic_info_item} mb-3`}>
            {item?.title && <h1 className="fs_26">{item?.title}</h1>}
            <p className="fs_16">{item?.description}</p>
          </div>
        ))}
      </div> */}
    </>
  );
};

export default LeftImgRightContent;
