"use client";

import React from "react";
import MessageBox from "@/components/MessageBox/MessageBox";
import Contact from "@/components/Contact/Contact";
import styles from "@/app/contact/contact.module.css";
import BreadcrumbBanner from "../Breadcrumb/BreadcrumbBanner";

const ContactPageClient = ({
  dhakaBranches,
  otherBranches,
  overseasBranches,
}) => {
  return (
    <div>
      <BreadcrumbBanner title="Contact Us" />

      <div className="ic_container">
        <div className={styles.messageBox}>
          <div>
            <h3 className="fs_40">
              Or visit
              <br /> one of our branches
            </h3>
            <p className="fs_18">
              Planning on getting admitted to mentors? <br />
              Visit any of our offices to get yourself admitted.
            </p>
          </div>
          <div>
            <MessageBox />
          </div>
        </div>
        <div>
          {/* <h1 className="fs_40 cl_white">Our Other Branches</h1> */}
          <div className={styles.locations}>
            {dhakaBranches?.map((center) => (
              <Contact
                key={center?.id}
                title={center?.name}
                address={center?.address}
                studyAbroadNumbers={center?.study_abroad}
                educationNumbers={center?.hotline}
                email={"info@mentors.com.bd"}
                url={center?.map_url}
              />
            ))}
          </div>
        </div>
      </div>
      <div className={styles.background}>
        <div className="ic_container_grey">
          <h1 className="fs_40 ">Our Other Branches</h1>
          <div className={styles.locations}>
            {otherBranches?.map((center) => (
              <Contact
                key={center?.id}
                is_main={0}
                title={center?.name}
                address={center?.address}
                educationNumbers={center?.hotline}
                email={"info@mentors.com.bd"}
                url={center?.map_url}
              />
            ))}
          </div>
          <h1 className="fs_40">Overseas Office</h1>
          <div className={styles.locations}>
            {overseasBranches?.map((center) => (
              <Contact
                key={center?.id}
                is_main={0}
                title={center?.name}
                address={center?.address}
                phone={center?.hotline}
                url={center?.map_url}
                email={"info@mentors.com.bd"}
              />
            ))}
          </div>
          <h1 className="fs_40 txt_center">Find us here...</h1>
        </div>

        <div className={styles.map}>
          <img src="/images/slip2.png" className={styles.slip}></img>
        </div>
      </div>
    </div>
  );
};

export default ContactPageClient;
