import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const GTM_ID = "GTM-NNKRSWBQ";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Google Search Console ownership verification
  verification: { google: "WjOnBRETk3vmINFF3l8qQS7cKpL7mRIB-_lHXtpsIlg" },
  // Keep the whole site out of search results until launch.
  // Remove this (and public/robots.txt) to go live.
  robots: { index: false, follow: true },
  title: "Khayra | Digital Marketing Agency That Drives Real Business Growth",
  description:
    "Khayra helps businesses build a stronger digital presence with SEO, Google Ads, social media, performance marketing, web development and branding.",
  openGraph: {
    title: "Khayra | Digital Marketing Agency",
    description:
      "Strategy-first digital marketing: SEO, SEM, social, performance marketing, websites and branding.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId={GTM_ID} />
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a href="#main" className="visually-hidden">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
