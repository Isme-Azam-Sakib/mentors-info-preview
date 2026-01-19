"use client";

import { useState, useEffect } from "react";

const processSvgElement = (element, hasStroke, hasFill) => {
  if (!element) return;

  const style = element.getAttribute("style");
  if (style) {
    let newStyle = style
      .replace(/fill:\s*[^;]+/gi, hasFill ? "fill:currentColor" : "fill:none")
      .replace(/stroke:\s*[^;]+/gi, hasStroke ? "stroke:currentColor" : "stroke:none");

    if (hasFill && !newStyle.includes("fill:")) {
      newStyle += ";fill:currentColor";
    }
    if (hasStroke && !newStyle.includes("stroke:")) {
      newStyle += ";stroke:currentColor";
    }

    element.setAttribute("style", newStyle);
  }

  if (hasFill && element.hasAttribute("fill") && element.getAttribute("fill") !== "none") {
    element.setAttribute("fill", "currentColor");
  }
  if (hasStroke && element.hasAttribute("stroke") && element.getAttribute("stroke") !== "none") {
    element.setAttribute("stroke", "currentColor");
  }

  Array.from(element.children).forEach((child) => {
    processSvgElement(child, hasStroke, hasFill);
  });
};

const detectSvgType = (svgElement) => {
  let hasStroke = false;
  let hasFill = false;

  const checkElement = (element) => {
    if (!element) return;

    const style = element.getAttribute("style") || "";
    const fillAttr = element.getAttribute("fill");
    const strokeAttr = element.getAttribute("stroke");

    if (style.includes("stroke:") && !style.includes("stroke:none")) {
      hasStroke = true;
    }
    if (style.includes("fill:") && !style.includes("fill:none")) {
      hasFill = true;
    }

    if (fillAttr && fillAttr !== "none" && fillAttr !== "transparent") {
      hasFill = true;
    }
    if (strokeAttr && strokeAttr !== "none" && strokeAttr !== "transparent") {
      hasStroke = true;
    }

    Array.from(element.children).forEach((child) => {
      checkElement(child);
    });
  };

  checkElement(svgElement);

  if (!hasStroke && !hasFill) {
    hasFill = true;
  }

  return { hasStroke, hasFill };
};

const SvgIcon = ({ src, alt, className = "w-6 h-6" }) => {
  const [svgContent, setSvgContent] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!src) return;

    fetch(src)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch SVG");
        return res.text();
      })
      .then((text) => {
        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(text, "image/svg+xml");
        const svgElement = svgDoc.querySelector("svg");

        if (!svgElement) {
          throw new Error("No SVG element found");
        }

        svgElement.setAttribute("class", "w-full h-full");
        svgElement.removeAttribute("width");
        svgElement.removeAttribute("height");

        if (!svgElement.getAttribute("viewBox")) {
          const width = svgElement.getAttribute("width") || "24";
          const height = svgElement.getAttribute("height") || "24";
          svgElement.setAttribute("viewBox", `0 0 ${width} ${height}`);
        }

        const { hasStroke, hasFill } = detectSvgType(svgElement);

        if (hasFill) {
          svgElement.setAttribute("fill", "currentColor");
        } else {
          svgElement.setAttribute("fill", "none");
        }

        if (hasStroke) {
          svgElement.setAttribute("stroke", "currentColor");
        }

        processSvgElement(svgElement, hasStroke, hasFill);

        setSvgContent(svgElement.outerHTML);
      })
      .catch(() => setError(true));
  }, [src, className]);

  if (error) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
      />
    );
  }

  if (!svgContent) {
    return (
      <div className={className} />
    );
  }

  return <div className={className} dangerouslySetInnerHTML={{ __html: svgContent }} />;
};

export default SvgIcon;
