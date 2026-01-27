"use client";
import React, { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const LeadCollectModal = ({
  config,
  trackingData,
  onClose,
  downloadUrl = "#",
  buttonText = "Download Now"
}) => {
  const { modalConfig, apiEndpoint } = config || {};

  if (!modalConfig) return null;

  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [phoneSubmitted, setPhoneSubmitted] = useState(false);
  const [leadSessionId, setLeadSessionId] = useState(null);
  const [modalOpenedAt, setModalOpenedAt] = useState(null);
  const formDataKey = `leadForm_${trackingData?.ctaId || 'default'}`;

  useEffect(() => {
    setFormData({});
    setCurrentPageIndex(0);
    setErrors({});
    setIsFormSubmitted(false);
    setIsSubmitting(false);
    setIsRedirecting(false);
    setPhoneSubmitted(false);

    const saved = localStorage.getItem(formDataKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const lastPage = typeof parsed.lastPage === 'number' ? parsed.lastPage : 0;

        if (lastPage < modalConfig.pages.length) {
          if (parsed.data) setFormData(parsed.data);
          setCurrentPageIndex(lastPage);

          if (parsed.leadSessionId && parsed.modalOpenedAt) {
            setLeadSessionId(parsed.leadSessionId);
            setModalOpenedAt(parsed.modalOpenedAt);
            return;
          }
        } else {
          localStorage.removeItem(formDataKey);
        }
      } catch (e) {
        console.error("Error loading saved form data:", e);
        localStorage.removeItem(formDataKey);
      }
    }
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
    const opened = new Date().toISOString();
    setLeadSessionId(id);
    setModalOpenedAt(opened);
  }, [formDataKey, modalConfig.pages.length]);

  const handleCloseModal = async () => {
    if (isRedirecting) {
      return;
    }

    if (!isSubmitting && !isFormSubmitted) {
      const phone = formData.phone?.trim();
      const hasPhone = phone && leadSessionId && modalOpenedAt;
      if (hasPhone) {
        await submitPartialForm(formData);
        localStorage.removeItem(formDataKey);
      } else {
        localStorage.setItem(formDataKey, JSON.stringify({
          data: formData,
          lastPage: currentPageIndex,
          leadSessionId: leadSessionId || undefined,
          modalOpenedAt: modalOpenedAt || undefined
        }));
      }

      onClose();
    } else if (isFormSubmitted) {
      onClose();
      localStorage.removeItem(formDataKey);
      setFormData({});
      setCurrentPageIndex(0);
      setErrors({});
      setIsFormSubmitted(false);
      setIsRedirecting(false);
      setPhoneSubmitted(false);
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
      setLeadSessionId(id);
      setModalOpenedAt(new Date().toISOString());
    }
  };

  const validatePage = (pageIndex) => {
    const page = modalConfig.pages[pageIndex];
    if (!page) return true;

    const pageErrors = {};
    page.fields.forEach(field => {
      const fieldValue = formData[field.name]?.trim() || "";

      if (field.required && !fieldValue) {
        pageErrors[field.name] = `${field.label} is required`;
      } else if (fieldValue) {
        if (field.type === "email") {
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValue)) {
            pageErrors[field.name] = "Please enter a valid email address (e.g., example@email.com)";
          }
        } else if (field.type === "tel") {
          if (fieldValue && fieldValue.length < 5) {
            pageErrors[field.name] = "Please enter a valid phone number";
          }
        } else if (field.type === "text" && field.required && fieldValue.length < 2) {
          pageErrors[field.name] = `${field.label} must be at least 2 characters long`;
        } else if (field.name === "interestedCourse" && field.required && !fieldValue) {
          pageErrors[field.name] = `Please select a ${field.label}`;
        }
      }
    });

    setErrors(pageErrors);
    return Object.keys(pageErrors).length === 0;
  };

  const submitPartialForm = async (data) => {
    if (!leadSessionId || !modalOpenedAt) return;
    const phone = (data.phone || "").trim().replace(/\D/g, "");
    if (!phone) return;

    try {
      const getDeviceType = () => {
        if (typeof window === 'undefined') return 'unknown';
        const w = window.innerWidth;
        if (w < 768) return 'mobile';
        if (w < 1024) return 'tablet';
        return 'desktop';
      };
      const getUtmParams = () => {
        if (typeof window === 'undefined') return {};
        const p = new URLSearchParams(window.location.search);
        const u = {};
        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(k => {
          if (p.has(k)) u[k] = p.get(k);
        });
        return u;
      };
      const getDeviceInfo = () => {
        if (typeof window === 'undefined' || typeof navigator === 'undefined')
          return { userAgent: "unknown", language: "unknown", platform: "unknown", screen: "0x0" };
        return {
          userAgent: navigator?.userAgent || "unknown",
          language: navigator?.language || "unknown",
          platform: navigator?.platform || "unknown",
          screen: `${window?.screen?.width || 0}x${window?.screen?.height || 0}`
        };
      };

      const apiPayload = {
        phone,
        name: data.name || data.fullName || "",
        email: data.email || "",
        interested_course: data.interestedCourse || "",
        source: "Mentors info site",
        source_page: trackingData?.sourcePage || (typeof window !== 'undefined' ? window.location.pathname : "/"),
        source_section: trackingData?.ctaId || "unknown",
        button_text: trackingData?.buttonText || buttonText || "",
        message: data.message || "",
        lead_session_id: leadSessionId,
        modal_opened_at: modalOpenedAt,
        update_existing: true,
        meta_data: {
          ...getUtmParams(),
          device: { type: getDeviceType(), ...getDeviceInfo() },
          timestamp: new Date().toISOString(),
          partial_submission: true
        }
      };

      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apiPayload),
      });
    } catch (e) {
      console.error("Error submitting partial form:", e);
    }
  };

  const handleNext = async () => {
    if (!validatePage(currentPageIndex)) {
      return;
    }

    const isLastPage = currentPageIndex === modalConfig.pages.length - 1;

    if (isLastPage) {
      await handleSubmit(true);
    } else {
      setCurrentPageIndex(currentPageIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
      setErrors({});
    }
  };

  const validateField = (fieldName, value, page) => {
    if (!page) return null;

    const field = page.fields.find(f => f.name === fieldName);
    if (!field) return null;

    const fieldValue = value?.trim() || "";

    if (field.required && !fieldValue) {
      return `${field.label} is required`;
    }

    if (fieldValue) {
      if (field.type === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValue)) {
          return "Please enter a valid email address (e.g., example@email.com)";
        }
      } else if (field.type === "tel") {
        if (fieldValue && fieldValue.length < 5) {
          return "Please enter a valid phone number";
        }
      } else if (field.type === "text" && field.required && fieldValue.length < 2) {
        return `${field.label} must be at least 2 characters long`;
      } else if (field.name === "interestedCourse" && field.required && !fieldValue) {
        return `Please select a ${field.label}`;
      }
    }

    return null;
  };

  const handleFieldChange = (fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));

    const currentPage = modalConfig.pages[currentPageIndex];
    const error = validateField(fieldName, value, currentPage);

    if (error) {
      setErrors(prev => ({ ...prev, [fieldName]: error }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (navigateToSubmitPage = false) => {
    if (currentPageIndex < modalConfig.pages.length && !validatePage(currentPageIndex)) {
      return;
    }
    if (!leadSessionId || !modalOpenedAt) return;

    setIsSubmitting(true);

    const getDeviceType = () => {
      if (typeof window === 'undefined') return 'unknown';
      const width = window.innerWidth;
      if (width < 768) return 'mobile';
      if (width < 1024) return 'tablet';
      return 'desktop';
    };

    const getUtmParams = () => {
      if (typeof window === 'undefined') return {};
      const params = new URLSearchParams(window.location.search);
      const utmParams = {};
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(key => {
        if (params.has(key)) {
          utmParams[key] = params.get(key);
        }
      });
      return utmParams;
    };

    const getDeviceInfo = () => {
      if (typeof window === 'undefined' || typeof navigator === 'undefined') {
        return {
          userAgent: "unknown",
          language: "unknown",
          platform: "unknown",
          screen: "0x0"
        };
      }
      return {
        userAgent: navigator?.userAgent || "unknown",
        language: navigator?.language || "unknown",
        platform: navigator?.platform || "unknown",
        screen: `${window?.screen?.width || 0}x${window?.screen?.height || 0}`
      };
    };

    const submissionData = {
      ...formData,
      ...trackingData,
      timestamp: new Date().toISOString()
    };

    try {
      const phoneDigits = (formData.phone || "").replace(/\D/g, "");

      const apiPayload = {
        phone: phoneDigits,
        name: formData.name || formData.fullName || "",
        email: formData.email || "",
        interested_course: formData.interestedCourse || "",
        source: "Mentors info site",
        source_page: trackingData?.sourcePage || (typeof window !== 'undefined' ? window.location.pathname : "/"),
        source_section: trackingData?.ctaId || "unknown",
        button_text: trackingData?.buttonText || buttonText || "",
        message: formData.message || "",
        lead_session_id: leadSessionId,
        modal_opened_at: modalOpenedAt,
        update_existing: true,
        meta_data: {
          ...getUtmParams(),
          device: {
            type: getDeviceType(),
            ...getDeviceInfo()
          },
          timestamp: new Date().toISOString(),
          partial_submission: false
        }
      };

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/leads`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(apiPayload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit lead data");
      }

      localStorage.removeItem(formDataKey);

      if (navigateToSubmitPage) {
        setCurrentPageIndex(modalConfig.pages.length);
        setIsSubmitting(false);
      } else {
        setIsFormSubmitted(true);
        if (modalConfig.submitPage?.redirectAfterSubmit) {
          setIsRedirecting(true);
          const redirectDelay = modalConfig.submitPage.redirectAfterSubmit.delay || 2000;
          setTimeout(() => {
            window.open(modalConfig.submitPage.redirectAfterSubmit.url, modalConfig.submitPage.redirectAfterSubmit.target || "_blank");
            setTimeout(() => {
              setIsRedirecting(false);
              onClose();
            }, 500);
          }, redirectDelay);
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      console.error("Error details:", {
        message: error.message
      });
      if (navigateToSubmitPage) {
        setCurrentPageIndex(modalConfig.pages.length);
      } else {
        setIsFormSubmitted(true);
      }
      setIsRedirecting(false);
      setIsSubmitting(false);
    } finally {
      if (!navigateToSubmitPage) {
        setIsSubmitting(false);
      }
    }
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      if (downloadUrl && downloadUrl !== "#") {
        window.open(downloadUrl, "_blank");
      }
    } catch (error) {
      console.error("Error downloading:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleAdditionalLink = () => {
    if (modalConfig.submitPage?.additionalLink?.url && modalConfig.submitPage.additionalLink.url !== "#") {
      window.open(modalConfig.submitPage.additionalLink.url, "_blank");
    }
  };

  const courses = [
    "IELTS",
    "Spoken English",
    "Advanced Writing",
    "Grammar & Writing",
    "After SSC English",
    "GED",
    "IBA-BBA",
    "IBA-MBA",
    "Kid's English",
    "PTE",
    "SAT"
  ];

  const currentPage = currentPageIndex < modalConfig.pages.length ? modalConfig.pages[currentPageIndex] : null;
  const isSubmitPage = currentPageIndex === modalConfig.pages.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      onClick={(e) => {
        if (!isRedirecting) {
          handleCloseModal(e);
        }
      }}
    >
      <div
        className="bg-white rounded-[50px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {!isFormSubmitted && !isSubmitPage && (
          <div className="absolute top-6 right-6 sm:top-8 sm:right-8">
            <span className="text-gray-500 text-sm font-medium">
              {currentPageIndex + 1}/{modalConfig.pages.length}
            </span>
          </div>
        )}
        {!isFormSubmitted && (
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <i className="fi fi-rr-exclamation-triangle text-[#FFC107] text-xl sm:text-2xl"></i>
            <p className="text-black text-base sm:text-lg font-semibold">
              {isSubmitPage
                ? (modalConfig.submitPage?.headerText || "Review and submit your information")
                : (currentPage?.headerText || "For next step, enter the details below")
              }
            </p>
          </div>
        )}

        {isFormSubmitted ? (
          <div className="text-center py-8">
            <div className="text-green-500 text-4xl mb-4">
              <i className="fi fi-rr-check-circle"></i>
            </div>
            <p className="text-black text-lg mb-6">
              {isRedirecting
                ? (modalConfig.submitPage?.redirectAfterSubmit?.message || "Redirecting you...")
                : "Form submitted successfully!"}
            </p>
            {isRedirecting && (
              <div className="mb-4">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {modalConfig.submitPage?.additionalLink && !isRedirecting && (
                <button
                  onClick={handleAdditionalLink}
                  className="bg-white border-2 border-[#b51d21] text-black font-bold px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
                >
                  <span>{modalConfig.submitPage.additionalLink.text}</span>
                  {modalConfig.submitPage.additionalLink.icon === "compass" && (
                    <i className="fi fi-br-compass-alt text-black"></i>
                  )}
                </button>
              )}
              {!isRedirecting && !modalConfig.submitPage?.hideDownloadButton && (
                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="text-white bg-accent font-bold px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-[#b51d21] transition-colors disabled:opacity-50 shadow-md"
                >
                  {isDownloading ? (
                    <>
                      <span>Downloading...</span>
                      <i className="fi fi-rr-spinner animate-spin"></i>
                    </>
                  ) : (
                    <>
                      <span>{buttonText}</span>
                      <i className="fi fi-rr-cloud-download"></i>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        ) : isSubmitPage ? (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center py-8">
              {modalConfig.submitPage?.additionalLink && (
                <button
                  onClick={handleAdditionalLink}
                  disabled={isSubmitting}
                  className="bg-white border-2 border-accent text-black font-bold px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md w-full sm:w-auto"
                >
                  <span>{modalConfig.submitPage.additionalLink.text}</span>
                  {modalConfig.submitPage.additionalLink.icon === "compass" && (
                    <i className="fi fi-br-compass-alt text-black"></i>
                  )}
                </button>
              )}
            </div>
          </div>
        ) : currentPage ? (
          <div className="space-y-6">
            <div className="space-y-4">
              {currentPage.fields.map((field) => (
                <div key={field.name}>
                  <div className="relative">
                    {field.name === "interestedCourse" && field.options ? (
                      <select
                        value={formData[field.name] || ""}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        disabled={isSubmitting}
                        className={`w-full px-6 py-4 rounded-full bg-[#F7F7F7] text-gray-900 border-none outline-none focus:ring-2 focus:ring-[#b51d21] disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base appearance-none cursor-pointer ${errors[field.name] ? "ring-2 ring-red-500" : ""
                          }`}
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 1.5rem center',
                          paddingRight: '3rem'
                        }}
                      >
                        <option value="" disabled>
                          {field.required ? `${field.label} *` : `Select ${field.label}`}
                        </option>
                        {field.options.map((option) => (
                          <option key={option.value || option} value={option.value || option}>
                            {option.label || option}
                          </option>
                        ))}
                      </select>
                    ) : field.name === "interestedCourse" ? (
                      <select
                        value={formData[field.name] || ""}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        disabled={isSubmitting}
                        className={`w-full px-6 py-4 rounded-full bg-[#F7F7F7] text-gray-900 border-none outline-none focus:ring-2 focus:ring-[#b51d21] disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base appearance-none cursor-pointer ${errors[field.name] ? "ring-2 ring-red-500" : ""
                          }`}
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 1.5rem center',
                          paddingRight: '3rem'
                        }}
                      >
                        <option value="" disabled>
                          {field.required ? `${field.label} *` : `Select ${field.label}`}
                        </option>
                        {courses.map((course) => (
                          <option key={course} value={course}>
                            {course}
                          </option>
                        ))}
                      </select>
                    ) : field.type === "tel" ? (
                      <PhoneInput
                        country={"bd"}
                        value={formData[field.name] || ""}
                        onChange={(phone) => handleFieldChange(field.name, phone)}
                        inputProps={{
                          name: field.name,
                          required: field.required,
                        }}
                        containerClass="!w-full"
                        inputClass="!w-full !py-3 !rounded-full !bg-[#F7F7F7] !text-gray-900 !border-none !outline-none !h-[54px] !pl-14 !text-base shadow-none"
                        buttonClass="!bg-transparent !border-none !rounded-l-full !pl-3"
                        dropdownClass="!bg-white !text-gray-900 !rounded-lg !shadow-xl"
                        enableSearch
                        disableSearchIcon={false}
                        placeholder={field.required ? `${field.label} *` : field.label}
                      />
                    ) : (
                      <input
                        type={field.type}
                        value={formData[field.name] || ""}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        placeholder={field.required ? `${field.label} *` : field.label}
                        disabled={isSubmitting}
                        className={`w-full px-6 py-4 rounded-full bg-[#F7F7F7] text-gray-900 placeholder-[#A9A9A9] border-none outline-none focus:ring-2 focus:ring-[#b51d21] disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base ${errors[field.name] ? "ring-2 ring-red-500" : ""
                          }`}
                      />
                    )}
                  </div>
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm mt-1 ml-2">{errors[field.name]}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-between gap-3">
              {currentPage.showBack && currentPage.backButton && (
                <button
                  onClick={handleBack}
                  disabled={isSubmitting}
                  className="text-white bg-accent font-bold px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-[#b51d21] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                >
                  {currentPage.backButton.icon === "<" && (
                    <i className="fi fi-rr-angle-left"></i>
                  )}
                  <span>{currentPage.backButton.text}</span>
                </button>
              )}

              <button
                onClick={handleNext}
                disabled={isSubmitting}
                className="text-white bg-accent font-bold px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-[#b51d21] transition-colors disabled:opacity-50 disabled:cursor-not-allowed ml-auto shadow-md"
              >
                <span>{currentPage.nextButton?.text || "Next"}</span>
                {currentPage.nextButton?.icon === ">" && (
                  <i className="fi fi-rr-angle-right"></i>
                )}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default LeadCollectModal;
