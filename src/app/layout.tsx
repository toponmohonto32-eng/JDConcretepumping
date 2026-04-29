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

        {/* JSON-LD Structured Data for Local Business SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "JD Concrete Pumping, Inc.",
              image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
              url: "https://www.jdconcretepumping.com",
              telephone: "+1-626-926-7987",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1240 E. Orangethorpe Ave, Unit C",
                addressLocality: "Fullerton",
                addressRegion: "CA",
                postalCode: "92831",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 33.8704,
                longitude: -117.9242,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "07:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "08:00",
                  closes: "15:00",
                },
              ],
              priceRange: "$$$",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "375",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
