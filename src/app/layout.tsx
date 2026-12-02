import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";

import { BackToTop } from "@/components/layout/BackToTop";
import { CallbackButton } from "@/components/layout/CallbackButton";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { SEO_CONFIG } from "@/constants/seo";
import { SITE_CONFIG } from "@/constants/site";
import { MAIN_CONTENT_ID, UI_LABELS } from "@/constants/ui";
import { BASE_URL } from "@/lib/seo";
import "@/styles/globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: SEO_CONFIG.defaultTitle, template: SEO_CONFIG.titleTemplate },
  description: SEO_CONFIG.description,
  keywords: [...SEO_CONFIG.keywords],
  openGraph: {
    ...SEO_CONFIG.openGraph,
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.description,
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang={SITE_CONFIG.locale} className={poppins.variable} data-scroll-behavior="smooth">
      <body>
        <a
          href={`#${MAIN_CONTENT_ID}`}
          className="sr-only rounded-btn bg-primary text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:px-5 focus:py-3"
        >
          {UI_LABELS.skipToContent}
        </a>
        <Header />
        <main id={MAIN_CONTENT_ID}>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <CallbackButton />
        <BackToTop />
        <JsonLd />
      </body>
    </html>
  );
}
