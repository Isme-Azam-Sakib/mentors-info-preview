"use client";
import React, { useState } from "react";
import styles from "./Location.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullhorn,
  faEnvelope,
  faPhoneAlt,
} from "@fortawesome/free-solid-svg-icons";
import { usePathname } from "next/navigation";
import Link from "next/link";

const locations = [
  {
    name: "Kalabagan Branch",
    address: "166/1 Mirpur Road (Beside Dolphin Goli), Kalabagan, Dhaka-1205",
    cell: "48167710, 01713243401",
    url: "https://www.google.com/maps/place/%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A6%B8+%E0%A6%95%E0%A6%B2%E0%A6%BE%E0%A6%AC%E0%A6%BE%E0%A6%97%E0%A6%BE%E0%A6%A8+%E0%A6%B6%E0%A6%BE%E0%A6%96%E0%A6%BE/@23.7505056,90.3764173,17z/data=!3m1!4b1!4m6!3m5!1s0x3755b8b20f2956d7:0x7c4a9096204b38b0!8m2!3d23.7505007!4d90.3789922!16s%2Fg%2F11g6nbxwx5?entry=ttu&g_ep=EgoyMDI0MTEyNC4xIKXMDSoASAFQAw%3D%3D",
    image: "/images/location.png",
  },
  {
    name: "Banani Branch",
    address:
      "Taneem Square (1st Fl), 158/E Kamal Ataturk Avenue, Banani, Dhaka-1213",
    cell: "48811738, 01713243416",
    url: "https://www.google.com/maps/place/%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A6%B8+%E0%A6%AC%E0%A6%A8%E0%A6%BE%E0%A6%A8%E0%A7%80/@23.7932821,90.4063273,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c70d084f00ab:0x687f0286b0907ba3!8m2!3d23.7932772!4d90.4089022!16s%2Fg%2F11bz0b9001?entry=ttu&g_ep=EgoyMDI0MTEyNC4xIKXMDSoASAFQAw%3D%3D",
    image: "/images/location3.png",
  },
  {
    name: "Mouchak Branch",
    address:
      "128/2 New Circular Road (West Side Of Mouchak Market), Mouchak, Dhaka-1219",
    cell: "222238059",
    url: "https://www.google.com/maps/place/%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A7%8D%E0%A6%B8+%E0%A6%AE%E0%A7%8C%E0%A6%9A%E0%A6%BE%E0%A6%95/@23.7461825,90.4084931,17z/data=!3m1!4b1!4m6!3m5!1s0x3755b889942b72b5:0x76c9c1180531145d!8m2!3d23.7461776!4d90.411068!16s%2Fg%2F1pp2tklf4?entry=ttu&g_ep=EgoyMDI0MTEyNC4xIKXMDSoASAFQAw%3D%3D",
    image: "/images/location4.png",
  },
  {
    name: "Mirpur Branch",
    address:
      "House 14, Main Road Section 7 (Beside Mirpur 11 Central Mosque), Pallabi, Mirpur, Dhaka",
    cell: "58050271, 01713243437",
    url: "https://www.google.com/maps/place/%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A7%8D%E0%A6%B8,+%E0%A6%AE%E0%A6%BF%E0%A6%B0%E0%A6%AA%E0%A7%81%E0%A6%B0/@23.8177313,90.3627908,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c125f55c7003:0x492b1c2ede8128f9!8m2!3d23.8177264!4d90.3653657!16s%2Fg%2F11cs9yskpq?entry=ttu&g_ep=EgoyMDI0MTEyNC4xIKXMDSoASAFQAw%3D%3D",
    image: "/images/location2.png",
  },
  {
    name: "Uttara Campus - 1",
    address:
      "Level 4, Millenium Tower, House-02, Road-07, Sector-03, Uttara, Dhaka",
    cell: "01713243438, 0171384398",
    url: "https://www.google.com/maps/place/%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A6%B8/@23.8645623,90.3940119,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c42464fe4945:0xad6fa642e602aad1!8m2!3d23.8645575!4d90.3988828!16s%2Fg%2F11b_00mj66?entry=ttu&g_ep=EgoyMDI0MTEyNC4xIKXMDSoASAFQAw%3D%3D",
    image: "/images/location5.png",
  },
  {
    name: "Uttara Campus - 2",
    address: "Level-7, Plot 17, Sonargaon Janopath, Sector-13, Uttara",
    cell: "48959796, 01713243420",
    url: "https://www.google.com/maps/place/Mentors'+Uttara+(%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A6%B8+%E0%A6%89%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A6%BE)+Campus+2/@23.8741225,90.3889954,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c52be1a75379:0x3582b96dea65afa6!8m2!3d23.8741176!4d90.3915703!16s%2Fg%2F11pv5r7r8h?entry=ttu&g_ep=EgoyMDI0MTEyNC4xIKXMDSoASAFQAw%3D%3D",
    image: "/images/location6.png",
  },
  {
    name: "Wari",
    address: "7 Folder Street (Wari Abed High School Building) Wari, Dhaka",
    cell: "01713243404",
    url: "https://maps.app.goo.gl/x6YRvPybUj7f7t1S6",
    image: "/images/location7.png",
  },
  {
    name: "Other Branches",
    address: "See our other branches...",
    // cell: "",
    url: "#",
    image: "/images/location.png",
  },
];

