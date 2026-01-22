"use client";
import { useSvgCursor } from "./hooks/useSvgCursor";

/**
 * CustomCursor - A reusable component that applies a custom SVG cursor to its children
 * 
 * @param {string} svgUrl - URL path to an SVG file (e.g., "/cursor.svg")
 * @param {string} svgContent - Direct SVG content as string (alternative to svgUrl)
 * @param {number} hotspotX - X coordinate for cursor hotspot (default: 16)
 * @param {number} hotspotY - Y coordinate for cursor hotspot (default: 16)
 * @param {string} className - Additional CSS classes
 * @param {string} fallback - Fallback cursor if SVG fails to load (default: "pointer")
 * @param {boolean} applyToChildren - Whether to apply cursor to all child elements (default: true)
 * 
 * @example
 * // Using SVG file URL
 * <CustomCursor svgUrl="/cursor-location.svg" hotspotX={12} hotspotY={12}>
 *   <div>Hover me for custom cursor</div>
 * </CustomCursor>
 * 
 * @example
 * // Using inline SVG content
 * <CustomCursor svgContent='<svg>...</svg>' hotspotX={16} hotspotY={16}>
 *   <button>Click me</button>
 * </CustomCursor>
 */
const CustomCursor = ({ 
  children, 
  svgUrl, 
  svgContent, 
  hotspotX = 16, 
  hotspotY = 16,
  className = "",
  fallback = "pointer",
  applyToChildren = true
}) => {
  const cursorStyle = useSvgCursor(svgUrl, svgContent, hotspotX, hotspotY, fallback);

  return (
    <div 
      className={className}
      style={{ cursor: cursorStyle }}
      data-custom-cursor={applyToChildren ? "true" : "false"}
    >
      {children}
    </div>
  );
};

export default CustomCursor;
