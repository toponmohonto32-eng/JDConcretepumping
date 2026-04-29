import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "JD Concrete Pumping | Southern California's Most Trusted Concrete Pumping — Orange County & Los Angeles",
  description:
    "JD Concrete Pumping serves Orange County and Los Angeles County homeowners with professional boom pump, line pump, and ready mix concrete delivery services. 4.9★ rated, licensed & insured since 2003. Free estimates. Call (626) 926-7987.",
  keywords: [
    "concrete pumping Orange County",
    "concrete pumping Los Angeles",
    "concrete pump hire Anaheim",
    "concrete pump Irvine",
    "concrete pump Long Beach",
    "boom pump California",
    "line pump California",
    "residential concrete pumping",
    "concrete driveway",
    "concrete patio",
    "pool deck concrete",
    "concrete foundation",
    "JD Concrete Pumping",
    "ready mix concrete delivery Orange County",
    "ready mix concrete Los Angeles",
    "concrete pump near me",
    "concrete pumping Southern California",
  ],
  authors: [{ name: "JD Concrete Pumping" }],
  icons: {
    icon: "/logo-icon.svg",
  },
  openGraph: {
    title:
      "JD Concrete Pumping | Southern California's Most Trusted Concrete Pumping",
    description:
      "Serving Orange County & LA County homeowners since 2003. 4.9★ Google rating, 1,000+ projects completed. Licensed & insured. Free estimates.",
    type: "website",
    locale: "en_US",
    siteName: "JD Concrete Pumping",
  },
  twitter: {
    card: "summary_large_image",
    title: "JD Concrete Pumping | Orange County & LA",
    description:
      "Southern California's most trusted concrete pumping company. 4.9★ rated, 22+ years experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
