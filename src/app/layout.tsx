import type { Metadata, Viewport } from "next";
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
    "Edigence Labs",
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

// Matches the site's near-black so the mobile browser bar blends in
export const viewport: Viewport = {
  themeColor: "#070707",
  colorScheme: "dark",
};

const WHATSAPP_MESSAGE = "Hi Edigence Labs, I'd like to discuss a software project.";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD structured data. "SoftwareCompany" is not a schema.org type,
  // so this uses ProfessionalService (a LocalBusiness) alongside Organization.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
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
    ].filter(Boolean),
  };

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          // Escape "<" so the JSON can never close the script tag early
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#070707] text-neutral-100 antialiased selection:bg-white/20 selection:text-white">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to content
        </a>

        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />

        {/* Floating WhatsApp button: dark glass pill, safe-area aware */}
        <a
          href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
          className="group fixed right-4 z-40 flex h-12 items-center gap-2.5 rounded-full border border-white/15 bg-[#0d0d0e]/90 px-3.5 text-white shadow-2xl shadow-black/60 backdrop-blur-xl transition-colors hover:border-white/30 hover:bg-[#151516] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:px-5"
          title="Chat directly on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#070707]"
          />
          <MessageSquare className="h-5 w-5 shrink-0" strokeWidth={1.5} />
          <span className="hidden text-[13px] sm:inline">Chat on WhatsApp</span>
        </a>
      </body>
    </html>
  );
}
