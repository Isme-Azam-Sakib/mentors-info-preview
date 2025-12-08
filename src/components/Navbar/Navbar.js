"use client";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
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
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Navbar() {
  const router = useRouter();

  // useEffect(() => {
  //     // Simulate page load delay
  //     const timeout = setTimeout(() => {
  //         setLoading(false);
  //     }, 2000);

  //     return () => clearTimeout(timeout);
  // }, []);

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
  const [navLinksOpen, setNavLinksOpen] = useState(false); // State to manage navLinks visibility
  const [open, setOpen] = useState(false);

  const toggleSearch = () => {
    if (searchOpen) {
      setSuggestions([]); // Clear suggestions when closing search
    } else if (searchQuery.trim().length > 0) {
      updateSuggestions(searchQuery); // Recreate suggestions if reopening with a query
    }
    setSearchOpen(!searchOpen); // Toggle search bar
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
        [menu]: !dropdownOpen[menu], // Toggle the selected menu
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
        [menu]: true, // Open only the hovered menu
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
      setDropdownOpen((prevState) => ({ ...prevState, [menu]: false })); // Close the hovered menu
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
        router.push(suggestions[0].url); // Navigate to the first suggestion
      } else {
        toast.error("Result not found", {
          position: "top-right", // Corrected position
          autoClose: 2000,
        });
      }
    }
  };
  const educationItems = [
    { text: "IELTS", url: "/education/ielts" },
    { text: "Spoken English", url: "/education/spoken_english" },
    { text: "Advanced Writing", url: "/education/advanced-writing-course" },
    { text: "Grammar & Writing", url: "/education/grammar_writing" },
    { text: "After SSC English", url: "/education/after_ssc_english" },
    { text: "GED", url: "/education/ged" },
    { text: "IBA-BBA", url: "/education/iba_bba" },
    { text: "IBA-MBA", url: "/education/iba_mba" },
    // { text: 'Digital Learning', url: '/education/digital_learning' },
    { text: "Kid's English", url: "/education/kids_english" },
    // { text: 'MELT', url: '/education/melt' },
    { text: "PTE", url: "/education/pte" },
    { text: "SAT", url: "/education/sat" },
  ];

  const studyAbroadItems = [
    { text: "USA", url: "/studyabroad/usa" },
    { text: "Australia", url: "/studyabroad/australia" },
    { text: "Malaysia", url: "/studyabroad/malaysia" },
    { text: "UK", url: "/studyabroad/uk" },
    { text: "Canada", url: "/studyabroad/canada" },
    // { text: 'UAE', url: '/studyabroad/uae' },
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
  const handleSubMenuClick = (item) => {
    const queryParams = new URLSearchParams({
      name: item?.label,
      address: item?.address,
      email: item?.email,
      phone: item?.education,
      imageLink: item?.imageLink,
    }).toString();
    router.push(`/branch_details/${item.label}?${queryParams}`);
    toggleNavLinks();
  };
  const handleSubMenuItemDropdownToggle = () => {
    setOpen((prev) => !prev);
    setActiveSubMenu(null);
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

  useEffect(() => {
    if (window.innerWidth <= 860) {
      const onScroll = () => {
        setNavLinksOpen(false);
      };

      // Attach scroll listener to window
      window.addEventListener("scroll", onScroll, { passive: true });

      // Optional: Also watch for resize, if viewport may change
      return () => {
        window.removeEventListener("scroll", onScroll);
      };
    }
  }, []);

  return (
    <div className={styles.WholeBar}>
      <ToastContainer />

      <>
        <div className={styles.topBar_bg}>
          <div className="ic_container_navbar">
            <nav className={styles.topBar}>
              <div className={styles.topBarLeft}>
                <span></span>
              </div>
              <div className={styles.topBarRight}>
                <div className={styles.searchContainer}>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onKeyDown={handleSearchKeyDown} // Listen for Enter key
                    placeholder="Search..."
                    className={`${styles.searchInput} ${
                      searchOpen ? styles.open : ""
                    } text-gray-600`}
                  />
                  <FontAwesomeIcon
                    icon={faSearch}
                    className={styles.searchIcon}
                    onClick={toggleSearch}
                    style={{ display: searchOpen ? "none" : "inline" }}
                  />
                  <FontAwesomeIcon
                    icon={faTimes}
                    className={styles.closeIcon}
                    onClick={toggleSearch}
                    style={{ display: searchOpen ? "inline" : "none" }}
                  />
                  {searchQuery && suggestions.length > 0 && (
                    <div className={styles.suggestions}>
                      {suggestions.map((suggestion, index) => (
                        <Link key={index} href={suggestion.url}>
                          {suggestion.text}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <div className="pl-4">
                  <a
                    onClick={(e) => {
                      router.push("/");
                      e.preventDefault();
                    }}
                    className="cl_white nodecoration cursor-pointer"
                  >
                    <FontAwesomeIcon
                      icon={faHome}
                      className={`${styles.icon} text-rose-600 text-2xl`}
                    />
                  </a>
                </div>
                <div>
                  <a
                    href="tel:09610883388"
                    className="cl_white nodecoration flex justify-center items-center"
                  >
                    <FontAwesomeIcon
                      icon={faPhoneVolume}
                      className={styles.icon}
                    />
                    <span className={styles.hotline_number}>09610883388</span>
                  </a>
                </div>
                <div className="flex">
                  <button onClick={handleCall} className={styles.buttonImage}>
                    {" "}
                    <FontAwesomeIcon
                      icon={faPhoneVolume}
                      className={styles.top_icon}
                    />{" "}
                  </button>
                  <button
                    onClick={() => {
                      router.push("/");
                    }}
                    className={styles.buttonImage}
                  >
                    {" "}
                    <FontAwesomeIcon
                      icon={faHome}
                      className={styles.top_icon}
                    />
                  </button>
                  <button
                    className={styles.button}
                    onClick={() => {
                      router.push("/request_call");
                    }}
                  >
                    Request a call
                  </button>
                  <button
                    className={styles.button}
                    onClick={() => {
                      router.push("/apply_online");
                    }}
                  >
                    Apply Study Abroad
                  </button>
                  <button
                    className={styles.button}
                    onClick={() => {
                      router.push("/admission_online");
                    }}
                  >
                    Admission Online
                  </button>
                </div>
              </div>
            </nav>
          </div>
        </div>
        <div className={styles.bottomBar_bg}>
          <div className="ic_container_navbar">
            <nav className={styles.bottomBar}>
              <div className={styles.bottomBar_left}>
                <div className={styles.logo}>
                  <Link href="/">
                    <img
                      src={"/images/mentorsLogo.png"}
                      alt="Mentors Logo"
                      className={styles.logoImage}
                    />
                  </Link>
                </div>
                <div
                  className={`${styles.navLinks} ${
                    navLinksOpen ? styles.open : ""
                  }`}
                >
                  <div
                    className={`${styles.dropdown} ${
                      dropdownOpen.education ? styles.open : ""
                    }`}
                    onMouseEnter={() => handleDropdownEnter("education")}
                    onMouseLeave={() => handleDropdownLeave("education")}
                    onClick={() => handleDropdownToggle("education")}
                  >
                    <Link href="#">
                      Courses <FontAwesomeIcon icon={faCaretDown} />
                    </Link>
                    {dropdownOpen.education && (
                      <div className={styles.dropdownContent}>
                        <Link
                          onClick={toggleNavLinks}
                          href="/batch_schedule"
                          className="cl_red"
                        >
                          Batch Schedule
                        </Link>
                        <Link
                          onClick={toggleNavLinks}
                          href="/course-fee"
                          className="cl_red"
                        >
                          Course Fees
                        </Link>
                        {educationItems.map((item, index) => (
                          <Link
                            onClick={toggleNavLinks}
                            key={index}
                            href={item.url}
                          >
                            {item.text}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  <div
                    className={`${styles.dropdown} ${
                      dropdownOpen.studyAbroad ? styles.open : ""
                    }`}
                    onMouseEnter={() => handleDropdownEnter("studyAbroad")}
                    onMouseLeave={() => handleDropdownLeave("studyAbroad")}
                    onClick={() => handleDropdownToggle("studyAbroad")}
                  >
                    <Link href="#">
                      Study Abroad <FontAwesomeIcon icon={faCaretDown} />
                    </Link>
                    {dropdownOpen.studyAbroad && (
                      <div className={styles.dropdownContent}>
                        <Link
                          onClick={toggleNavLinks}
                          href={"/course-finder"}
                          className="cl_red"
                        >
                          Course Finder
                        </Link>
                        {studyAbroadItems.map((item, index) => (
                          <Link
                            onClick={toggleNavLinks}
                            key={index}
                            href={item.url}
                          >
                            {item.text}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  <div
                    className={`${styles.dropdown} ${
                      dropdownOpen.studyAbroad ? styles.open : ""
                    }`}
                    onMouseEnter={() => handleDropdownEnter("mentors_learning")}
                    onMouseLeave={() => handleDropdownLeave("mentors_learning")}
                    onClick={() => handleDropdownToggle("mentors_learning")}
                  >
                    <Link href="#">
                      Online Courses
                      <FontAwesomeIcon icon={faCaretDown} />
                    </Link>
                    {dropdownOpen.mentors_learning && (
                      <div className={styles.dropdownContent}>
                        <a
                          onClick={toggleNavLinks}
                          href={
                            "https://mentorslearning.com/categoryLive/live-courses"
                          }
                          target="_blank"
                        >
                          Live Courses
                        </a>
                        <a
                          onClick={toggleNavLinks}
                          href={"https://mentorslearning.com/tests"}
                          target="_blank"
                        >
                          Tests
                        </a>
                        <a
                          onClick={toggleNavLinks}
                          href={"https://mentorslearning.com"}
                          target="_blank"
                        >
                          Recorded Courses
                        </a>
                      </div>
                    )}
                  </div>
                  <div className="relative inline-block">
                    {/* Main dropdown toggle button */}
                    <button
                      onMouseEnter={handleSubMenuItemDropdownToggle}
                      onClick={handleSubMenuItemDropdownToggle}
                      className="flex items-center px-4 py-2 text-sm  text-[#6b6b6b] hover:text-[#a00] rounded-md focus:outline-none"
                    >
                      Test Centers
                      <FontAwesomeIcon icon={faCaretDown} className="ml-2" />
                    </button>

                    {/* Dropdown menu */}
                    {open && (
                      <div
                        className="absolute left-0 mt-2 w-full bg-white border rounded-sm shadow-lg z-10"
                        onMouseLeave={() => setOpen(false)}
                      >
                        {items.map((item) => (
                          <div key={item.key} className="relative">
                            <button
                              onMouseEnter={() =>
                                setActiveSubMenu(
                                  activeSubMenu === item.key ? null : item.key
                                )
                              }
                              className="w-full text-left text-[14px] px-5 py-2 bg-[#f9f9f9] hover:bg-gray-100 text-[#6b6b6b] hover:text-[#a00] border-b-2 border-gray-200"
                            >
                              {item.label}
                              <FontAwesomeIcon
                                icon={faCaretRight}
                                className="ml-2"
                              />
                            </button>

                            {/* Submenu */}
                            {activeSubMenu === item.key && (
                              <div className="absolute left-0 sm:left-0 lg:left-full top-full sm:top-full lg:top-0 mt-2 w-auto bg-gray-50 border rounded-sm shadow-md z-20">
                                {item.children.map((child) => (
                                  <button
                                    key={child.key}
                                    onClick={() => handleSubMenuClick(child)}
                                    className="w-full text-left text-[14px] px-5 py-2 bg-[#f9f9f9] hover:bg-gray-100 text-[#6b6b6b] hover:text-[#a00] border-b-2 border-gray-200"
                                  >
                                    {child.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className={styles.bottomBar_right}>
                <button
                  className={styles.joinButton}
                  onClick={() =>
                    window.open("https://mentorslearning.com/", "_blank")
                  }
                >
                  Join Free Courses
                </button>
                <FontAwesomeIcon
                  icon={faBars}
                  className={styles.menuButton}
                  onClick={toggleNavLinks}
                />
              </div>
            </nav>
          </div>
        </div>
      </>
    </div>
  );
}
