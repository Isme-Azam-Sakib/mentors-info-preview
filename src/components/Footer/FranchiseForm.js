"use client";
import React, { useState } from "react";
import styles from "./FranchiseForm.module.css";
import BreadcrumbBanner from "../Breadcrumb/BreadcrumbBanner";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const FranchiseForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    education: "",
    institute: "",
    city: "",
    address: "",
    experience: "",
    interest: "Mentors' Education",
    date: "",
    terms: false,
  });

  // Sorted list of districts
  const districts = [
    "Dhaka",
    "Faridpur",
    "Gazipur",
    "Gopalganj",
    "Jamalpur",
    "Kishoreganj",
    "Madaripur",
    "Manikganj",
    "Munshiganj",
    "Mymensingh",
    "Narayanganj",
    "Narsingdi",
    "Netrokona",
    "Rajbari",
    "Shariatpur",
    "Sherpur",
    "Tangail",
    "Bogra",
    "Joypurhat",
    "Naogaon",
    "Natore",
    "Nawabganj",
    "Pabna",
    "Rajshahi",
    "Sirajgonj",
    "Dinajpur",
    "Gaibandha",
    "Kurigram",
    "Lalmonirhat",
    "Nilphamari",
    "Panchagarh",
    "Rangpur",
    "Thakurgaon",
    "Barguna",
    "Barisal",
    "Bhola",
    "Jhalokati",
    "Patuakhali",
    "Pirojpur",
    "Bandarban",
    "Brahmanbaria",
    "Chandpur",
    "Chittagong",
    "Comilla",
    "Coxs Bazar",
    "Feni",
    "Khagrachari",
    "Lakshmipur",
    "Noakhali",
    "Rangamati",
    "Habiganj",
    "Maulvibazar",
    "Sunamganj",
    "Sylhet",
    "Bagerhat",
    "Chuadanga",
    "Jessore",
    "Jhenaidah",
    "Khulna",
    "Kushtia",
    "Magura",
    "Meherpur",
    "Narail",
    "Satkhira",
  ].sort();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission (e.g., send data to an API endpoint)
    console.log(formData);
    try {
      const res = await fetch("/api/franchise", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log(data);

      if (data.success) {
        toast.success("Application submitted successfully!");
        setFormData({
          name: "",
          mobile: "",
          email: "",
          education: "",
          institute: "",
          city: "",
          address: "",
          experience: "",
          interest: "Mentors' Education",
          date: "",
          terms: false,
        });
      } else {
        toast.error(data.message || "Error submitting application.");
      }
    } catch (error) {
      toast.error("Error submitting application.");
    }
  };

  return (
    <>
      <BreadcrumbBanner title="Apply for Franchise" />
      <div className="ic_container">
        <ToastContainer />
        <div className={styles.mainbox}>
          <form onSubmit={handleSubmit} className={styles.franchiseForm}>
            <h2>Apply for Franchise</h2>
            <p>***THIS IS ONLY APPLICABLE FOR OUTSIDE OF DHAKA***</p>
            <div className="mt-4">
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Applicant&apos;s Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Mobile No. *
              </label>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Educational Background *
              </label>
              <select
                name="education"
                value={formData.education}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              >
                <option value="">Select</option>
                <option value="Bachelor">Bachelor</option>
                <option value="Master">Master</option>
                {/* Add more options as needed */}
              </select>
            </div>
            <div>
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Institute Name *
              </label>
              <input
                type="text"
                name="institute"
                value={formData.institute}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Preferred City to establish our branch *
              </label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              >
                <option value="">Select preferred city</option>
                {districts.map((district, index) => (
                  <option key={index} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Address *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Your business experience (if any) *
              </label>
              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              />
            </div>
            <div>
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                You are interested in*
              </label>
              <select
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              >
                <option value="">Select</option>
                <option value="studyAbroad">Mentors&apos; Study Abroad</option>
                <option value="education">Mentors&apos; Education</option>
                <option value="learning">Mentors&apos; Learning</option>
                <option value="learning">All</option>
                {/* Add more options as needed */}
              </select>
            </div>
            <div>
              <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-3"
              />
            </div>
            <div>
              <label className="block tracking-wide text-gray-500 text-xs font-bold mb-2">
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  required
                />
                <span>
                  I clarify the information given on this form is true, complete
                  and accurate. I have also read and understood the rules and
                  hereby agree to the above conditions concerning my
                  Mentors&apos; Franchise application.
                </span>
              </label>
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default FranchiseForm;
