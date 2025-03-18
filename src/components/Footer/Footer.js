"use client";
import React from "react";
import styles from "./Footer.module.css";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const currentYear = new Date().getFullYear();
  return (
    <div className={styles.footer_bg}>
      <div className="ic_container_black">
        <footer className={styles.footer}>
          <div className={styles.f_container}>
            <div className={styles.footerSection}>
              <h3 className="cursor-default">Legal</h3>
              <ul className={styles.footerList}>
                <li>
                  <a href="/footer/privacy_policy">Privacy Policy</a>
                </li>
                <li>
                  <a href="/footer/rules_and_regulations">
                    Rules and Regulation
                  </a>
                </li>
                <li>
                  <a href="/mission_statement">Mission Statement</a>
                </li>
                <li>
                  <a href="/about_us">About Us</a>
                </li>
              </ul>
            </div>
            <div className={styles.footerSection}>
              <h3 className="cursor-default">Test Centers</h3>
              <ul className={styles.footerList}>
                <li>
                  <a
                    // href="#/branch_details/Chittagong?name=Chittagong&address=Mannan+Bhaban+156%2C+Nur+Ahmed+Road%2C+Jubilee+Road%2C+Chattogram%2C+Postal+Code%3A+4000&email=info%40mentors.com.bd&phone=01713243432"
                    onClick={(e) => {
                      router.push(
                        "/branch_details/Kalabagan?name=Kalabagan&address=166%2F1+Mirpur+Road+%28Beside+Dolphin+Goli%29%2C+Kalabagan%2CDhaka-1205.&email=info%40mentors.com.bd&phone=48116710%2C+58151198%2C01713243401%2C+01713243403"
                      );
                      e.preventDefault();
                    }}
                  >
                    Kalabagan
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      router.push(
                        "/branch_details/Banani?name=Banani&address=Taneem+Square+%281st+Fl%29%2C+158%2FE+Kamal+Ataturk+Avenue%2C+Banani%2C+Dhaka-1213.&email=info%40mentors.com.bd&phone=48811738%2C01713243428%2C+01713243429%2C+01713243430"
                      );
                      e.preventDefault();
                    }}
                  >
                    Banani
                  </a>
                </li>
                {/* <li>
                  <a
                    onClick={(e) => {
                      router.push(
                        "/branch_details/Mouchak?name=Mouchak&address=128%2F2+New+Circular+Road+%28West+Side+of+Mouchak+Market%29%2C+Mouchak%2C+Dhaka-1219.&email=info%40mentors.com.bd&phone=222238059%2C+01713243405%2C+01701215990"
                      );
                      e.preventDefault();
                    }}
                  >
                    Mouchak
                  </a>
                </li> */}
                <li>
                  <a
                    onClick={(e) => {
                      router.push(
                        "/branch_details/Mirpur?name=Mirpur&address=House+14%2C+Main+Road+Section+7+%28Beside+Mirpur+11+Central+Mosque%29%2C+Pallabi%2C+Mirpur%2C+Dhaka.&email=info%40mentors.com.bd&phone=58050271%2C01713243435%2C+01713243436%2C+01701215992"
                      );
                      e.preventDefault();
                    }}
                  >
                    Mirpur
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      router.push(
                        "/branch_details/Uttara%20-%201?name=Uttara+-+1&address=Level+4%2C+Millenium+Tower%2C+House-+02%2C+Road-+07%2C+Sector-+03%2C+Uttara%2C+Dhaka&email=info%40mentors.com.bd&phone=8933410-11%2C01713243438%2C+01713243439"
                      );
                      e.preventDefault();
                    }}
                  >
                    Uttara Campus 1
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      router.push(
                        "/branch_details/Uttara%20-%202?name=Uttara+-+2&address=Level-7%2C+Plot+17%2C+Sonarga+Jonopoth%2C+Sector-13%2C+Uttara&email=info%40mentors.com.bd&phone=48959796%2C01701215984%2C+01701215994"
                      );
                      e.preventDefault();
                    }}
                  >
                    Uttara Campus 2
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      router.push(
                        "/branch_details/Chittagong?name=Chittagong&address=Mannan+Bhaban+156%2C+Nur+Ahmed+Road%2C+Jubilee+Road%2C+Chattogram%2C+Postal+Code%3A+4000&email=info%40mentors.com.bd&phone=01713243432"
                      );
                      e.preventDefault();
                    }}
                  >
                    Chattogram
                  </a>
                </li>
                {/* <li>
                  <a href="#">Outside Dhaka</a>
                </li> */}
                {/* <li onClick={toggleDropdown} className={styles.dropdown}> */}
                {/* <a href="#">Outside Dhaka <FontAwesomeIcon icon={showDropdown ? faCaretUp : faCaretDown} /></a> */}
                {/* {showDropdown && (
                                <ul className={styles.dropdownContent}>
                                    <ul className={styles.dropdownConten_sub}>
                                        <li><a href="#">Sylhet</a></li>
                                        <li><a href="#">Rajshahi</a></li>
                                    </ul>
                                    <ul className={styles.dropdownConten_sub}>
                                        <li><a href="#">MoulaviBazar</a></li>
                                        <li><a href="#">Rangpur</a></li>
                                    </ul>
                                    <ul className={styles.dropdownConten_sub}>
                                        <li><a href="#">Khulna</a></li>
                                        <li><a href="#">Faridpur</a></li>
                                    </ul>
                                </ul>
                            )} */}
                {/* </li> */}
              </ul>
            </div>

            <div className={styles.footerSection}>
              <h3 className="cursor-default">Mentors&apos;</h3>
              <ul className={styles.footerList}>
                <li>
                  <a
                    onClick={(e) => {
                      router.push("/course-fee");
                      e.preventDefault();
                    }}
                  >
                    Fees
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      router.push("/event_page");
                      e.preventDefault();
                    }}
                  >
                    Events
                  </a>
                </li>
                <li>
                  <a href="/footer/franchise">Franchise</a>
                </li>
                {/* added break due to no content */}
                <br />
                {/* added break due to no content */}
                <li>
                  <a href="https://www.youtube.com/channel/UCUuhh02bJ5Uj0_Cczbbavag">
                    Videos
                  </a>
                </li>
                {/* <li>
                  <a href="https://mentors.com.bd/publications/">Publication</a>
                </li> */}
                <li>
                  <a href="/contact">Contact Us</a>
                </li>
                <li>
                  <a href="/footer/feedback_form">Feedback</a>
                </li>
                {/* <li>
                  <a href="https://mentors.com.bd/job-opportunities/">Career</a>
                </li> */}
              </ul>
            </div>

            <div className={styles.footerSection}>
              <h3 className="cursor-default">Apply</h3>
              <ul className={styles.footerList}>
                <li>
                  <a
                    onClick={(e) => {
                      router.push("/admission_online");
                      e.preventDefault();
                    }}
                  >
                    Admission Online (Education)
                  </a>
                </li>
                <li>
                  <a
                    onClick={(e) => {
                      router.push("/apply_online");
                      e.preventDefault();
                    }}
                  >
                    Apply Online (Study Abroad)
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <div className={styles.footerbottom_up}>
              <div className={styles.connectWithUs}>
                <span>
                  <p className={styles.connect_with_us}>Connect with us :</p>
                </span>
                <a href="mailto:info@mentors.com.bd">
                  <img src="/images/social_media/gmail.png" alt="Gmail" />
                </a>
                <a href="https://www.youtube.com/channel/UCUuhh02bJ5Uj0_Cczbbavag">
                  <img src="/images/social_media/youtube.png" alt="Youtube" />
                </a>
                <a href="https://bd.linkedin.com/company/mentorseducation">
                  <img src="/images/social_media/linkedin.png" alt="LinkedIn" />
                </a>
                <a href="https://www.facebook.com/Mentorsbd">
                  <img src="/images/social_media/facebook.png" alt="Facebook" />
                </a>
                {/* <a href="#">
                  <img src="/images/social_media/whatsapp.png" alt="WhatsApp" />
                </a> */}
                <a href="https://www.instagram.com/mentorsgram/">
                  <img
                    src="/images/social_media/instagram.png"
                    alt="Instagram"
                  />
                </a>
              </div>
              <div className={styles.officeLocation}>
                <span>
                  <p className={styles.office_location_p}>Office Location :</p>
                </span>
                <div className={styles.officeLocation}>
                  <span className={styles.officeLocation_con}>
                    <img
                      src="/images/country/bangladesh.png"
                      alt="Bangladesh"
                    />
                    <p className={styles.officeLocation_country}> Bangladesh</p>
                  </span>
                  <span className={styles.officeLocation_con}>
                    <img src="/images/country/australia.png" alt="Australia" />
                    <p className={styles.officeLocation_country}>Australia </p>
                  </span>
                  <span className={styles.officeLocation_con}>
                    <img src="/images/country/usa.png" alt="USA" />
                    <p className={styles.officeLocation_country}> USA</p>
                  </span>
                </div>
              </div>
            </div>
            <div className={styles.copyright}>
              <span>
                <p className={styles.copyright_p}>
                  Copyright © 1996 - {currentYear || "2025"}. All Rights
                  Reserved by Mentors&apos;.
                </p>
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
