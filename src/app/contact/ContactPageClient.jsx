"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";
import { CustomInput } from "@/components/CustomInput";
import Branches from "@/components/Branches";
import SvgIcon from "@/components/SvgIcon";
import NearestBranch from "@/components/NearestBranch";

const ContactPageClient = ({ socialData, dhakaBranches, otherBranches, overseasBranches }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (error && name && value) {
      setError(null);
    }
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fullName, message, phone, email } = formData;

    if (!fullName || !message || !phone) {
      setError("Please fill in all required fields.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/contact-us`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name: fullName, message, phone, email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      toast.success("Message sent successfully!", {
        autoClose: 2000,
      });

      setFormData({ fullName: "", message: "", phone: "", email: "" });
    } catch (error) {
      setError(error.message);
      toast.error(error.message || "Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const socialLinks = socialData?.contact_us || [];

  return (
    <div className="min-h-screen py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-8">
          {/* Left Side - Header Section */}
          <div className="order-2 lg:order-1 space-y-6">
            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {/* Hotline Card */}
              <div className="bg-white rounded-[30px] p-6 shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <i className="fi fi-sr-phone-call text-2xl sm:text-3xl md:text-4xl text-headingcolor"></i>
                  </div>
                  <h3 className="text-xs sm:text-sm text-bodyText2 mb-2">Hotline</h3>
                  <a href="tel:09610883388" className="text-sm sm:text-base md:text-md font-semibold text-headingcolor hover:text-accent transition-colors">09610883388</a>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white rounded-[30px] p-6 shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <i className="fi fi-sr-envelope text-2xl sm:text-3xl md:text-4xl text-headingcolor"></i>
                  </div>
                  <h3 className="text-xs sm:text-sm text-bodyText2 mb-2">E-mail</h3>
                  <a
                    href="mailto:info@mentors.com.bd?subject=Inquiry%20from%20Mentors'%20info%20Website"
                    className="text-sm sm:text-base md:text-md font-semibold text-headingcolor hover:text-accent transition-colors"
                  >
                    info@mentors.com.bd
                  </a>
                </div>
              </div>

              {/* Office Hours Card */}
              <div className="bg-white rounded-[30px] p-6 shadow-md hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <i className="fi fi-sr-clock text-2xl sm:text-3xl md:text-4xl text-headingcolor"></i>
                  </div>
                  <h3 className="text-xs sm:text-sm text-bodyText2 mb-2">Office hours</h3>
                  <p className="text-sm sm:text-base md:text-md font-semibold text-headingcolor">10.00 AM - 8.00 PM</p>
                </div>
              </div>
            </div>

            {/* Social Media Section */}
            <div className="pt-4">
              <p className="text-bodyText text-xs sm:text-sm mb-4">Also follow us in:</p>
              <div className="flex items-center gap-4">
                {socialLinks?.length > 0 ? (
                  socialLinks.map((social, index) => {
                    if (!social?.image_url) return null;

                    const isSvg = social.image_url.toLowerCase().endsWith('.svg');
                    const targetBlank = social?.is_target_blank !== false;

                    return (
                      <Link
                        key={index}
                        href={social?.link_url || "#"}
                        target={targetBlank ? "_blank" : "_self"}
                        rel={targetBlank ? "noopener noreferrer" : undefined}
                        className="text-headingcolor hover:text-accent transition-colors duration-200 inline-flex items-center justify-center"
                        title={social?.name || "Social Media"}
                      >
                        {isSvg ? (
                          <SvgIcon
                            src={social.image_url}
                            alt={social?.name || "Social Icon"}
                            className="w-6 h-6"
                          />
                        ) : (
                          <img
                            src={social.image_url}
                            alt={social?.name || "Social Icon"}
                            className="w-6 h-6 object-contain"
                          />
                        )}
                      </Link>
                    );
                  })
                ) : null}
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="order-1 lg:order-2 z-10 bg-white rounded-[50px] p-6 md:p-8 lg:p-10 shadow-lg h-fit  lg:-mt-48">
            <h2 className="text-2xl md:text-3xl font-bold text-headingcolor mb-4">
              Share your details
            </h2>
            <p className="text-bodyText text-sm sm:text-base mb-6">
              or email us at{" "}
              <a
                href="mailto:info@mentors.com.bd"
                className="text-accent underline hover:no-underline"
              >
                info@mentors.com.bd
              </a>
            </p>

            <form onSubmit={handleSubmit} className="space-y-2 ">
              <div>
                <CustomInput
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  className="text-sm md:text-md lg:text-lg py-1"
                  onChange={handleChange}
                  placeholder="Full name"
                  required
                />
              </div>

              <div>
                <CustomInput
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  className="text-sm md:text-md lg:text-lg py-1"
                  onChange={handleChange}
                  placeholder="Mobile"
                  required
                />
              </div>

              <div>
                <CustomInput
                  type="email"
                  name="email"
                  value={formData.email}
                  className="text-sm md:text-md lg:text-lg py-1"
                  onChange={handleChange}
                  placeholder="Email"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows={5}
                  className="w-full px-6 py-4 text-sm md:text-md lg:text-lg rounded-[30px] bg-[#F7F7F7] text-gray-900 placeholder-bodyText2 border border-gray-200 outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                  required
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm mt-2">{error}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-black text-white font-bold px-6 py-4 rounded-full hover:bg-gray-800 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                {isLoading ? "Sending..." : "Send Now"}
              </button>
            </form>
          </div>
        </div>
      </div>



      <Branches
        dhakaBranches={dhakaBranches}
        otherBranches={otherBranches}
        overseasBranches={overseasBranches}
      />

      <NearestBranch
        dhakaBranches={dhakaBranches}
        otherBranches={otherBranches}
        overseasBranches={overseasBranches}
      />

    </div>
  );
};

export default ContactPageClient;
