"use client";
import React, { useState } from "react";
import styles from "./admission.module.css";
import { toast, ToastContainer } from "react-toastify";

const Page = () => {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    mobile: "",
    email: "",
    emergencyContact: "",
    emergencyMobile: "",
    address: "",
    lastStudyLevel: "",
    institution: "",
    group: "",
    cgpa: "",
    passingYear: "",
    branch: "",
    course: "",
    disability: "No",
    agree: false,
  });

  const [submittedData, setSubmittedData] = useState([]); // State for storing submitted data

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? checked : type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/admission_submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast.success("From Submitted Successfully!!", {
          autoClose: 2000,
        });
        // Reset form data after successful submission
        setFormData({
          name: "",
          dob: "",
          mobile: "",
          email: "",
          emergencyContact: "",
          emergencyMobile: "",
          address: "",
          lastStudyLevel: "",
          institution: "",
          group: "",
          cgpa: "",
          passingYear: "",
          branch: "",
          course: "",
          disability: "No",
          agree: false,
        });
      } else {
        alert(result.message || "An error occurred while submitting the form.");
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className={styles.formContainer}>
      <ToastContainer />
      <h1>ADMISSION ONLINE</h1>
      <p>***PLEASE COMPLETE EACH SECTION USING BLOCK LETTERS***</p>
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

        <label className={styles.label}>Mobile No. *</label>
        <input
          className={styles.input}
          type="tel"
          name="mobile"
          required
          value={formData.mobile}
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

        <label className={styles.label}>Emergency Contact</label>
        <input
          className={styles.input}
          type="tel"
          name="emergencyContact"
          value={formData.emergencyContact}
          onChange={handleChange}
        />

        <label className={styles.label}>Emergency Mobile No.</label>
        <input
          className={styles.input}
          type="tel"
          name="emergencyMobile"
          value={formData.emergencyMobile}
          onChange={handleChange}
        />

        <label className={styles.label}>Contact Address *</label>
        <textarea
          className={styles.textarea}
          name="address"
          rows="3"
          required
          value={formData.address}
          onChange={handleChange}
        />

        {/* <label className={styles.label}>Photo Upload</label>
        <input
          className={styles.input}
          type="file"
          name="photo"
          onChange={handleChange}
        /> */}

        <h3>Qualification</h3>

        <label className={styles.label}>Level *</label>
        <select
          className={styles.select}
          name="lastStudyLevel"
          required
          value={formData.lastStudyLevel}
          onChange={handleChange}
        >
          <option value="">Select your last study level</option>
          <option value="highSchool">High School</option>
          <option value="highSchool">Primary School</option>
          <option value="highSchool">SSC</option>
          <option value="highSchool">HSC</option>
          <option value="bachelors">Bachelors</option>
          <option value="masters">Masters</option>
        </select>

        <label className={styles.label}>Board/ Institution *</label>
        <select
          className={styles.select}
          name="institution"
          required
          value={formData.institution}
          onChange={handleChange}
        >
          <option value="">Select Board/Institution</option>
          <option value="Dhaka">Dhaka</option>
          <option value="Barisal">Barisal</option>
          <option value="Chittagong">Chittagong</option>
          <option value="Rangpur">Rangpur</option>
          <option value="Khulna">Khulna</option>
          <option value="Sylhet">Sylhet</option>
          <option value="Comilla">Comilla</option>
          <option value="Jessore">Jessore</option>
          <option value="Dinajpur">Dinajpur</option>
        </select>

        <label className={styles.label}>Group *</label>
        <select
          className={styles.select}
          name="group"
          required
          value={formData.group}
          onChange={handleChange}
        >
          <option value="">Select Group</option>
          <option value="science">Science</option>
          <option value="commerce">Commerce</option>
          <option value="arts">Arts</option>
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

        <h3>Please select your course & branch/online</h3>

        <label className={styles.label}>Branch / Online *</label>
        <select
          className={styles.select}
          name="branch"
          required
          value={formData.branch}
          onChange={handleChange}
        >
          <option value="">Select Branch</option>
          <option value="kalabagan">Kalabagan</option>
          <option value="banani">Banani</option>
          <option value="mouchak">Mouchak</option>
          <option value="mirpur">Mirpur</option>
          <option value="uttara 1">Uttara 1</option>
          <option value="uttara 2">Uttara 2</option>
          <option value="wari">Wari</option>
        </select>

        <label className={styles.label}>Interested Courses *</label>
        <select
          className={styles.select}
          name="course"
          required
          value={formData.course}
          onChange={handleChange}
        >
          <option value="">Select Course</option>
          <option value="ielts">IELTS</option>
          <option value="after_ssc">After SSC</option>
          <option value="bba">BBA</option>
          <option value="mba">MBA</option>
          <option value="foundation_grammar_writing">
            Foundation Grammar & Writing
          </option>
          <option value="spoken_english">Spoken English</option>
          <option value="pte">PTE</option>
          <option value="sat">SAT</option>
          <option value="ged">GED</option>
          <option value="kid's_english">Kids&apos; English</option>
        </select>

        <label className={styles.label}>Do you have any disability? *</label>
        <div className={styles.radioGroup}>
          <label>
            <input
              type="radio"
              name="disability"
              value="Yes"
              checked={formData.disability === "Yes"}
              onChange={handleChange}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="disability"
              value="No"
              checked={formData.disability === "No"}
              onChange={handleChange}
            />{" "}
            No
          </label>
        </div>

        <div className={styles.checkboxContainer}>
          <input
            type="checkbox"
            name="agree"
            required
            checked={formData.agree}
            onChange={handleChange}
          />
          <label>
            By continuing, you agree to the following{" "}
            <a
              href="/footer/rules_and_regulations"
              target="_blank"
              className={styles.link}
            >
              Rules and Regulations
            </a>{" "}
            and{" "}
            <a
              href="/footer/privacy_policy"
              target="_blank"
              className={styles.link}
            >
              Privacy Policy
            </a>
          </label>
        </div>

        <button type="submit" className={styles.button}>
          Submit
        </button>
      </form>

      {/* Display Submitted Data as a Table */}
      {submittedData.length > 0 && (
        <div className={styles.tableContainer}>
          <h2>Submitted Data</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Course</th>
                <th>Branch</th>
              </tr>
            </thead>
            <tbody>
              {submittedData.map((data, index) => (
                <tr key={index}>
                  <td>{data.name}</td>
                  <td>{data.mobile}</td>
                  <td>{data.email}</td>
                  <td>{data.course}</td>
                  <td>{data.branch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Page;
