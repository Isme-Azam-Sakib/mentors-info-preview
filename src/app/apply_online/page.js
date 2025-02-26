"use client";
import React, { useState } from "react";
import styles from "./studyAbroadform.module.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Page = () => {
  const [isSubmitting, setIsSubmitting] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    mobile: "",
    office: "",
    lastStudyLevel: "",
    institution: "",
    group: "",
    cgpa: "",
    passingYear: "",
    country: "",
    instituteType: "",
    month: "",
    year: "",
    subject: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting("true"); // Set the submission state to true

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // JSON-based submission
        },
        body: JSON.stringify(formData), // Convert form data to JSON
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast.success("From Submitted Successfully!!", {
          autoClose: 2000,
        });

        // Reset form data
        setFormData({
          name: "",
          dob: "",
          email: "",
          mobile: "",
          office: "",
          lastStudyLevel: "",
          institution: "",
          group: "",
          cgpa: "",
          passingYear: "",
          country: "",
          instituteType: "",
          month: "",
          year: "",
          subject: "",
        });
      } else {
        toast.warning("Something went wrong. Please try again.", {
          autoClose: 2000,
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(
        "An error occurred while submitting the form. Please try again.",
        {
          autoClose: 2000,
        }
      );
    } finally {
      setIsSubmitting(""); // Reset the submission state
    }
  };
  return (
    <div className={styles.formContainer}>
      <ToastContainer />
      <h1>APPLY ONLINE</h1>
      <form onSubmit={handleSubmit}>
        <label className={styles.label}>Name *</label>
        <input
          className={styles.input}
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <label className={styles.label}>Date of Birth *</label>
        <input
          className={styles.input}
          type="date"
          name="dob"
          required
          value={formData.dob}
          onChange={handleChange}
        />

        <label className={styles.label}>Email *</label>
        <input
          className={styles.input}
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
        />

        <label className={styles.label}>Mobile No. *</label>
        <input
          className={styles.input}
          type="tel"
          name="mobile"
          required
          value={formData.mobile}
          onChange={handleChange}
        />

        <label className={styles.label}>
          Your Nearest Mentors&apos; Office *
        </label>
        <select
          className={styles.select}
          name="office"
          required
          value={formData.office}
          onChange={handleChange}
        >
          <option value="">Select Office</option>
          <option value="Banani">Banani</option>
          <option value="Kalabagan">Kalabagan</option>
          <option value="Mouchak">Mouchak</option>
          <option value="Mirpur">Mirpur</option>
          <option value="Uttara 1">Uttara 1</option>
          <option value="Uttara 2">Uttara 2</option>
          <option value="Wari">Wari</option>
        </select>

        <h3>Qualification:</h3>

        <label className={styles.label}>Level *</label>
        <select
          className={styles.select}
          name="lastStudyLevel"
          required
          value={formData.lastStudyLevel}
          onChange={handleChange}
        >
          <option value="">Select Last Educational Level</option>
          <option value="High School">High School</option>
          <option value="Bachelors">Bachelors</option>
          <option value="Masters">Masters</option>
        </select>

        <label className={styles.label}>Board/ Institution *</label>
        <input
          className={styles.input}
          type="text"
          name="institution"
          required
          value={formData.institution}
          onChange={handleChange}
        />

        <label className={styles.label}>Group *</label>
        <select
          className={styles.select}
          name="group"
          required
          value={formData.group}
          onChange={handleChange}
        >
          <option value="">Select Group</option>
          <option value="Science">Science</option>
          <option value="Commerce">Commerce</option>
          <option value="Arts">Arts</option>
        </select>

        <label className={styles.label}>CGPA/GPA *</label>
        <input
          className={styles.input}
          type="number"
          step="0.01"
          name="cgpa"
          required
          value={formData.cgpa}
          onChange={handleChange}
        />

        <label className={styles.label}>Passing Year *</label>
        <input
          className={styles.input}
          type="number"
          name="passingYear"
          required
          value={formData.passingYear}
          onChange={handleChange}
        />

        <label className={styles.label}>Preferred Country</label>
        <select
          className={styles.select}
          name="country"
          value={formData.country}
          onChange={handleChange}
        >
          <option value="">Select Country</option>
          <option value="Australia">Australia</option>
          <option value="Canada">Canada</option>
          <option value="Denmark">Denmark</option>
          <option value="Ireland">Ireland</option>
          <option value="Japan">Japan</option>
          <option value="Malaysia">Malaysia</option>
          <option value="New_Zealand">New Zealand</option>
          <option value="Sweden">Sweden</option>
          <option value="UAE">UAE</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
        </select>

        <label className={styles.label}>Institute Type *</label>
        <select
          className={styles.select}
          name="instituteType"
          required
          value={formData.instituteType}
          onChange={handleChange}
        >
          <option value="">Select Institute Type</option>
          <option value="University">University</option>
          <option value="College">College</option>
        </select>

        <h3>Session:</h3>

        <label className={styles.label}>Month *</label>
        <select
          className={styles.select}
          name="month"
          required
          value={formData.month}
          onChange={handleChange}
        >
          <option value="">Select Month</option>
          <option value="January">January</option>
          <option value="February">February</option>
          <option value="March">March</option>
          <option value="April">April</option>
          <option value="May">May</option>
          <option value="June">June</option>
          <option value="July">July</option>
          <option value="August">August</option>
          <option value="September">September</option>
          <option value="October">October</option>
          <option value="November">November</option>
          <option value="December">December</option>
        </select>

        <label className={styles.label}>Year *</label>
        <input
          className={styles.input}
          type="number"
          name="year"
          required
          value={formData.year}
          onChange={handleChange}
        />

        <label className={styles.label}>Subject *</label>
        <input
          className={styles.input}
          type="text"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
        />

        <button
          type="submit"
          className={styles.button}
          disabled={isSubmitting == "true" ? true : false}
        >
          {isSubmitting != "" ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default Page;
