"use client";

import React, { forwardRef } from "react";
import Contact from "@/components/Contact/Contact";
import styles from "@/app/contact/contact.module.css";

const OtherLocation = forwardRef((props, ref) => {
  const location_outside_dhaka = [
    {
      is_main: 0,
      id: 1,
      title: "Chattogram",
      address:
        "Mannan Bhaban, 156 Nur Ahmed Road, Jubilee Road, Chattogram, Postal Code: 4000.",
      educationNumbers: ["01713243432", "01688454545"],
      studyAbroadNumbers: ["01713206698"],
      email: "info@mentors.com.bd",
      url: "https://www.google.com/maps/place/Mentors'+Chittagong+Branch/@22.3419149,91.8250186,17z/data=!3m1!4b1!4m6!3m5!1s0x30acd8853265551d:0x4a9db1c8e0df5e2!8m2!3d22.34191!4d91.8275935!16s%2Fg%2F11dx9xgrwz?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D",
    },
    {
      is_main: 0,
      id: 2,
      title: "Khulna",
      address:
        "Milton Tower, 64 KDA Avenue, 2nd Floor (Tetul Tola Mor), Khulna.",
      educationNumbers: ["01973892592"],
      studyAbroadNumbers: [],
      email: "info@mentors.com.bd",
      url: "https://www.google.com/maps/place/Mentors%E2%80%99+Khulna/@22.8184103,89.5035436,13z/data=!4m10!1m2!2m1!1sMentors+Khulna!3m6!1s0x39ff91eeabd8fdf9:0x60606211e044dab!8m2!3d22.8184103!4d89.5530678!15sCg5NZW50b3JzIEtodWxuYZIBEGVkdWNhdGlvbl9jZW50ZXLgAQA!16s%2Fg%2F11v5wln175?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D",
    },
    {
      is_main: 0,
      id: 3,
      title: "Rangpur",
      address:
        "Joy Tower, House# 02, Road# 01, Dhap Engineer Para Near RDRS Mor, Rangpur.",
      educationNumbers: ["01713384393"],
      studyAbroadNumbers: [],
      email: "info@mentors.com.bd",
      url: "https://www.google.com/maps/place/Mentors'+In+Rangpur+-+Official+%26+Authorized+Branch,+IELTS+Exam+Center+in+Rangpur+Division/@25.758892,89.2378035,17z/data=!4m10!1m2!2m1!1sMentors+Rangpur!3m6!1s0x39e3318e5bacc9c3:0x92b7e6d39f80fca6!8m2!3d25.7609769!4d89.2412053!15sCg9NZW50b3JzIFJhbmdwdXJaESIPbWVudG9ycyByYW5ncHVykgEQZWR1Y2F0aW9uX2NlbnRlcuABAA!16s%2Fg%2F11pzy0pjrh?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D",
    },
    {
      is_main: 0,
      id: 4,
      title: "Faridpur",
      address:
        "Ashik View 3rd Floor, In front of Rainbow School, Jhiltuli, Faridpur.",
      educationNumbers: ["01329640895", "01329640896"],
      studyAbroadNumbers: [],
      email: "info@mentors.com.bd",
      url: "https://www.google.com/maps/place/%E0%A6%8F%E0%A6%B2%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B8%E0%A6%BE%E0%A6%B0+%E0%A6%8F%E0%A6%95%E0%A6%BE%E0%A6%A1%E0%A7%87%E0%A6%AE%E0%A6%BF%E0%A6%95+%E0%A6%93+%E0%A6%8F%E0%A6%A1%E0%A6%AE%E0%A6%BF%E0%A6%B6%E0%A6%A8+%E0%A6%95%E0%A7%87%E0%A7%9F%E0%A6%BE%E0%A6%B0/@23.6001991,89.8324271,17z/data=!4m10!1m2!2m1!1sAshik+View+,jhilatuli,+faridpur!3m6!1s0x39fe3b91bc29f579:0x6ae57c11fc3da35d!8m2!3d23.6001991!4d89.8368045!15sCh5Bc2hpayBWaWV3ICxqaGlsdHVsaSwgZmFyaWRwdXKSARZlZHVjYXRpb25hbF9jb25zdWx0YW504AEA!16s%2Fg%2F11v_4r_69s?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D",
    },
    {
      is_main: 0,
      id: 5,
      title: "Rajshahi",
      address: "Giyas Plaza (2nd Floor), Shaheb Bazar, Zero Point, Rajshahi.",
      educationNumbers: ["01713384394"],
      studyAbroadNumbers: [],
      email: "info@mentors.com.bd",
      url: "https://www.google.com/maps/place/MENTORS'+Rajshahi+Branch/@24.3531545,88.5808735,13.67z/data=!4m10!1m2!2m1!1sMentors+Rajshahi!3m6!1s0x39fbef006807cdcf:0xb54db9edebc6bf02!8m2!3d24.3649228!4d88.6010454!15sChBNZW50b3JzIFJhanNoYWhpWhIiEG1lbnRvcnMgcmFqc2hhaGmSARBlZHVjYXRpb25fY2VudGVymgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVVI2Y2kxRWFEaEJSUkFC4AEA!16s%2Fg%2F11y2bymd5d?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D",
    },
    // {
    //   is_main: 0,
    //   id: 6,
    //   title: "Sylhet",
    //   address: "Alhamra (6th Floor), Zindabazar, Sylhet.",
    //   educationNumbers: ["01713243426"],
    //   studyAbroadNumbers: [],
    //   email: "info@mentors.com.bd",
    //   url: "https://www.google.com/maps/place/Mentors+Sylhet/@24.8973212,91.8654648,17z/data=!3m2!4b1!5s0x3750552a724e8e31:0xff9c237d128139e2!4m6!3m5!1s0x3750552bc9ae9563:0xcffd4a86f801b49a!8m2!3d24.8973164!4d91.8680397!16s%2Fg%2F1hc39h4dz?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D",
    // },
    {
      is_main: 0,
      id: 6,
      title: "Moulvibazar",
      address: "Court Road, Aptech Computer Education, Moulvibazar.",
      educationNumbers: ["01713384392"],
      studyAbroadNumbers: [],
      email: "info@mentors.com.bd",
      url: "https://www.google.com/maps/place/Mentors'+Education,+Moulvibazar/@24.4897105,91.7737278,17.87z/data=!4m6!3m5!1s0x375174ea83420c7d:0xa4405655a4b6e221!8m2!3d24.4897434!4d91.7752245!16s%2Fg%2F11bc8d7cq0?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D",
    },
  ];
  const location_outside_country = [
    {
      is_main: 0,
      id: 1,
      title: "USA",
      address: "2501 Hunter Place, Suite 201 Woodbridge, VA 22192",
      phone: ["703-705-4042"],
      email: "info@mentors.com.bd",
      url: "https://www.google.com/maps/place/2501+Hunter+Pl+Suite+201,+Woodbridge,+VA+22192,+USA/@38.6595669,-77.3011222,21z/data=!4m6!3m5!1s0x89b65665a7aeaaab:0xb76e83820fbe8a5a!8m2!3d38.6595537!4d-77.3010077!16s%2Fg%2F11mbng7f2b?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D",
    },
    {
      is_main: 0,
      id: 2,
      title: "Australia",
      address: "25 Soho Court, Keysborough VIC 3173, Melbourne, Australia",
      phone: "",
      email: "info@mentors.com.bd",
      url: "https://maps.app.goo.gl/QmZ5N6uZfZd7zJG68",
    },
  ];

  return (
    <div ref={ref}>
      <div className={styles.background}>
        <div className="bg-white mb-12">
          <h1 className="fs_40 text-center mt-20">Our Other Branches</h1>
          <div className={styles.locations}>
            {location_outside_dhaka.map((center) => (
              <Contact
                key={center.id}
                is_main={center.is_main}
                title={center.title}
                address={center.address}
                educationNumbers={center.educationNumbers}
                email={center.email}
                url={center.url}
              />
            ))}
          </div>
          <h1 className="fs_40 text-center mt-20">Overseas Office</h1>
          <div className={styles.locations}>
            {location_outside_country.map((center) => (
              <Contact
                key={center.id}
                is_main={center.is_main}
                title={center.title}
                address={center.address}
                phone={center.phone}
                url={center.url}
                email={center.email}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});
OtherLocation.displayName = "OtherLocation";

export default OtherLocation;
