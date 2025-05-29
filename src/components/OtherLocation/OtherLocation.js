"use client";
import React, { forwardRef } from "react";
import Contact from "@/components/Contact/Contact";
import styles from "@/app/contact/contact.module.css";

const OtherLocation = forwardRef(
  ({ otherBranches, overseasBranches }, _ref) => {
    // const otherLocationRef = useRef(null);

    return (
      <div>
        <div className={styles.background}>
          <div className="bg-white mb-12">
            <h1 className="fs_40 text-center mt-20">Our Other Branches</h1>
            <div className={styles.locations}>
              {otherBranches?.map((center) => (
                <Contact
                  key={center?.id}
                  is_main={0}
                  title={center?.name}
                  address={center?.address}
                  educationNumbers={center?.hotline}
                  email={center?.email}
                  url={center?.map_url}
                />
              ))}
            </div>
            <h1 className="fs_40 text-center mt-20">Overseas Office</h1>
            <div className={styles.locations}>
              {overseasBranches?.map((center) => (
                <Contact
                  key={center.id}
                  is_main={0}
                  title={center?.name}
                  address={center?.address}
                  phone={center?.hotline}
                  url={center?.map_url}
                  email={center?.email}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
);
OtherLocation.displayName = "OtherLocation";

export default OtherLocation;
