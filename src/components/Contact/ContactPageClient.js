"use client";

import React from "react";
import MessageBox from "@/components/MessageBox/MessageBox";
import Contact from "@/components/Contact/Contact";
import styles from "@/app/contact/contact.module.css";
import BreadcrumbBanner from '../Breadcrumb/BreadcrumbBanner';

const ContactPageClient = () => {
    const location_inside_dhaka = [
        {
            is_main: 1,
            id: 1,
            title: "Kalabagan",
            address: "166/1 Mirpur Road (Beside Dolphin Goli), Kalabagan,Dhaka-1205.",
            educationNumbers: ['48116710', '58151198', '01713243401', '01713243403'],
            studyAbroadNumbers: ['01713243421', '01713243425', '01713243427', '01713243422'],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors'+Kalabagan+Branch/@23.7505055,90.3741213,17z/data=!3m1!4b1!4m6!3m5!1s0x3755b8b20f2956d7:0x7c4a9096204b38b0!8m2!3d23.7505007!4d90.3789922!16s%2Fg%2F11g6nbxwx5?entry=ttu",
        },
        {
            is_main: 1,
            id: 2,
            title: "Banai",
            address: "Taneem Square (1st Fl), 158/E Kamal Ataturk Avenue,Banani, Dhaka-1213.",
            studyAbroadNumbers: ['01713243416', '01713243424'],
            educationNumbers: ['48811738', '01713243428', '01713243429', '01713243430'],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors'+Banani+(%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A6%B8+%E0%A6%AC%E0%A6%A8%E0%A6%BE%E0%A6%A8%E0%A7%80)+%26+British+Council+IELTS+Test+Venue/@23.7932821,90.4063273,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c70d084f00ab:0x687f0286b0907ba3!8m2!3d23.7932772!4d90.4089022!16s%2Fg%2F11bz0b9001?entry=ttu",
        },
        {
            is_main: 1,
            id: 3,
            title: "Mouchak",
            address: "128/2 New Circular Road (West Side of Mouchak Market), Mouchak,Dhaka-1219.",
            studyAbroadNumbers: ['01713243409', '01713243415'],
            educationNumbers: ['222238059', '01713243405', '01701215990'],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors'+Mouchak/@23.7461825,90.4084931,17z/data=!3m1!4b1!4m6!3m5!1s0x3755b889942b72b5:0x76c9c1180531145d!8m2!3d23.7461776!4d90.411068!16s%2Fg%2F1pp2tklf4?entry=ttu",
        },
        {
            is_main: 1,
            id: 4,
            title: "Mirpur",
            address: "House 14, Main Road Section 7 (Beside Mirpur 11 Central Mosque), Pallabi, Mirpur, Dhaka.",
            studyAbroadNumbers: ['01713243437', '01701215957'],
            educationNumbers: ['58050271', '01713243435', '01713243436', '01701215992'],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors'+Mirpur+(%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A6%B8+%E0%A6%AE%E0%A6%BF%E0%A6%B0%E0%A6%AA%E0%A7%81%E0%A6%B0)+%26+British+Council+IELTS+Test+Venue/@23.8177313,90.3627908,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c125f55c7003:0x492b1c2ede8128f9!8m2!3d23.8177264!4d90.3653657!16s%2Fg%2F11cs9yskpq?entry=ttu",
        },
        {
            is_main: 1,
            id: 5,
            title: "Uttara-1",
            address: "Level 4, Millenium Tower, House- 02, Road- 07, Sector- 03, Uttara, Dhaka",
            studyAbroadNumbers: ['01713384398'],
            educationNumbers: ['8933410-11', '01713243438', '01713243439'],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors'+Uttara+(%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A6%B8+%E0%A6%89%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A6%BE)+Campus+1+%26+British+Council+IELTS+Test+Venue/@23.8645623,90.3940119,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c42464fe4945:0xad6fa642e602aad1!8m2!3d23.8645575!4d90.3988828!16s%2Fg%2F11b_00mj66?entry=ttu",
        },
        {
            is_main: 1,
            id: 6,
            title: "Uttara-2",
            address: "Level-7, Plot 17, Sonarga Jonopoth, Sector-13, Uttara",
            studyAbroadNumbers: ['01713243420'],
            educationNumbers: ['48959796', '01701215984', '01701215994'],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors'+Uttara+(%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A6%B8+%E0%A6%89%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A6%BE)+Campus+2/@23.8741225,90.3889954,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c52be1a75379:0x3582b96dea65afa6!8m2!3d23.8741176!4d90.3915703!16s%2Fg%2F11pv5r7r8h?entry=ttu",
        },
        {
            is_main: 1,
            id: 7,
            title: "Chattogram",
            address: "Mannan Bhaban, 156 Nur Ahmed Road, Jubilee Road, Chattogram, Postal Code: 4000.",
            educationNumbers: ['01713243432'],
            studyAbroadNumbers: ['01713206698'],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors'+Chittagong+Branch/@22.3419149,91.8250186,17z/data=!3m1!4b1!4m6!3m5!1s0x30acd8853265551d:0x4a9db1c8e0df5e2!8m2!3d22.34191!4d91.8275935!16s%2Fg%2F11dx9xgrwz?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
        },
    ];
    const location_outside_dhaka = [

        {
            is_main: 0,
            id: 1,
            title: "Sylhet",
            address: "Alhamra (6th Floor), Zindabazar, Sylhet.",
            educationNumbers: ['01713243426'],
            studyAbroadNumbers: [],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors+Sylhet/@24.8973212,91.8654648,17z/data=!3m2!4b1!5s0x3750552a724e8e31:0xff9c237d128139e2!4m6!3m5!1s0x3750552bc9ae9563:0xcffd4a86f801b49a!8m2!3d24.8973164!4d91.8680397!16s%2Fg%2F1hc39h4dz?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
        },
        {
            is_main: 0,
            id: 2,
            title: "Rajshahi",
            address: "Giyas Plaza (2nd Floor), Shaheb Bazar, Zero Point, Rajshahi.",
            educationNumbers: ['01713384394'],
            studyAbroadNumbers: [],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/MENTORS'+Rajshahi+Branch/@24.3531545,88.5808735,13.67z/data=!4m10!1m2!2m1!1sMentors+Rajshahi!3m6!1s0x39fbef006807cdcf:0xb54db9edebc6bf02!8m2!3d24.3649228!4d88.6010454!15sChBNZW50b3JzIFJhanNoYWhpWhIiEG1lbnRvcnMgcmFqc2hhaGmSARBlZHVjYXRpb25fY2VudGVymgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVVI2Y2kxRWFEaEJSUkFC4AEA!16s%2Fg%2F11y2bymd5d?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
        },
        {
            is_main: 0,
            id: 3,
            title: "Moulvibazar",
            address: "Court Road, Aptech Computer Education, Moulvibazar.",
            educationNumbers: ['01713384392'],
            studyAbroadNumbers: [],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors'+Education,+Moulvibazar/@24.4897105,91.7737278,17.87z/data=!4m6!3m5!1s0x375174ea83420c7d:0xa4405655a4b6e221!8m2!3d24.4897434!4d91.7752245!16s%2Fg%2F11bc8d7cq0?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
        },
        {
            is_main: 0,
            id: 4,
            title: "Rangpur",
            address: "Joy Tower, House# 02, Road# 01, Dhap Engineer Para Near RDRS Mor, Rangpur.",
            educationNumbers: ['01713384393'],
            studyAbroadNumbers: [],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors'+In+Rangpur+-+Official+%26+Authorized+Branch,+IELTS+Exam+Center+in+Rangpur+Division/@25.758892,89.2378035,17z/data=!4m10!1m2!2m1!1sMentors+Rangpur!3m6!1s0x39e3318e5bacc9c3:0x92b7e6d39f80fca6!8m2!3d25.7609769!4d89.2412053!15sCg9NZW50b3JzIFJhbmdwdXJaESIPbWVudG9ycyByYW5ncHVykgEQZWR1Y2F0aW9uX2NlbnRlcuABAA!16s%2Fg%2F11pzy0pjrh?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
        },
        {
            is_main: 0,
            id: 5,
            title: "Khulna",
            address: "Milton Tower, 64 KDA Avenue, 2nd Floor (Tetul Tola Mor), Khulna.",
            educationNumbers: ['01973892592'],
            studyAbroadNumbers: [],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/Mentors%E2%80%99+Khulna/@22.8184103,89.5035436,13z/data=!4m10!1m2!2m1!1sMentors+Khulna!3m6!1s0x39ff91eeabd8fdf9:0x60606211e044dab!8m2!3d22.8184103!4d89.5530678!15sCg5NZW50b3JzIEtodWxuYZIBEGVkdWNhdGlvbl9jZW50ZXLgAQA!16s%2Fg%2F11v5wln175?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
        },
        {
            is_main: 0,
            id: 6,
            title: "Faridpur",
            address: "Ashik View 3rd Floor, In front of Rainbow School, Jhiltuli, Faridpur.",
            educationNumbers: ['01329640895', '01329640896'],
            studyAbroadNumbers: [],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/%E0%A6%8F%E0%A6%B2%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B8%E0%A6%BE%E0%A6%B0+%E0%A6%8F%E0%A6%95%E0%A6%BE%E0%A6%A1%E0%A7%87%E0%A6%AE%E0%A6%BF%E0%A6%95+%E0%A6%93+%E0%A6%8F%E0%A6%A1%E0%A6%AE%E0%A6%BF%E0%A6%B6%E0%A6%A8+%E0%A6%95%E0%A7%87%E0%A7%9F%E0%A6%BE%E0%A6%B0/@23.6001991,89.8324271,17z/data=!4m10!1m2!2m1!1sAshik+View+,jhilatuli,+faridpur!3m6!1s0x39fe3b91bc29f579:0x6ae57c11fc3da35d!8m2!3d23.6001991!4d89.8368045!15sCh5Bc2hpayBWaWV3ICxqaGlsdHVsaSwgZmFyaWRwdXKSARZlZHVjYXRpb25hbF9jb25zdWx0YW504AEA!16s%2Fg%2F11v_4r_69s?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
        },

    ];
    const location_outside_country = [
        {
            is_main: 0,
            id: 1,
            title: "USA",
            address: "2501 Hunter Place, Suite 201 Woodbridge, VA 22192",
            phone: ['01713243420'],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/2501+Hunter+Pl+Suite+201,+Woodbridge,+VA+22192,+USA/@38.6595669,-77.3011222,21z/data=!4m6!3m5!1s0x89b65665a7aeaaab:0xb76e83820fbe8a5a!8m2!3d38.6595537!4d-77.3010077!16s%2Fg%2F11mbng7f2b?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
        },
        {
            is_main: 0,
            id: 2,
            title: "Australia",
            address: "28 Patricia Loop, Keysborough, VIC 3173",
            phone: ['01713243420'],
            email: "info@mentors.com.bd",
            url: "https://www.google.com/maps/place/28+Patricia+Lp,+Keysborough+VIC+3173,+Australia/@-38.0044002,145.1695505,17z/data=!3m1!4b1!4m6!3m5!1s0x6ad6130f8cb9e96d:0x3062e22d00fe9fc5!8m2!3d-38.0044045!4d145.1721254!16s%2Fg%2F11l76hdzqd?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
        },
    ];

    return (
        <div>
            <BreadcrumbBanner title="Contact Us"  />

            <div className='ic_container'>
                <div className={styles.messageBox}>
                    <div>
                        <h3 className="fs_40">Or visit<br /> one of our branches</h3>
                        <p className="fs_18">
                            Planning on getting admitted to mentors? <br />
                            Visit any of our offices to get yourself admitted.
                        </p>
                    </div>
                    <div><MessageBox /></div>
                </div>
                <div>
                    {/* <h1 className="fs_40 cl_white">Our Other Branches</h1> */}
                    <div className={styles.locations}>
                        {location_inside_dhaka.map(center => (
                            <Contact
                                key={center.id}
                                title={center.title}
                                address={center.address}
                                studyAbroadNumbers={center.studyAbroadNumbers}
                                educationNumbers={center.educationNumbers}
                                email={center.email}
                                url={center.url}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div className={styles.background}>
                <div className='ic_container_grey'>
                    <h1 className="fs_40 ">Our Other Branches</h1>
                    <div className={styles.locations}>
                        {location_outside_dhaka.map(center => (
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
                    <h1 className="fs_40">Overseas Office</h1>
                    <div className={styles.locations}>
                        {location_outside_country.map(center => (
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
                    <h1 className="fs_40 txt_center">Find us here...</h1>
                </div>

                <div className={styles.map}>
                    <img src='/images/slip2.png' className={styles.slip}></img>


                </div>
            </div>

        </div>

    );
}


export default ContactPageClient;
