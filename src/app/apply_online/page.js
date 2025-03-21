"use client";
import React, { useEffect, useState } from "react";
import styles from "./studyAbroadform.module.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Page = () => {
  const [isSubmitting, setIsSubmitting] = useState("");
  const [branches, setBranches] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    branch_id: "",
    qualification_level: "",
    institution: "",
    group: "",
    grade: "",
    year_of_passing: "",
    preferred_country: "",
    preferred_institute_type: "",
    session_month: "",
    session_year: "",
    session_subject: "",
  });

  //get branch list from api

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/get-active-branches`
        );
        const data = await response.json();
        const dhakaBranches = data?.data?.["Other"];
        setBranches(dhakaBranches);

        // setBranches(data);
      } catch (error) {
        console.error("Error fetching branches:", error);
      }
    };
    fetchBranches();
  }, []);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting("true"); // Set the submission state to true

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/apply-online`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json", // JSON-based submission
          },
          body: JSON.stringify(formData), // Convert form data to JSON
        }
      );

      const result = await response.json();

      console.log("Form submission result:", result);

      if (response.ok && result.success) {
        toast.success("From Submitted Successfully!!", {
          autoClose: 2000,
        });

        // Reset form data
        setFormData({
          name: "",
          dob: "",
          email: "",
          phone: "",
          branch_id: "",
          qualification_level: "",
          institution: "",
          group: "",
          grade: "",
          year_of_passing: "",
          preferred_country: "",
          preferred_institute_type: "",
          session_month: "",
          session_year: "",
          session_subject: "",
        });
      } else {
        toast.warning(
          result?.message || "Something went wrong. Please try again.",
          {
            autoClose: 2000,
          }
        );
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

  console.log("Form Data: ", formData);
  console.log("Branches: ", branches);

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
          name="phone"
          required
          value={formData.phone}
          onChange={handleChange}
        />

        <label className={styles.label}>
          Your Nearest Mentors&apos; Office *
        </label>
        <select
          className={styles.select}
          name="branch_id"
          required
          value={formData.branch_id}
          onChange={handleChange}
        >
          <option value="">Select Office</option>
          {branches?.map((branch) => (
            <option key={branch?.id} value={branch?.id}>
              {branch?.name}
            </option>
          ))}
        </select>

        <h3>Qualification:</h3>

        <label className={styles.label}>Level *</label>
        <select
          className={styles.select}
          name="qualification_level"
          required
          value={formData.qualification_level}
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
          name="grade"
          required
          value={formData.grade}
          onChange={handleChange}
        />

        <label className={styles.label}>Passing Year *</label>
        <input
          className={styles.input}
          type="number"
          name="year_of_passing"
          required
          value={formData.year_of_passing}
          onChange={handleChange}
        />

        <label className={styles.label}>Preferred Country</label>
        <select
          className={styles.select}
          name="preferred_country"
          value={formData.preferred_country}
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
          name="preferred_institute_type"
          required
          value={formData.preferred_institute_type}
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
          name="session_month"
          required
          value={formData.session_month}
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
          name="session_year"
          required
          value={formData.session_year}
          onChange={handleChange}
        />

        <label className={styles.label}>Subject *</label>
        <input
          className={styles.input}
          type="text"
          name="session_subject"
          required
          value={formData.session_subject}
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
