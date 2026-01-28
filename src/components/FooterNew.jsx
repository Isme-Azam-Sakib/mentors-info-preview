"use client";
import Link from "next/link";
import Image from "next/image";

export default function FooterNew({ socialData }) {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = socialData?.contact_us || [];
  const officeLocations = socialData?.office_location || [];

  const legalLinks = [
    { text: "Privacy Policy", url: "/privacy-policy" },
    { text: "Rules and regulations", url: "/rules-and-regulations" },
    { text: "Mission Statement", url: "/mission_statement" },
    { text: "About Us", url: "/about_us" },
  ];

  const usefulLinks = [
    { text: "Fees", url: "/course-fee" },
    { text: "Events", url: "/events" },
    { text: "Videos", url: "https://www.youtube.com/channel/UCUuhh02bJ5Uj0_Cczbbavag" },
    { text: "Franchise", url: "/footer/franchise" },
    { text: "Partners", url: "/partner" },
    { text: "Contact Us", url: "/contact" },
    { text: "Test Centers", url: "/test-center" },
    { text: "Sitemap", url: "/sitemap" },
  ];

  const socialIcons = [
    { name: "LinkedIn", icon: "fi fi-brands-linkedin" },
    { name: "Facebook", icon: "fi fi-brands-facebook" },
    { name: "WhatsApp", icon: "fi fi-brands-whatsapp" },
    { name: "X", icon: "fi fi-brands-twitter" },
    { name: "Instagram", icon: "fi fi-brands-instagram" },
  ];

  return (
    <footer className="bg-bgsecondary">
      <div className="ic_container">
        <div className="border-b border-[#D9D9D9] py-12 px-6 md:px-6 lg:px-2 xl:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div>
              <h3 className="text-headingcolor font-bold text-lg mb-4">Legal Center</h3>
              <ul className="space-y-2">
                {legalLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.url}
                      className="text-bodyText text-sm md:text-md hover:text-accent transition-colors duration-200"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-headingcolor font-bold text-lg mb-4">Useful Links</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {usefulLinks.map((link, index) => (
                  <Link
                    key={index}
                    href={link.url}
                    className="text-bodyText text-sm md:text-md hover:text-accent transition-colors duration-200"
                    target={link.url.startsWith("http") ? "_blank" : undefined}
                    rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {link.text}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <Link href="/" className="inline-block mb-3">
                <Image
                  src="/Mentors logo.png"
                  alt="Mentors Logo"
                  width={200}
                  height={60}
                  className="h-auto"
                />
              </Link>
              <p className="text-bodyText text-sm mb-4">
                Mentors' is the most reputed educational institution and admission
                consulting house dedicated to preparing students in their admissions,
                standardized tests, and academic studies.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <i className="fi fi-br-map-pin text-headingcolor"></i>
                <span className="text-bodyText text-sm font-medium">Office Location:</span>
                {officeLocations?.length > 0 ? (
                  <div className="flex gap-2 items-center">
                    {officeLocations.map((location, index) => (
                      <Link
                        key={index}
                        href="#"
                        className="inline-block"
                        title={location?.location_name}
                      >
                        <img
                          src={location?.image_url}
                          alt={location?.location_name || "Office Location"}
                          className="w-8 h-5 object-cover rounded"
                        />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="flex gap-2 items-center">
                    <img
                      src="/images/country/australia.png"
                      alt="Australia"
                      className="w-8 h-5 object-cover rounded"
                    />
                    <img
                      src="/images/country/bangladesh.png"
                      alt="Bangladesh"
                      className="w-8 h-5 object-cover rounded"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-bodyText text-sm">
            Copyright © 1996-{currentYear || "2026"}. All Rights Reserved by Mentors'.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-headingcolor text-sm font-medium">Follow us:</span>
            {socialLinks?.length > 0 ? (
              <div className="flex gap-3 items-center">
                {socialLinks.map((social, index) => (
                  <Link
                    key={index}
                    href={social?.link_url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-headingcolor hover:text-accent transition-colors duration-200"
                    title={social?.name || "Social Media"}
                  >
                    <img
                      src={social?.image_url}
                      alt={social?.name || "Social Icon"}
                      className="w-5 h-5 object-contain"
                    />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex gap-4 items-center">
                {socialIcons.map((social, index) => (
                  <Link
                    key={index}
                    href="#"
                    className="text-headingcolor hover:text-accent transition-colors duration-200 text-xl"
                    title={social.name}
                  >
                    <i className={social.icon}></i>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}