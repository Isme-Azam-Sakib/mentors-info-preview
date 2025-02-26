"use client";

import { useEffect } from "react";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { usePathname } from "next/navigation";

NProgress.configure({ showSpinner: false, speed: 200 });

export default function NProgressHandler() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    NProgress.start();

    const timeout = setTimeout(() => {
      NProgress.done();
    }, 200); // Simulating delay

    return () => clearTimeout(timeout);
  }, [pathname]);

  useEffect(() => {
    const handleRouteChange = () => {
      NProgress.start();

      const timeout = setTimeout(() => {
        NProgress.done();
      }, 200);

      return () => clearTimeout(timeout);
    };

    // Listen to popstate for back/forward navigation
    window.addEventListener("popstate", handleRouteChange);

    return () => {
      window.removeEventListener("popstate", handleRouteChange);
    };
  }, []);

  return null; // This component renders nothing
}
