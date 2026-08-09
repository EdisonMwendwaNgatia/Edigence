import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COMPANY } from "@/data/company";
import { MessageSquare } from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://edigence.co.ke"),
  title: {
    default: "Edigence Labs — Software Solutions for Modern Businesses",
    template: "%s | Edigence Labs Kenya",
  },
  description:
    "Edigence Labs builds custom software, web applications, mobile apps, e-commerce stores, POS automation, and cloud platforms for modern Kenyan businesses. Build → Automate → Grow.",
  keywords: [
    "software development Kenya",
    "web development Kenya",
    "custom software Nairobi",
    "M-Pesa integration developers",
    "mobile app developers Kenya",
    "business automation Kenya",
    "school management system Kenya",
    "POS software Kenya",
    "Edigence Labs"
  ],
  authors: [{ name: "Edigence Labs", url: "https://edigence.co.ke" }],
  creator: "Edigence Labs",
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://edigence.co.ke",
    title: "Edigence Labs — Software Solutions for Modern Businesses",
    description:
      "Custom software engineering, web applications, M-Pesa e-commerce, and business automation in Kenya. Build → Automate → Grow.",
    siteName: "Edigence Labs",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Edigence Labs - Software Solutions for Modern Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Edigence Labs — Software Solutions for Modern Businesses",
    description:
      "Custom software, web applications, mobile apps, and business automation in Kenya.",
    creator: "@edigencelabs",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data for LocalBusiness & Organization
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareCompany",
    name: COMPANY.name,
    url: "https://edigence.co.ke",
    logo: "https://edigence.co.ke/logo.png",
    description: COMPANY.mission,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.officeAddress,
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "-1.2644",
      longitude: "36.8043",
    },
    sameAs: [
      COMPANY.socials.linkedin,
      COMPANY.socials.twitter,
      COMPANY.socials.github,
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500/20 selection:text-cyan-400">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Sticky Floating WhatsApp Quick Lead Button — safe-area aware */}
        <a
          href={`https://wa.me/${COMPANY.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
          className="fixed right-4 sm:right-6 z-40 p-3.5 sm:px-4 rounded-full bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-bold shadow-2xl shadow-emerald-500/40 hover:scale-105 transition-all flex items-center gap-2 group"
          title="Chat directly on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-5 h-5 sm:w-5 sm:h-5 fill-slate-950 shrink-0" />
          <span className="hidden sm:inline text-xs font-mono tracking-wide pr-1">
            Chat on WhatsApp
          </span>
        </a>
      </body>
    </html>
  );
}
