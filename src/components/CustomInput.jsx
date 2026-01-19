"use client";

import { useState, useEffect } from "react";

export function CustomInput({
  type = "text",
  placeholder,
  value = "",
  onChange,
  className = "",
  required = false,
  label,
  name,
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (onChange) {
      onChange({ target: { name, value: newValue } });
    }
  };

  const hasValue = inputValue.length > 0;
  const isLabelVisible = isFocused || hasValue;
  const displayLabel = label ?? placeholder;
  
  const shouldShowPlaceholder = !isLabelVisible;

  return (
    <div className={`relative ${className}`}>
      <input
        type={type}
        name={name}
        value={inputValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        required={required}
        placeholder={shouldShowPlaceholder ? placeholder : ""}
        className={`
          w-full px-6 py-4 rounded-full bg-transparent text-gray-900 placeholder-[#A9A9A9] border border-gray-200 outline-none focus:ring-2 focus:ring-accent focus:border-transparent
          ${isFocused ? "border-accent" : ""}
        `}
        style={{
          transition: "border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        }}
      />

      <label
        className={`
          absolute left-6 pointer-events-none whitespace-nowrap
          ${isLabelVisible
            ? "top-0 -translate-y-1/2 bg-white px-2 text-xs text-gray-700 opacity-100"
            : "top-1/2 -translate-y-1/2 text-[#A9A9A9] text-base opacity-0"
          }
        `}
        style={{
          transition: "top 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s cubic-bezier(0.4, 0, 0.2, 1), font-size 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        }}
      >
        <span>{displayLabel}</span>
        {required && <span className="ml-1 text-accent">*</span>}
      </label>
    </div>
  );
}
