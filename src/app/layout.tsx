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
  title: "JD Concrete Pumping | Professional Concrete Pump Hire in London & South East",
  description:
    "JD Concrete Pumping provides professional boom pump and line pump hire services across London, Kent, Surrey, Essex and the South East. 24/7 emergency service available. Get a free quote today.",
  keywords: [
    "concrete pumping London",
    "boom pump hire",
    "line pump hire",
    "concrete pump Kent",
    "concrete pump Surrey",
    "concrete pump Essex",
    "JD Concrete Pumping",
    "pumped concrete London",
    "concrete delivery",
    "construction pumping",
  ],
  authors: [{ name: "JD Concrete Pumping" }],
  icons: {
    icon: "/logo-icon.svg",
  },
  openGraph: {
    title: "JD Concrete Pumping | Professional Concrete Pump Hire",
    description:
      "London & South East's trusted concrete pumping specialists. Boom & line pump hire for residential and commercial projects.",
    type: "website",
    locale: "en_GB",
    siteName: "JD Concrete Pumping",
  },
  twitter: {
    card: "summary_large_image",
    title: "JD Concrete Pumping | Professional Concrete Pump Hire",
    description:
      "London & South East's trusted concrete pumping specialists.",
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
