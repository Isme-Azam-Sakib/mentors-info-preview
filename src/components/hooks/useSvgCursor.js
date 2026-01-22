"use client";
import { useState, useEffect } from "react";

export const useSvgCursor = (svgUrl, svgContent, hotspotX = 16, hotspotY = 16, fallback = "pointer") => {
  const [cursorStyle, setCursorStyle] = useState(fallback);

  useEffect(() => {
    const loadCursor = async () => {
      try {
        let svgText = svgContent;
        
        if (!svgText && svgUrl) {
          const response = await fetch(svgUrl);
          if (!response.ok) {
            setCursorStyle(fallback);
            return;
          }
          svgText = await response.text();
        }

        if (!svgText) {
          setCursorStyle(fallback);
          return;
        }

        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
        const svgElement = svgDoc.querySelector("svg");

        if (!svgElement) {
          setCursorStyle(fallback);
          return;
        }

        svgElement.setAttribute("width", "32");
        svgElement.setAttribute("height", "32");
        
        if (!svgElement.getAttribute("viewBox")) {
          const viewBox = svgElement.getAttribute("viewBox") || "0 0 24 24";
          svgElement.setAttribute("viewBox", viewBox);
        }

        const svgString = new XMLSerializer().serializeToString(svgElement);
        const base64 = btoa(unescape(encodeURIComponent(svgString)));
        const dataUrl = `data:image/svg+xml;base64,${base64}`;
        
        setCursorStyle(`url("${dataUrl}") ${hotspotX} ${hotspotY}, ${fallback}`);
      } catch (error) {
        console.error("Error loading SVG cursor:", error);
        setCursorStyle(fallback);
      }
    };

    loadCursor();
  }, [svgUrl, svgContent, hotspotX, hotspotY, fallback]);

  return cursorStyle;
};
