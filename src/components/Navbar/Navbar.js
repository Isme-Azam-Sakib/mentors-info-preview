"use client";
import { useState, useEffect } from "react";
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
      item.text.toLowerCase().includes(query.toLowerCase()),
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
    { text: "Grammar & Writing", url: "/courses/foundation-grammar-writing" },
    { text: "After SSC English", url: "/courses/after_ssc_english" },
    { text: "GED", url: "/courses/ged" },
    { text: "IBA-BBA", url: "/courses/iba_bba" },
    { text: "IBA-MBA", url: "/courses/iba_mba" },
    { text: "Kid's English", url: "/courses/kids_english" },
    { text: "PTE", url: "/courses/pte" },
    { text: "SAT", url: "/courses/sat" },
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
            <i className="fi fi-rs-angle-small-right text-[12px] ml-2"></i>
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

  /* Mobile States */
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 left-0 z-[1000]">
      <ToastContainer />

      {/* DESKTOP & TABLET VIEW */}
      <div className="hidden md:block">
        <div className="bg-bgMain">
          <div className="ic_container_navbar">
            <nav className="flex flex-col md:flex-row justify-between items-center h-[55px] py-2 md:py-2.5 px-3 sm:px-4 md:px-5 lg:px-6  text-black overflow-visible gap-2 sm:gap-3 md:gap-4 lg:gap-6">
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
                  className="bg-accent text-white border border-1 border-[#f4ddff] py-1.5 md:py-2 lg:py-2.5 px-3 md:px-4 lg:px-5 xl:px-6 rounded-[50px] lg:text-xs md:text-sm lg:text-base font-medium cursor-pointer transition-transform duration-300 hover:translate-y-[-2px] whitespace-nowrap  "
                  style={{
                    animationName: 'pulseAccentShadow',
                    animationDuration: '4s',
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                    boxShadow: '0 2px 12px #FF177C'
                  }}
                >
                  Free Courses
                </button>

                <button
                  onClick={handleApplyOnline}
                  className="bg-accent text-white border border-1 border-[#f4ddff] py-1.5 md:py-2 lg:py-2.5 px-3 md:px-4 lg:px-5 xl:px-6 rounded-[50px] lg:text-xs md:text-sm lg:text-base font-medium cursor-pointer transition-transform duration-300 hover:translate-y-[-2px] whitespace-nowrap "
                  style={{
                    animationName: 'pulseAccentShadow',
                    animationDuration: '3s',
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                    boxShadow: '0 2px 12px #FF177C'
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
              <div className="flex flex-shrink-0 items-center gap-3 sm:gap-4 md:gap-6 lg:gap-8">
                <div>
                  <Link href="/" className="no-underline">
                    <img
                      src={"/images/mentorsLogo.png"}
                      alt="Mentors Logo"
                      className="w-[120px] sm:w-[140px] md:w-[110px] lg:w-[140px] h-auto"
                    />
                  </Link>
                </div>
                <div className="hidden md:flex md:flex-row items-center gap-4 md:gap-5 lg:gap-6 xl:gap-8 pl-2 md:pl-3 lg:pl-4">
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
                      Courses <i className="pt-1 ml-1 text-sm md:text-sm lg:text-mdfi fi-br-angle-down"></i>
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
              <div className="flex flex-row flex-shrink-0 items-center gap-2 sm:gap-3 md:gap-4">
                <button
                  onClick={() => window.open("https://mentorslearning.com/", "_blank")}
                  className="group bg-transparent border border-headingcolor text-headingcolor font-medium text-sm sm:text-sm md:text-md px-2 sm:px-2 md:px-6 py-1 rounded-[50px] hover:bg-black hover:border-black hover:text-white hover:pr-10 sm:hover:pr-12 md:hover:pr-14 transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2"
                >
                  <span>Online Learning</span>
                  <i className="fi fi-rr-arrow-small-right text-xl sm:text-2xl md:text-3xl opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-[30px] sm:group-hover:max-w-[36px] md:group-hover:max-w-[22px] transform translate-x-[10px] group-hover:translate-x-5 transition-all duration-300 overflow-hidden"></i>
                </button>
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* MOBILE VIEW  */}
      <div className="block md:hidden bg-white shadow-sm font-sans">
        {/* Row 1: Top Bar */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-5">
            <a href="tel:09610883388" className="flex items-center gap-2 text-black hover:text-bodyText transition-colors pt-1">
              <i className="fi fi-sr-phone-call text-md"></i>
              <span className="font-medium text-xs md:text-sm lg:text-lg">09610883388</span>
            </a>
          </div>
          <div className="flex items-center gap-1 md:gap-3">
            <button
              onClick={handleFreeCourses}
              className="bg-[#E31C25] text-white text-[11px] font-bold px-4 py-2 rounded-full shadow-[0_4px_10px_rgba(227,28,37,0.3)] hover:shadow-[0_4px_15px_rgba(227,28,37,0.5)] transition-shadow whitespace-nowrap"
              style={{
                animationName: 'pulseAccentShadow',
                animationDuration: '4s',
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                boxShadow: '0 2px 12px #FF177C'
              }}
            >
              Free Courses
            </button>
            <button
              onClick={handleApplyOnline}
              className="bg-[#E31C25] text-white text-[11px] font-bold px-4 py-2 rounded-full shadow-[0_4px_10px_rgba(227,28,37,0.3)] hover:shadow-[0_4px_15px_rgba(227,28,37,0.5)] transition-shadow whitespace-nowrap"
              style={{
                animationName: 'pulseAccentShadow',
                animationDuration: '4s',
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                boxShadow: '0 2px 12px #FF177C'
              }}
            >
              Apply Online
            </button>
            {/* <button
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className={`w-9 h-9 flex items-center justify-center transition-colors ${mobileSearchOpen ? 'text-bodyText' : 'text-gray-500 hover:text-bodyText'
                }`}
            >
              <i className={`fi ${mobileSearchOpen ? 'fi-br-cross' : 'fi-rr-search'} text-lg`}></i>
            </button> */}

          </div>

        </div>

        {/* Row 2: Navbar */}
        <div className="flex justify-between items-center px-2 py-3 bg-bgMain">
          <Link href="/" className="block">
            <img
              src="/images/mentorsLogo.png"
              alt="Mentors Logo"
              className="w-[100px] h-auto"
            />
          </Link>

          <div className="flex items-center gap-3 md:gap-6">
            <Link
              href="/batch_schedule"
              className="font-semibold text-xs sm:text-sm md:text-md lg:text-lg transition-colors text-gray-700 hover:text-[#E31C25]"
            >
              Batches
            </Link>
            <Link
              href="/course-fee"
              className="font-semibold text-xs sm:text-sm md:text-md lg:text-lg transition-colors text-gray-700 hover:text-[#E31C25]"
            >
              Fees
            </Link>
            <button
              onClick={() => {
                setMobileCoursesOpen(!mobileCoursesOpen);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-1.5 font-semibold text-xs sm:text-sm md:text-md lg:text-lg transition-colors ${mobileCoursesOpen ? 'text-[#E31C25]' : 'text-gray-700'
                }`}
            >
              Courses
              <i className={`fi fi-br-angle-small-down transform transition-transform duration-300 ${mobileCoursesOpen ? 'rotate-180' : ''
                } text-sm mt-0.5`}></i>
            </button>
            <button
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className={`w-9 h-9 flex items-center justify-center transition-colors ${mobileSearchOpen ? 'text-bodyText' : 'text-gray-500 hover:text-bodyText'
                }`}
            >
              <i className={`fi ${mobileSearchOpen ? 'fi-br-cross' : 'fi-rr-search'} text-lg`}></i>
            </button>
          </div>
        </div>

        {/* Collapsible Search Bar */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out bg-[#F8F9FA] ${mobileSearchOpen ? 'max-h-[60px] border-b border-gray-100' : 'max-h-0'
            }`}
        >
          <div className="px-4 py-2">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search courses..."
              className="w-full bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400 h-10"
              autoFocus={mobileSearchOpen}
            />
          </div>
        </div>

        {/* Search Suggestions */}
        {mobileSearchOpen && searchQuery && suggestions.length > 0 && (
          <div className="bg-white border-b border-gray-200 max-h-[200px] overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <Link
                key={index}
                href={suggestion.url}
                className="block py-3 px-4 text-black text-sm border-b border-gray-50 last:border-none"
                onClick={() => {
                  setMobileSearchOpen(false);
                  setSearchQuery("");
                }}
              >
                {suggestion.text}
              </Link>
            ))}
          </div>
        )}


        {/* Courses Dropdown Content */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out bg-white ${mobileCoursesOpen ? 'max-h-[500px] border-t border-gray-100' : 'max-h-0'
            }`}
        >
          <div className="py-2">
            {educationItems.map((item, index) => (
              <Link
                key={index}
                href={item.url}
                className="block px-6 py-3 text-sm text-gray-600 font-medium border-b border-gray-50 last:border-none hover:bg-gray-50 hover:text-[#E31C25]"
                onClick={() => setMobileCoursesOpen(false)}
              >
                {item.text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}