"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function IASBadge() {
  const badgeRef = useRef(null);
  const [badgeLoaded, setBadgeLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www-cdn.icef.com/scripts/iasbadgeid.js";
    script.crossOrigin = "anonymous";
    document.body.appendChild(script);

    const observer = new MutationObserver(() => {
      if (badgeRef.current && badgeRef.current.hasChildNodes()) {
        setBadgeLoaded(true);
        observer.disconnect(); // Stop observing once badge is loaded
      }
    });

    if (badgeRef.current) {
      observer.observe(badgeRef.current, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      script.remove();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="my-2 flex flex-col justify-center items-center">
      {/* Always render the span so the external script can inject into it */}
      <span ref={badgeRef} id="iasBadge" data-account-id="0400"></span>

      {/* Show fallback if badge not loaded yet */}
      {!badgeLoaded && (
        <div className="flex justify-center items-center">
          <Link
            href="https://www.icef.com/agency/0012000000UQ3Y3AAL"
            target="_blank"
          >
            <Image
              src="/images/achievement/IAS_badge.png"
              width={250}
              height={150}
              alt="IAS Badge"
              className="h-[150px] w-full object-contain px-4 py-3"
            />
          </Link>
        </div>
      )}
    </div>
  );
}
