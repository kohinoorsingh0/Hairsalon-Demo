import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { SALON_CONFIG } from "@/config";
import "./globals.css";

const SITE_TITLE = "Lucy's Hair Salon | Balayage & Brazilian Blowout Houston, TX";
const SITE_DESCRIPTION = `${SALON_CONFIG.businessName} at ${SALON_CONFIG.address}. 35 years of experience. ${SALON_CONFIG.timing}. Balayage & Brazilian blowout specialist in Houston. Call or WhatsApp ${SALON_CONFIG.phoneDisplay}.`;
const SITE_URL =
  process.env.URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Lucy's Hair Salon",
    "Houston hair salon",
    "Balayage Houston",
    "Brazilian Blowout Houston",
    "Haircut Houston TX",
    "Washington Ave hair salon",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_US",
    siteName: SALON_CONFIG.businessName,
    images: [
      {
        url: "/og-hero.png",
        width: 1200,
        height: 630,
        alt: `${SALON_CONFIG.businessName} — Beautiful Hair, Made Just For You.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-hero.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf7f2",
};

const SALON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: SALON_CONFIG.businessName,
  telephone: SALON_CONFIG.phone,
  image: "/og-hero.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1716 Washington Ave Unit A",
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "77007",
    addressCountry: "US",
  },
  sameAs: [SALON_CONFIG.instagramUrl],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SALON_CONFIG.rating.toFixed(1),
    reviewCount: SALON_CONFIG.reviewsCount,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.setAttribute('data-js','1');",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SALON_JSON_LD),
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-ivory font-sans text-base text-ink antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
