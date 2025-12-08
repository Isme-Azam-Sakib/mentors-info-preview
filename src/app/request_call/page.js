"use client";
import React, { useState } from "react";
import styles from "./request_call.module.css";
import emailjs from "emailjs-com";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function RequestCallPage() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "+880",
    branch: "",
    email: "",
  });

  const branches = [
    "Banani",
    "Kalabagan",
    "Mouchak",
    "Mirpur",
    "Uttara 1",
    "Uttara 2",
    "Wari",
  ]; // Add branch options

  const branchEmails = {
    Kalabagan: "taslima@mentors.com.bd",
    Banani: "mustarin.mentors@gmail.com",
    Mirpur: "badhon@mentors.com.bd",
    Mouchak: "mouchak@mentors.com.bd",
    "Uttara 1": ["sathi@mentors.com.bd", "sajib@mentors.com.bd"],
    "Uttara 2": "atia@mentors.com.bd",
    Wari: "anwar@mentors.com.bd",
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Validation for mobile number
    if (name === "mobile") {
      // Allow only numbers and enforce exact length of 14
      if (!/^\+?[0-9]*$/.test(value) || value.length > 14) {
        return;
      }
    }

    // Validation for email to omit spaces
    if (name === "email") {
      setFormData({ ...formData, [name]: value.replace(/\s+/g, "") });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, mobile, branch, email } = formData;

    // Basic validations
    if (!name || !mobile || !branch || !email) {
      toast.warning("All fields are required!");
      return;
    }

    if (mobile.length !== 14) {
      toast.warning("Mobile number is not valid.");
      return;
    }

    const branchManagerEmail = branchEmails[branch];

    try {
      const emailResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/request-call`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData?.name,
            phone: formData?.mobile,
            email: formData?.email,
            branch: formData?.branch,
            to_email: branchManagerEmail || null,
          }),
        }
      );
    } catch (emailError) {
      console.error("Error sending email:", emailError);
    }

    // Database: Store request in the database
    try {
      const response = await fetch("/api/request_call", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast.success("Request submitted successfully!");
        setFormData({
          name: "",
          mobile: "+880",
          branch: "",
          email: "",
        });
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (dbError) {
      toast.error("An error occurred while submitting the form.");
    }
  };

  return (
    <div className="ic_container">
      <ToastContainer />
      <div className={styles.container}>
        <h1 className={styles.title}>Request a Call</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Name:
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="mobile" className={styles.label}>
              Mobile Number:
            </label>
            <input
              type="tel"
              id="mobile"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter your mobile number"
              className={styles.input}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Email Address:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              className={styles.input}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="branch" className={styles.label}>
              Select Branch:
            </label>
            <select
              id="branch"
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              className={styles.select}
              required
            >
              <option value="">-- Select Branch --</option>
              {branches.map((branch, index) => (
                <option key={index} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="normal_button">
            Request a call
          </button>
        </form>
      </div>
    </div>
  );
}

export default RequestCallPage;
