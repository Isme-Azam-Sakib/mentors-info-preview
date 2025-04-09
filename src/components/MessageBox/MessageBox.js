"use client";
import React, { useState } from "react";
import styles from "./MessageBox.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";

function MessageBox() {
  const [formData, setFormData] = useState({
    fullName: "",
    message: "",
  });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Clear error message when user starts typing
    if (error && name && value) {
      setError(null);
    }
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async () => {
    const { fullName, message } = formData;

    // Validation
    if (!fullName || !message) {
      setError("Please fill in all fields.");
      return;
    }
    setIsLoading(true);
    setError(null);

    // Simulate an API call
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/contact-us`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name: fullName, message }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }
      toast.success("Message sent successfully!", {
        autoClose: 2000,
      });

      setFormData({ fullName: "", message: "" }); // Reset form
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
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
          {error && <p className={styles.error_message}>{error}</p>}

          <button
            className={styles.submit_button}
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MessageBox;
