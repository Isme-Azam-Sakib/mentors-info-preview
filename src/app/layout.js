import { Manrope, Hind_Siliguri } from "next/font/google";

import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import FooterNew from "@/components/FooterNew";
import NProgressHandler from "@/components/NProgressHandler";
import { Suspense } from "react";
import Chatbot from "@/components/MentorsAI/ChatBot";
import { LeadCollectModalProvider } from "@/contexts/LeadCollectModalContext";

// Import FontAwesome styles globally
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import PageViewTracker from "./analytics/PageViewTracker";
import ImageContextMenuHandler from "@/components/ImageContextMenuHandler";
config.autoAddCss = false; // Disable automatic CSS addition by FontAwesome

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
});

// export const metadata = {
//   title: "Mentors' Information Site",
//   description: "Your one-stop solution for all educational needs",
// };

export default async function RootLayout({ children }) {
  //get footer data

  const footerDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-footer-menus`,
    {
      cache: "no-store",
    }
  );
  const footerData = await footerDataRes.json();
  const GA_MEASUREMENT_ID = "G-YR8J70PDSG";
  return (
    <html lang="en">
      <head>
        {/* Meta Information */}
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* <meta name="description" content={metadata.description} />
        <meta
          name="keywords"
          content="Education, Learning, Mentors, Online Courses"
        /> */}
        <meta name="author" content="Mentors’ Learning" />

        {/* facebook domain verification */}
        <meta
          name="facebook-domain-verification"
          content="qcnokyhnpgn5f1kgxrlwaihtticqrh"
        />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Optional Preloading for FontAwesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
          integrity="sha384-DyZ88mC6Up2uqS4h/K+2pR9Cl/6gMe4rKHiMn3GcsElM0szYm4h/j74JN0bYZbt"
          crossOrigin="anonymous"
        />
        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MMM4PK3L');
          `}
        </Script>
        {/* Google Tag Manager */}

        {/* Google Analytics script */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
        {/* <title>{metadata.title}</title> */}
      </head>
      <body className={`${manrope.variable} ${hindSiliguri.variable} font-sans bg-bgMain`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MMM4PK3L"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* Google Tag Manager (noscript) */}

        <PageViewTracker />
        <ImageContextMenuHandler />
        <LeadCollectModalProvider>
          <Suspense fallback={<> Loading</>}>
            <Navbar />
            <NProgressHandler />
            <Chatbot />
            <main>{children}</main>
            <FooterNew socialData={footerData?.data?.social_links} />
          </Suspense>
        </LeadCollectModalProvider>
      </body>
    </html>
  );
}
