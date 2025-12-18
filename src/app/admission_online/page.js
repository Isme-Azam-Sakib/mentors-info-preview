"use client";
import React, { useEffect, useState } from "react";
import styles from "./admission.module.css";
import { toast, ToastContainer } from "react-toastify";

const Page = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [branches, setBranches] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    emergency_contact: "",
    emergency_phone: "",
    contact_address: "",
    qualification_level: "",
    institution: "",
    group: "",
    grade: "",
    year_of_passing: "",
    branch_id: "",
    interested_course: "",
    disability: false,
    is_agree: false,
  });

  const [submittedData, setSubmittedData] = useState(null); // State for storing submitted data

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
    const { name, value, type, checked, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? checked : type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting("true");
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/online-admission`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            is_agree: formData.is_agree ? "true" : "false",
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmittedData(result?.data);
        toast.success("From Submitted Successfully!!", {
          autoClose: 2000,
        });
        // Reset form data after successful submission
        setFormData({
          name: "",
          dob: "",
          phone: "",
          email: "",
          emergency_contact: "",
          emergency_phone: "",
          contact_address: "",
          qualification_level: "",
          institution: "",
          group: "",
          grade: "",
          year_of_passing: "",
          branch_id: "",
          interested_course: "",
          disability: false,
          is_agree: false,
        });
      } else {
        setIsSubmitting(false);
        toast.warning(
          result?.message || "Something went wrong. Please try again.",
          {
            autoClose: 2000,
          }
        );
      }
    } catch (error) {
      toast.error(
        "An error occurred while submitting the form. Please try again.",
        {
          autoClose: 2000,
        }
      );
    } finally {
      setIsSubmitting(false);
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
          name="phone"
          required
          value={formData.phone}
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
          name="emergency_contact"
          value={formData.emergency_contact}
          onChange={handleChange}
        />

        <label className={styles.label}>Emergency Mobile No.</label>
        <input
          className={styles.input}
          type="tel"
          name="emergency_phone"
          value={formData.emergency_phone}
          onChange={handleChange}
        />

        <label className={styles.label}>Contact Address *</label>
        <textarea
          className={styles.textarea}
          name="contact_address"
          rows="3"
          required
          value={formData.contact_address}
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
          name="qualification_level"
          required
          value={formData.qualification_level}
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

        <h3>Please select your course & branch/online</h3>

        <label className={styles.label}>Branch / Online *</label>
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

        <label className={styles.label}>Interested Courses *</label>
        <select
          className={styles.select}
          name="interested_course"
          required
          value={formData.interested_course}
          onChange={handleChange}
        >
          <option value="">Select Course</option>
          <option value="IELTS">IELTS</option>
          <option value="After SSC">After SSC</option>
          <option value="BBA">BBA</option>
          <option value="MBA">MBA</option>
          <option value="Foundation Grammar & Writing">
            Foundation Grammar & Writing
          </option>
          <option value="Spoken English">Spoken English</option>
          <option value="PTE">PTE</option>
          <option value="SAT">SAT</option>
          <option value="GED">GED</option>
          <option value="Kid's English">Kids&apos; English</option>
        </select>

        <label className={styles.label}>Do you have any disability? *</label>
        <div className={styles.radioGroup}>
          <label>
            <input
              type="radio"
              name="disability"
              value={true}
              checked={formData.disability === "true"}
              onChange={handleChange}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="disability"
              value={false}
              checked={formData.disability === "false"}
              onChange={handleChange}
            />{" "}
            No
          </label>
        </div>

        <div className={styles.checkboxContainer}>
          <input
            type="checkbox"
            name="is_agree"
            required
            checked={formData.is_agree}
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

        <button
          type="submit"
          className={styles.button}
          disabled={isSubmitting === "true" ? true : false}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>

      {/* Display Submitted Data as a Table */}
      {submittedData && (
        <div className={styles.tableContainer}>
          <h2 className="mb-4">Submitted Data</h2>
          <div className={styles.table_responsive}>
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
                <tr>
                  <td>{submittedData?.name}</td>
                  <td>{submittedData?.phone}</td>
                  <td>{submittedData?.email}</td>
                  <td>{submittedData?.interested_course}</td>
                  <td>{submittedData?.branch_name}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
