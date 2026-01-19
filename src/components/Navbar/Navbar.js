"use client";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCaretDown,
  faSearch,
  faTimes,
  faBars,
  faPhoneVolume,
  faPenToSquare,
  faCaretRight,
  faHome,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Dropdown } from "antd";
import { useLeadCollectModal } from "@/contexts/LeadCollectModalContext";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { openModal } = useLeadCollectModal();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState({
    education: false,
    studyAbroad: false,
    mentors_learning: false,
    test_centers: false,
  });
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [navLinksOpen, setNavLinksOpen] = useState(false);
  const [open, setOpen] = useState(false);

  const toggleSearch = () => {
    if (searchOpen) {
      setSuggestions([]);
    } else if (searchQuery.trim().length > 0) {
      updateSuggestions(searchQuery);
    }
    setSearchOpen(!searchOpen);
  };

  const updateSuggestions = (query) => {
    const filteredSuggestions = educationItems.filter((item) =>
      item.text.toLowerCase().includes(query.toLowerCase())
    );
    setSuggestions(filteredSuggestions);
  };

  const handleDropdownToggle = (menu) => {
    if (window.innerWidth <= 767) {
      setDropdownOpen({
        education: false,
        studyAbroad: false,
        mentors_learning: false,
        test_centers: false,
        [menu]: !dropdownOpen[menu],
      });
    }
  };

  const handleDropdownEnter = (menu) => {
    if (window.innerWidth > 767) {
      setDropdownOpen({
        education: false,
        studyAbroad: false,
        mentors_learning: false,
        test_centers: false,
        [menu]: true,
      });
    }
    if (menu === "test_centers") {
      setDropdownOpen({
        education: false,
        studyAbroad: false,
        mentors_learning: false,
        test_centers: false,
        [menu]: true,
      });
    }
  };

  const handleDropdownLeave = (menu) => {
    if (window.innerWidth > 767) {
      setDropdownOpen((prevState) => ({ ...prevState, [menu]: false }));
    }
  };
  const toggleNavLinks = () => setNavLinksOpen(!navLinksOpen);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 0) {
      updateSuggestions(query);
    } else {
      setSuggestions([]);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") {
      if (suggestions.length > 0) {
        router.push(suggestions[0].url);
      } else {
        toast.error("Result not found", {
          position: "top-right",
          autoClose: 2000,
        });
      }
    }
  };
  const educationItems = [
    { text: "IELTS", url: "/courses/ielts" },
    { text: "Spoken English", url: "/courses/spoken-english" },
    { text: "Advanced Writing", url: "/courses/advanced-writing-course" },
    { text: "Grammar & Writing", url: "/courses/grammar_writing" },
    { text: "After SSC English", url: "/courses/after_ssc_english" },
    { text: "GED", url: "/courses/ged" },
    { text: "IBA-BBA", url: "/courses/iba_bba" },
    { text: "IBA-MBA", url: "/courses/iba_mba" },
    { text: "Kid's English", url: "/courses/kids_english" },
    { text: "PTE", url: "/courses/pte" },
    { text: "SAT", url: "/courses/sat" },
  ];

  const studyAbroadItems = [
    { text: "USA", url: "/studyabroad/usa" },
    { text: "Australia", url: "/studyabroad/australia" },
    { text: "Malaysia", url: "/studyabroad/malaysia" },
    { text: "UK", url: "/studyabroad/uk" },
    { text: "Canada", url: "/studyabroad/canada" },
    { text: "Japan", url: "/studyabroad/japan" },
    { text: "New Zealand", url: "/studyabroad/newzealand" },
    { text: "Sweden", url: "/studyabroad/sweden" },
    { text: "Denmark", url: "/studyabroad/denmark" },
    { text: "Ireland", url: "/studyabroad/ireland" },
  ];

  const ieltsBranches = [
    {
      branchName: "Kalabagan",
      branchUrl: "/ielts/kalabagan",
      address: "166/1 Mirpur Road (Beside Dolphin Goli), Kalabagan,Dhaka-1205.",
      education: "48116710, 58151198,01713243401, 01713243403",
      educationFBPageLink: "https://www.facebook.com/Mentorsbd",
      studyAbroad:
        "01713243421, 01713243425, 01713243427, 01713243422,Whatsapp: 01713243411",
      studyAbroadFBPageLink: "https://www.facebook.com/MentorsSA",
      email: "info@mentors.com.bd",
    },
    {
      branchName: "Uttara - 1",
      branchUrl: "/ielts/uttara-1",
      address:
        "Level 4, Millenium Tower, House- 02, Road- 07, Sector- 03, Uttara, Dhaka",
      education: "8933410-11,01713243438, 01713243439",
      educationFBPageLink: "https://www.facebook.com/Mentorsbd",
      studyAbroad: "01713243420",
      studyAbroadFBPageLink: "https://www.facebook.com/MentorsSA",
      email: "info@mentors.com.bd",
    },
    {
      branchName: "Uttara - 2",
      branchUrl: "/ielts/uttara-2",
      address: "Level-7, Plot 17, Sonarga Jonopoth, Sector-13, Uttara",
      education: "48959796,01701215984, 01701215994",
      educationFBPageLink: "https://www.facebook.com/Mentorsbd",
      studyAbroad: "01713384398",
      studyAbroadFBPageLink: "https://www.facebook.com/MentorsSA",
      email: "info@mentors.com.bd",
    },
    {
      branchName: "Mirpur",
      branchUrl: "/ielts/mirpur",
      address:
        "House 14, Main Road Section 7 (Beside Mirpur 11 Central Mosque), Pallabi, Mirpur, Dhaka.",
      education: "58050271,01713243435, 01713243436, 01701215992",
      educationFBPageLink: "https://www.facebook.com/Mentorsbd",
      studyAbroad: "01713243437, 01701215957",
      studyAbroadFBPageLink: "https://www.facebook.com/MentorsSA",
      email: "info@mentors.com.bd",
    },
    {
      branchName: "Banani",
      branchUrl: "/ielts/banani",
      address:
        "Taneem Square (1st Fl), 158/E Kamal Ataturk Avenue, Banani, Dhaka-1213.",
      education: "48811738,01713243428, 01713243429, 01713243430",
      educationFBPageLink: "https://www.facebook.com/Mentorsbd",
      studyAbroad: "01713243416",
      studyAbroadFBPageLink: "https://www.facebook.com/MentorsSA",
      email: "info@mentors.com.bd",
    },
    {
      branchName: "Wari",
      branchUrl: "/ielts/wari",
      address: "7 Folder Street (Wari Abed High School Building) Wari, Dhaka",
      education: "01713243404",
      educationFBPageLink: "https://www.facebook.com/Mentorsbd",
      studyAbroad: "01713243420",
      studyAbroadFBPageLink: "https://www.facebook.com/MentorsSA",
      email: "info@mentors.com.bd",
    },
  ];
  const GEDBranches = [
    {
      branchName: "Kalabagan",
      branchUrl: "/ged/kalabagan",
      address: "166/1 Mirpur Road (Beside Dolphin Goli), Kalabagan,Dhaka-1205.",
      education: "48116710, 58151198,01713243401, 01713243403",
      educationFBPageLink: "https://www.facebook.com/Mentorsbd",
      studyAbroad:
        "01713243421, 01713243425, 01713243427, 01713243422,Whatsapp: 01713243411",
      studyAbroadFBPageLink: "https://www.facebook.com/MentorsSA",
      email: "info@mentors.com.bd",
    },
    {
      branchName: "Chittagong",
      branchUrl: "/ged/chittagong",
      address:
        "Mannan Bhaban 156, Nur Ahmed Road, Jubilee Road, Chattogram, Postal Code: 4000",
      education: "01713243432",
      educationFBPageLink: "https://www.facebook.com/Mentorsbd",
      studyAbroad: "01713206698",
      studyAbroadFBPageLink: "https://www.facebook.com/MentorsSA",
      email: "info@mentors.com.bd",
    },
  ];
  const PTEBranches = [
    {
      branchName: "Chittagong",
      branchUrl: "/pte/chittagong",
      address:
        "Mannan Bhaban 156, Nur Ahmed Road, Jubilee Road, Chattogram, Postal Code: 4000",
      education: "01713243432",
      educationFBPageLink: "https://www.facebook.com/Mentorsbd",
      studyAbroad: "01713206698",
      studyAbroadFBPageLink: "https://www.facebook.com/MentorsSA",
      email: "info@mentors.com.bd",
    },
  ];
  const closeAllMenus = () => {
    setOpen(false);
    setActiveSubMenu(null);
  };

  const handleSubMenuClick = (item) => {
    const queryParams = new URLSearchParams({
      name: item?.label,
      address: item?.address,
      email: item?.email,
      phone: item?.education,
      imageLink: item?.imageLink,
    }).toString();

    closeAllMenus();
    toggleNavLinks?.();

    router.push(`/branch_details/${item.label}?${queryParams}`);
  };

  const items = [
    {
      key: "1",
      label: "IELTS",
      children: [
        {
          key: "1-1",
          label: "Kalabagan",
          address:
            "166/1 Mirpur Road (Beside Dolphin Goli), Kalabagan,Dhaka-1205.",
          education: "48116710, 58151198,01713243401, 01713243403",
          email: "info@mentors.com.bd",
          imageLink: "/images/Test_Center/2.JPG",
        },
        {
          key: "1-2",
          label: "Uttara - 1",
          address:
            "Level 4, Millenium Tower, House- 02, Road- 07, Sector- 03, Uttara, Dhaka",
          education: "8933410-11,01713243438, 01713243439",
          email: "info@mentors.com.bd",
          imageLink: "/images/Test_Center/3.JPG",
        },
        {
          key: "1-3",
          label: "Uttara - 2",
          address: "Level-7, Plot 17, Sonarga Jonopoth, Sector-13, Uttara",
          education: "48959796,01701215984, 01701215994",
          email: "info@mentors.com.bd",
          imageLink: "/images/Test_Center/1.JPG",
        },
        {
          key: "1-4",
          label: "Mirpur",
          address:
            "House 14, Main Road Section 7 (Beside Mirpur 11 Central Mosque), Pallabi, Mirpur, Dhaka.",
          education: "58050271,01713243435, 01713243436, 01701215992",
          email: "info@mentors.com.bd",
          imageLink: "/images/Test_Center/4.JPG",
        },
        {
          key: "1-5",
          label: "Banani",
          address:
            "Taneem Square (1st Fl), 158/E Kamal Ataturk Avenue, Banani, Dhaka-1213.",
          education: "48811738,01713243428, 01713243429, 01713243430",
          email: "info@mentors.com.bd",
          imageLink: "/images/Test_Center/5.JPG",
        },
        {
          key: "1-6",
          label: "Wari",
          address:
            "7 Folder Street (Wari Abed High School Building) Wari, Dhaka",
          education: "01713243404",
          email: "info@mentors.com.bd",
          imageLink: "/images/Test_Center/6.JPG",
        },
      ],
    },
    {
      key: "2",
      label: "GED",
      children: [
        {
          key: "2-1",
          label: "Kalabagan",
          address:
            "166/1 Mirpur Road (Beside Dolphin Goli), Kalabagan,Dhaka-1205.",
          education: "48116710, 58151198,01713243401, 01713243403",
          email: "info@mentors.com.bd",
          imageLink: "/images/Test_Center/12.JPG",
        },
        {
          key: "2-2",
          label: "Chittagong",
          address:
            "Mannan Bhaban 156, Nur Ahmed Road, Jubilee Road, Chattogram, Postal Code: 4000",
          education: "01713243432, 01688454545",
          email: "info@mentors.com.bd",
          imageLink: "/images/Test_Center/17.JPG",
        },
      ],
    },
    {
      key: "3",
      label: "PTE",
      children: [
        {
          key: "3-1",
          label: "Chittagong",
          address:
            "Mannan Bhaban 156, Nur Ahmed Road, Jubilee Road, Chattogram, Postal Code: 4000",
          education: "01713243432",
          email: "info@mentors.com.bd",
          imageLink: "/images/Test_Center/17.JPG",
        },
      ],
    },
  ];

  const handleCall = () => {
    window.location.href = "tel:09610883388";
  };

  const courses = [
    "IELTS",
    "Spoken English",
    "Advanced Writing",
    "Grammar & Writing",
    "After SSC English",
    "GED",
    "IBA-BBA",
    "IBA-MBA",
    "Kid's English",
    "PTE",
    "SAT"
  ];

  const handleApplyOnline = (e) => {
    e.preventDefault();
    const modalConfig = {
      title: "Apply Online",
      pages: [
        {
          id: "page1",
          headerText: "Enter your phone number",
          fields: [
            { name: "phone", label: "Phone Number", type: "tel", required: true }
          ],
          showBack: false,
          nextButton: { text: "Next", icon: ">" }
        },
        {
          id: "page2",
          headerText: "What should we call you?",
          fields: [
            { name: "fullName", label: "Full Name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: false }
          ],
          showBack: true,
          backButton: { text: "Back", icon: "<" },
          nextButton: { text: "Next", icon: ">" }
        },
        {
          id: "page3",
          headerText: "You're almost done...",
          fields: [
            { name: "interestedCourse", label: "Interested Course", type: "text", required: true }
          ],
          showBack: true,
          backButton: { text: "Back", icon: "<" },
          nextButton: { text: "Next", icon: ">" }
        }
      ],
      submitPage: {
        headerText: "We'll reach out to you soon!",
        submitButton: { text: "Submit", icon: "paper-plane" },
        additionalLink: { text: "Explore Free Courses", url: "https://mentorslearning.com", icon: "compass" },
        hideDownloadButton: true
      }
    };

    openModal(
      {
        modalConfig,
        apiEndpoint: "/api/lead-collect",
        downloadUrl: "#",
        buttonText: "Download Now"
      },
      {
        sourcePage: pathname || "/",
        buttonText: "Apply Online",
        ctaId: "navbar_apply_online"
      }
    );
  };

  const handleFreeCourses = (e) => {
    e.preventDefault();
    const modalConfig = {
      title: "Free Courses",
      pages: [
        {
          id: "page1",
          headerText: "Enter your phone number",
          fields: [
            { name: "phone", label: "Phone Number", type: "tel", required: true }
          ],
          showBack: false,
          nextButton: { text: "Next", icon: ">" }
        },
        {
          id: "page2",
          headerText: "What should we call you?",
          fields: [
            { name: "fullName", label: "Full Name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: false }
          ],
          showBack: true,
          backButton: { text: "Back", icon: "<" },
          nextButton: { text: "Next", icon: ">" }
        },
        {
          id: "page3",
          headerText: "You're almost done...",
          fields: [
            { name: "interestedCourse", label: "Interested Course", type: "text", required: true }
          ],
          showBack: true,
          backButton: { text: "Back", icon: "<" },
          nextButton: { text: "Next", icon: ">" }
        }
      ],
      submitPage: {
        headerText: "We'll reach out to you soon!",
        submitButton: { text: "Submit", icon: "paper-plane" },
        redirectAfterSubmit: {
          url: "https://mentorslearning.com",
          target: "_blank",
          delay: 2000,
          message: "Redirecting you to free courses..."
        }
      }
    };

    openModal(
      {
        modalConfig,
        apiEndpoint: "/api/lead-collect",
        downloadUrl: "#",
        buttonText: "Download Now"
      },
      {
        sourcePage: pathname || "/",
        buttonText: "Free Courses",
        ctaId: "navbar_free_courses"
      }
    );
  };

  useEffect(() => {
    if (window.innerWidth <= 860) {
      const onScroll = () => {
        setNavLinksOpen(false);
      };

      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        window.removeEventListener("scroll", onScroll);
      };
    }
  }, []);

  const dropdownUI = (
    <div className="w-full bg-white border rounded-sm shadow-sm z-20">
      {items.map((item) => (
        <div
          key={item.key}
          className="relative group"
          onMouseEnter={() => setActiveSubMenu(item.key)}
          onMouseLeave={() => setActiveSubMenu(null)}
        >
          <button
            className="w-full flex items-center justify-between text-left text-[14px] 
                       px-5 py-1.5 bg-[#f9f9f9] hover:bg-gray-100 text-[#6b6b6b] 
                       hover:text-[#a00] border-b border-gray-200"
          >
            {item.label}
            <FontAwesomeIcon icon={faCaretRight} />
          </button>

          {activeSubMenu === item.key && (
            <div
              className="
                absolute 
                left-0 top-full
                lg:left-full lg:top-0
                bg-gray-50 border rounded-sm shadow-md z-30 
                w-full lg:w-auto
              "
            >
              {item.children.map((child) => (
                <button
                  key={child.key}
                  onClick={() => handleSubMenuClick(child)}
                  className="w-full text-left text-[14px] px-5 py-1.5 bg-[#f9f9f9]
                             hover:bg-gray-100 hover:text-[#a00] text-[#6b6b6b]
                             border-b border-gray-200"
                >
                  {child.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="sticky top-0 left-0 z-[1000]">
      <ToastContainer />

      <>
        <div className="bg-bgMain">
          <div className="ic_container_navbar">
            <nav className="flex flex-col md:flex-row justify-between items-center h-[55px] py-2 md:py-2.5 px-3 sm:px-4 md:px-5 lg:px-6 bg-bgMain text-black overflow-visible gap-2 sm:gap-3 md:gap-4 lg:gap-6">
              <div className="hidden md:flex items-center lg:text-sm  w-full md:w-auto">
                <div className="relative flex items-center bg-bgsecondary rounded-[20px] py-1.5 md:py-2 px-3 md:px-4 w-full md:w-[250px] lg:w-[300px] xl:w-[350px] ">
                  <i className="fi fi-br-search text-bodyText lg:text-xs text-sm md:text-base lg:text-lg mr-2 md:mr-2.5"></i>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onKeyDown={handleSearchKeyDown}
                    placeholder="Search Something.."
                    className="flex-1 border-none bg-transparent outline-none lg:text-xs sm:text-sm md:text-base text-bodyText placeholder-bodyText2"
                  />
                  {searchQuery && suggestions.length > 0 && (
                    <div className="absolute bg-white border border-gray-300 rounded w-full max-h-[200px] overflow-y-auto z-[99999] top-full left-0 shadow-sm">
                      {suggestions.map((suggestion, index) => (
                        <Link
                          key={index}
                          href={suggestion.url}
                          className="block py-2 px-4 no-underline text-black text-sm hover:bg-gray-100 cursor-pointer"
                        >
                          {suggestion.text}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="hidden md:flex items-center  gap-2 md:gap-3 lg:gap-4 xl:gap-5 flex-wrap justify-center md:justify-start">
                <a
                  href="tel:09610883388"
                  className="flex items-center gap-1.5 md:gap-2 text-headingcolor no-underline hover:opacity-80 transition-opacity text-xs lg:text-xs md:text-sm lg:text-base"
                >
                  <i className="fi fi-sr-phone-call text-sm md:text-base lg:text-lg text-headingcolor"></i>
                  <span className="font-medium text-headingcolor whitespace-nowrap">
                    09610883388
                  </span>
                </a>
                <button
                  onClick={handleFreeCourses}
                  className="bg-accent text-white border border-1 border-[#FF041D] py-1.5 md:py-2 lg:py-2.5 px-3 md:px-4 lg:px-5 xl:px-6 rounded-[50px] lg:text-xs md:text-sm lg:text-base font-medium cursor-pointer transition-transform duration-300 hover:translate-y-[-2px] whitespace-nowrap  "
                  style={{
                    animationName: 'pulseAccentShadow',
                    animationDuration: '4s',
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                    boxShadow: '0 2px 12px rgba(215, 25, 33, 0.4)'
                  }}
                >
                  Free Courses
                </button>
                <button
                  onClick={handleApplyOnline}
                  className="bg-accent text-white border border-1 border-[#FF041D] py-1.5 md:py-2 lg:py-2.5 px-3 md:px-4 lg:px-5 xl:px-6 rounded-[50px] lg:text-xs md:text-sm lg:text-base font-medium cursor-pointer transition-transform duration-300 hover:translate-y-[-2px] whitespace-nowrap "
                  style={{
                    animationName: 'pulseAccentShadow',
                    animationDuration: '3s',
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                    boxShadow: '0 2px 12px rgba(215, 25, 33, 0.4)'
                  }}
                >
                  Apply Online
                </button>
                
              </div>
            </nav>
          </div>
        </div>

        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="ic_container_navbar">
            <nav className="flex justify-between items-center py-2 md:py-2 px-3 sm:px-4 md:px-5 lg:px-6 bg-white text-black">
              <div className="flex items-center gap-3 sm:gap-4 md:gap-6 lg:gap-8">
                <div>
                  <Link href="/" className="no-underline">
                    <img
                      src={"/images/mentorsLogo.png"}
                      alt="Mentors Logo"
                      className="w-[120px] sm:w-[140px] md:w-[110px] lg:w-[140px] h-auto"
                    />
                  </Link>
                </div>
                <div className="hidden md:flex md:flex-row items-center gap-4 md:gap-5 lg:gap-6 xl:gap-8 pl-4 md:pl-6 lg:pl-8">
                  <div
                    className={`relative inline-block z-[100] ${dropdownOpen.education ? "" : ""
                      }`}
                    onMouseEnter={() => handleDropdownEnter("education")}
                    onMouseLeave={() => handleDropdownLeave("education")}
                    onClick={() => handleDropdownToggle("education")}
                  >
                    <Link
                      href="#"
                      className="text-bodyText py-2 md:py-2.5 px-3 md:px-4 lg:px-5 flex gap-1 no-underline text-sm md:text-sm lg:text-base font-medium whitespace-nowrap hover:text-accent transition-colors duration-300"
                    >
                      Courses <i className="pt-1 ml-1 text-xs md:text-sm lg:text-base fi fi-br-angle-down"></i>
                    </Link>
                    {dropdownOpen.education && (
                      <div className="static md:absolute bg-[#f9f9f9] min-w-[160px] md:min-w-[180px] lg:min-w-[200px] shadow-[0px_2px_4px_2px_rgba(0,0,0,0.1)] z-[1] max-h-[300px] overflow-y-auto block w-[95%] md:w-auto">
                        {educationItems.map((item, index) => (
                          <Link
                            onClick={toggleNavLinks}
                            key={index}
                            href={item.url}
                            className="mx-[4%] mb-0 block py-2 md:py-2.5 px-3 md:px-4 flex gap-1 text-bodyText no-underline text-sm md:text-base font-medium whitespace-nowrap hover:text-accent border-b-2 border-[#f2f2f2] transition-colors duration-300 md:mx-0 md:px-3"
                          >
                            {item.text}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  <Link
                    href="/batch_schedule"
                    className="no-underline text-bodyText text-sm md:text-sm lg:text-md font-medium transition-colors duration-300 hover:text-accent py-2"
                  >
                    Batch Schedule
                  </Link>
                  <Link
                    href="/course-fee"
                    className="no-underline text-bodyText text-sm md:text-sm lg:text-md font-medium transition-colors duration-300 hover:text-accent py-2"
                  >
                    Course Fees
                  </Link>
                </div>
              </div>
              <div className="flex flex-row items-center gap-2 sm:gap-3 md:gap-4">
                <button
                  onClick={() => window.open("https://mentorslearning.com/", "_blank")}
                  className="group bg-transparent border border-headingcolor text-headingcolor font-medium text-sm sm:text-sm md:text-md px-2 sm:px-2 md:px-6 py-2 rounded-[50px] hover:bg-black hover:border-black hover:text-white hover:pr-10 sm:hover:pr-12 md:hover:pr-14 transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2"
                >
                  <span>Online Learning</span>
                  <i className="fi fi-rr-arrow-small-right text-xl sm:text-2xl md:text-3xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[30px] sm:group-hover:max-w-[36px] md:group-hover:max-w-[22px] transform translate-x-[10px] group-hover:translate-x-5 transition-all duration-300 overflow-hidden"></i>
                </button>
                <i className="fi fi-br-menu-burger pt-2 ml-1 sm:ml-2 block whitespace-nowrap md:hidden cursor-pointer text-lg sm:text-xl transition-colors duration-300 hover:text-accent" onClick={toggleNavLinks}></i>

              </div>
            </nav>
          </div>
        </div>

        {/* Off-Canvas Menu for Mobile */}
        {navLinksOpen && (
          <>
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-[10001] md:hidden"
              onClick={toggleNavLinks}
            ></div>
            <div
              className={`fixed top-0 right-0 h-full w-[280px] sm:w-80 md:w-96 bg-white shadow-2xl z-[10002] md:hidden transform transition-transform duration-300 ease-in-out ${navLinksOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center p-4 sm:p-5 md:p-6 border-b border-border">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-headingcolor">Menu</h2>
                  <button
                    onClick={toggleNavLinks}
                    className="text-headingcolor hover:text-accent transition-colors p-1"
                  >
                    <i className="fi fi-br-cross text-xl sm:text-2xl md:text-3xl"></i>
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6 space-y-4 sm:space-y-5 md:space-y-6">
                  {/* Top Bar Items */}
                  <div className="space-y-3 sm:space-y-4 pb-3 sm:pb-4 border-b border-border">
                    <div className="relative">
                      <div className="relative flex items-center bg-bgsecondary rounded-[20px] py-2 md:py-2.5 px-3 md:px-4 w-full">
                        <i className="fi fi-br-search text-bodyText text-sm md:text-base mr-2 md:mr-2.5"></i>
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={handleSearchChange}
                          onKeyDown={handleSearchKeyDown}
                          placeholder="Search Something.."
                          className="flex-1 border-none bg-transparent outline-none text-xs sm:text-sm md:text-base text-bodyText placeholder-bodyText2"
                        />
                        {searchQuery && suggestions.length > 0 && (
                          <div className="absolute bg-white border border-gray-300 rounded w-full max-h-[200px] overflow-y-auto z-[99999] top-full left-0 shadow-[0px_2px_4px_2px_rgba(0,0,0,0.1)] mt-2">
                            {suggestions.map((suggestion, index) => (
                              <Link
                                key={index}
                                href={suggestion.url}
                                className="block py-2 px-4 no-underline text-black text-sm hover:bg-gray-100 cursor-pointer"
                                onClick={toggleNavLinks}
                              >
                                {suggestion.text}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <a
                      href="tel:09610883388"
                      className="flex items-center gap-2 text-headingcolor no-underline hover:opacity-80 transition-opacity text-sm sm:text-base md:text-lg py-2"
                      onClick={toggleNavLinks}
                    >
                      <i className="fi fi-sr-phone-call text-base sm:text-lg md:text-xl text-headingcolor"></i>
                      <span className="font-medium text-headingcolor">
                        09610883388
                      </span>
                    </a>
                    <div className="flex flex-col gap-2 sm:gap-3 md:gap-4">
                      <button
                        onClick={(e) => {
                          handleApplyOnline(e);
                          toggleNavLinks();
                        }}
                        className="bg-accent text-white border border-1 border-[#FF041D] py-2.5 sm:py-3 md:py-3.5 px-4 sm:px-5 md:px-6 rounded-[20px] text-xs sm:text-sm md:text-base font-medium cursor-pointer transition-transform duration-300 hover:translate-y-[-2px] whitespace-nowrap text-left"
                        style={{
                          animationName: 'pulseAccentShadow',
                          animationDuration: '3s',
                          animationTimingFunction: 'ease-in-out',
                          animationIterationCount: 'infinite',
                          boxShadow: '0 2px 12px rgba(215, 25, 33, 0.4)'
                        }}
                      >
                        Apply Online
                      </button>
                      <button
                        onClick={(e) => {
                          handleFreeCourses(e);
                          toggleNavLinks();
                        }}
                        className="bg-accent text-white border border-1 border-[#FF041D] py-2.5 sm:py-3 md:py-3.5 px-4 sm:px-5 md:px-6 rounded-[20px] text-xs sm:text-sm md:text-base font-medium cursor-pointer transition-transform duration-300 hover:translate-y-[-2px] whitespace-nowrap text-left"
                        style={{
                          animationName: 'pulseAccentShadow',
                          animationDuration: '4s',
                          animationTimingFunction: 'ease-in-out',
                          animationIterationCount: 'infinite',
                          boxShadow: '0 2px 12px rgba(215, 25, 33, 0.4)'
                        }}
                      >
                        Free Courses
                      </button>
                    </div>
                  </div>

                  {/* Navbar Items */}
                  <div className="space-y-3 sm:space-y-4 md:space-y-5">
                    <div
                      className={`relative ${dropdownOpen.education ? "" : ""
                        }`}
                      onClick={() => handleDropdownToggle("education")}
                    >
                      <div className="text-bodyText py-2 sm:py-2.5 md:py-3 px-3 sm:px-4 md:px-5 flex gap-1 items-center text-sm sm:text-base md:text-lg font-medium whitespace-nowrap hover:text-accent cursor-pointer transition-colors duration-300">
                        Courses <i className="pt-1 ml-1 text-xs sm:text-sm md:text-base fi fi-br-angle-down"></i>
                      </div>
                      {dropdownOpen.education && (
                        <div className="static bg-[#f9f9f9] min-w-full shadow-[0px_2px_4px_2px_rgba(0,0,0,0.1)] z-[1] max-h-[300px] overflow-y-auto block w-full mt-2 rounded">
                          {educationItems.map((item, index) => (
                            <Link
                              onClick={toggleNavLinks}
                              key={index}
                              href={item.url}
                              className="block py-2 sm:py-2.5 md:py-3 px-3 sm:px-4 md:px-5 text-bodyText no-underline text-xs sm:text-sm md:text-base font-medium whitespace-nowrap hover:text-accent border-b-2 border-[#f2f2f2] transition-colors duration-300"
                            >
                              {item.text}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                    <Link
                      href="/batch_schedule"
                      className="block text-bodyText text-sm sm:text-base md:text-lg font-medium transition-colors duration-300 hover:text-accent py-2"
                      onClick={toggleNavLinks}
                    >
                      Batch Schedule
                    </Link>
                    <Link
                      href="/course-fee"
                      className="block text-bodyText text-sm sm:text-base md:text-lg font-medium transition-colors duration-300 hover:text-accent py-2"
                      onClick={toggleNavLinks}
                    >
                      Course Fees
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </>
    </div>
  );
}