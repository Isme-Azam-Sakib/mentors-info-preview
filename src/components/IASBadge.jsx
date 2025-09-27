"use client";

import { useEffect } from "react";

export default function IASBadge() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www-cdn.icef.com/scripts/iasbadgeid.js";
    script.async = true;
    script.defer = true;
    script.crossOrigin = "anonymous";
    document.body.appendChild(script);

    return () => {
      // Clean up if needed
      script.remove();
    };
  }, []);

  return (
    <div className="my-2 flex justify-center items-center">
      <span id="iasBadge" data-account-id="0400"></span>
    </div>
  );
}
