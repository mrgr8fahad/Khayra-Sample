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
  title: "Khayra Tech | Digital Marketing & SaaS Channel Partner",
  description:
    "Khayra runs digital marketing for growing businesses, and sells, launches and supports software for SaaS companies.",
  openGraph: {
    title: "Khayra Tech | Digital Marketing & SaaS Channel Partner",
    description:
      "More leads for your business. More customers for your software.",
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
