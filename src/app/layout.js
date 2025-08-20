import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import NProgressHandler from "@/components/NProgressHandler";
import { Suspense } from "react";
import Chatbot from "@/components/MentorsAI/ChatBot";

// Import FontAwesome styles globally
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false; // Disable automatic CSS addition by FontAwesome

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Mentors' Information Site",
  description: "Your one-stop solution for all educational needs",
};

export default async function RootLayout({ children }) {
  //get footer data

  const footerDataRes = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/get-active-footer-menus`,
    {
      cache: "no-store",
    }
  );
  const footerData = await footerDataRes.json();

  return (
    <html lang="en">
      <head>
        {/* Meta Information */}
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content={metadata.description} />
        <meta
          name="keywords"
          content="Education, Learning, Mentors, Online Courses"
        />
        <meta name="author" content="Mentors Learning" />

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
        <title>{metadata.title}</title>
      </head>
      <body className={inter.className}>
        <Suspense fallback={<> Loading</>}>
          <Navbar />
          <NProgressHandler />
          <Chatbot />
          <main>{children}</main>
          <Footer socialData={footerData?.data?.social_links} />
        </Suspense>
      </body>
    </html>
  );
}
