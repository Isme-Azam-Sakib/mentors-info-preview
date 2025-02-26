"use client";
import React, { useState } from "react";
import styles from "./FeedbackForm.module.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/feedback_save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Feedback submitted successfully!", {
          autoClose: 2000,
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error("Failed to submit feedback. Please try again.", {
          autoClose: 2000,
        });
      }
    } catch (error) {
      toast.error("Failed to submit feedback. Please try again.", {
        autoClose: 2000,
      });
    }
  };

  return (
    <div className={styles.feedback_form_container}>
      <ToastContainer />
      <h2>Feedback Form</h2>
      <form onSubmit={handleSubmit}>
        <div className={styles.form_group1}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.form_group}>
          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select Subject
            </option>
            <option value="Subject">Subject</option>
            <option value="Course">Course</option>
            <option value="Study Abroad">Study Abroad</option>
            <option value="Immigration">Immigration</option>
            <option value="Partnership">Partnership</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className={styles.form_group}>
          <textarea
            name="message"
            placeholder="Write your query.."
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className={styles.submitbtn}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
