import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SALON_CONFIG } from "@/config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SALON_CONFIG.businessName} | ${SALON_CONFIG.locationLabel}`,
  description: `${SALON_CONFIG.businessName} at ${SALON_CONFIG.address}. ${SALON_CONFIG.timing}. Call or WhatsApp ${SALON_CONFIG.phoneDisplay}.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf7f2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.setAttribute('data-js','1');",
          }}
        />
      </head>
      <body className="min-h-screen bg-ivory font-sans text-base text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
