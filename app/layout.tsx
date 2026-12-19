declare global { interface Window { gtag?: (...args: unknown[]) => void } }

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { BookingModalProvider } from "./components/BookingModal";
import ChatWidget from "./components/ChatWidget";
import { SITE_URL, BUSINESS_ID, AGENT_API_URL } from "./lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "We Repair Only Sub-Zero | Houston Sub-Zero Repair Specialists",
  description:
    "Independent Sub-Zero repair specialists in Houston. EPA 608 certified technicians. Serving River Oaks, Memorial, Katy, Sugar Land and surrounding areas. Call (346) 413-8813.",
  verification: {
    google: "rurQDPK0kn9jRAUggXMijR8O8xmNrruPeIUrBICA3Qw",
  },
  icons: {
    icon: [
      { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0F172A",
};

const schema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: "WeRepairSubZero",
  description:
    "Independent service for out-of-warranty Sub-Zero refrigerators and freezers in the Houston area. EPA 608 certified, insured technicians. We service Sub-Zero only.",
  url: SITE_URL,
  telephone: "+13464138813",
  email: "info@werepairsubzero.com",
  image: `${SITE_URL}/kitchen-whyus.jpg`,
  logo: `${SITE_URL}/logo.png`,
  makesOffer: {
    "@type": "Offer",
    price: "120",
    priceCurrency: "USD",
    description: "Diagnostic / service call, applied toward the work if the repair proceeds",
    itemOffered: { "@type": "Service", name: "Sub-Zero diagnostic visit" },
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "11020 Katy Fwy Suite #117",
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "77043",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.7828,
    longitude: -95.5765,
  },
  openingHours: "Mo-Sa 08:00-18:00",
  priceRange: "$$",
  areaServed: [
    "Houston", "Katy", "Sugar Land", "The Woodlands",
    "Spring", "Cypress", "Pearland", "Bellaire",
    "River Oaks", "Memorial",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="service-desc" type="application/openapi+json" href="/openapi.json" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
        <link rel="alternate" type="application/json" href={AGENT_API_URL} title="Agent booking API" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-YSLTHX24RJ"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-YSLTHX24RJ');
        `}
      </Script>
      <body className="font-sans antialiased text-[#1E293B]">
        <BookingModalProvider>{children}</BookingModalProvider>
        <ChatWidget />
      </body>
    </html>
  );
}
