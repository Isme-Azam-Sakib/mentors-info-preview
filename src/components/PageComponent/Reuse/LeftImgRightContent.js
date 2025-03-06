"use client";
import styles from "./EducationHeroSection.module.css";

const LeftImgRightContent = ({ section }) => {
  const { content, image } = section;

  console.log("section:", section);

  const firstItem = content?.[0];
  const first3Content = content?.slice(1, 3);
  const restContent = content?.slice(3);

  console.log("firstItem:", firstItem);

  console.log("first3Content:", first3Content);
  console.log("restContent:", restContent);

  return (
    <div>
      <div className={styles.padding_left_60}>
        <h2 class="fs_40 text-[#b51d21] mb-3">Why {`Mentors'`}</h2>

        <div className="mb-3">
          {firstItem?.title && <h1 className="fs_26">{firstItem?.title}</h1>}
          <p className="fs_16">{firstItem?.description}</p>
        </div>
      </div>

      <div className={styles.education_top}>
        <div className="mr-4">
          <img
            src={image}
            alt="Alter image"
            className={`${styles.image} ${styles.ic_why_enroll_image}`}
          />
          {/* <div className="mt-4">
            {restContent?.map((item, index) => (
              <div key={index} className={`${styles.ic_info_item} mb-3`}>
                {item?.title && <h1 className="fs_26">{item?.title}</h1>}
                <p className="fs_16">{item?.description}</p>
              </div>
            ))}
          </div> */}
        </div>
        <div className={styles.right}>
          {Array.isArray(content) ? (
            first3Content?.map((item, index) => (
              <div
                key={index}
                className={
                  index === 0 ? "lg:mb-[60px] md:mb-[20px] mb-3" : "mb-3"
                }
              >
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
      <div className={styles.padding_left_60}>
        <div className={styles.ic_info_item_wrap}>
          {restContent?.map((item, index) => (
            <div key={index} className={`${styles.ic_info_item} mb-3`}>
              {item?.title && <h1 className="fs_26">{item?.title}</h1>}
              <p className="fs_16">{item?.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeftImgRightContent;
