"use client";
import React, { useState } from "react";
import styles from "./MessageBox.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

function MessageBox() {
  const [formData, setFormData] = useState({
    fullName: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = () => {
    const { fullName, message } = formData;

    // Validation
    if (!fullName || !message) {
      alert("All fields are required!");
      return;
    }

    // Create the mailto link
    const mailtoLink = `mailto:info@mentors.com?subject=Message from ${encodeURIComponent(
      fullName
    )}&body=${encodeURIComponent(
      `Name: ${fullName}\nMessage:\n${message}`
    )}`;

    // Open the mailto link
    window.location.href = mailtoLink;
  };

  return (
    <div>
      <div className={styles.MessageBox}>
        <h2 className="fs_40">Send Us a Message</h2>
        <p className="fs_18">
          or reach us manually at <b className="cl_red">info@mentors.com</b>
        </p>
        <div className={styles.inputBox}>
          <div className={styles.input}>
            <FontAwesomeIcon icon={faUser} className={styles.icon} />
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>
          <div className={styles.input}>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Enter your Message"
            />
          </div>
          <button className={styles.submit_button} onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default MessageBox;