const Location = ({ dhakaBranches }) => {
  const [hoveredImage, setHoveredImage] = useState("/images/location.png"); // Default background image
  const currentPath = usePathname();
  const handleLocationClick = (url) => {
    if (url == "#") {
      otherLocationRef.current.scrollIntoView({ behavior: "smooth" });
    }
    if (
      url != "#" &&
      confirm("Do you want to open this location in Google Maps?")
    ) {
      window.open(url, "_blank");
    }
  };

  const handleMouseEnter = (image) => {
    setHoveredImage(image); // Change the background image
  };

  const handleMouseLeave = () => {
    setHoveredImage("/images/location.png"); // Reset to default
  };

  return (
    <div className="section_gap">
      <div
        className={styles.container}
        style={{
          backgroundImage: `url(${hoveredImage})`, // Dynamically set background image
        }}
      >
        <div className={styles.map}>
          <div className="ic_container">
            <div className={styles.locations}>
              <h1>
                Find Us <span className={styles.highlight}>Here</span>
              </h1>
              <div className={styles.cards}>
                {dhakaBranches?.map((location, index) => (
                  <div
                    key={index}
                    className={styles.card}
                    onClick={() => handleLocationClick(location?.map_url)}
                    onMouseEnter={() =>
                      handleMouseEnter(location?.map_image_url)
                    }
                    onMouseLeave={handleMouseLeave}
                  >
                    <img
                      src="/images/placeholder.png"
                      className={styles.placeholder}
                    ></img>
                    <div className={styles.card_content}>
                      <h3>{location?.name}</h3>
                      <p>{location?.address}</p>

                      <>
                        {currentPath == "/" ? (
                          <>
                            <p>
                              <FontAwesomeIcon
                                icon={faBullhorn}
                                // className={styles.icon}
                              />
                              <span className="ml-2 font-bold">
                                {location?.hotline}
                              </span>
                            </p>
                            <p>
                              <FontAwesomeIcon
                                icon={faEnvelope}
                                // className={styles.icon}
                              />
                              <span className="ml-2 font-bold">
                                {location?.email}
                              </span>
                            </p>
                          </>
                        ) : (
                          <>
                            <p>
                              <FontAwesomeIcon
                                icon={faPhoneAlt}
                                className={styles.icon}
                              />
                              <strong> {location?.hotline}</strong>
                            </p>
                          </>
                        )}
                      </>
                    </div>
                  </div>
                ))}
                <Link href="#other-branches">
                  <div className={styles.card}>
                    <img
                      src="/images/placeholder.png"
                      className={styles.placeholder}
                    ></img>
                    <div className={styles.card_content}>
                      <h3>Others Branch</h3>
                      <p>See our other branches...</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
