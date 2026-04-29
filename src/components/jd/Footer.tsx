"use client";

import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#why-choose-us" },
  { label: "Our Process", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Service Areas", href: "#service-areas" },
  { label: "Get Quote", href: "#quote" },
];

const ocCities = [
  "Fullerton",
  "Anaheim",
  "Irvine",
  "Huntington Beach",
  "Newport Beach",
];

const laCities = [
  "Long Beach",
  "Whittier",
  "Norwalk",
  "Downey",
  "Los Angeles",
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#111111]">
      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Logo + description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Image
              src="/logo.svg"
              alt="JD Concrete Pumping"
              width={160}
              height={40}
              className="h-9 w-auto brightness-0 invert"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Southern California&apos;s most trusted concrete pumping company.
              Serving Orange County &amp; LA County homeowners since 2003.
            </p>
            {/* Social media icons */}
            <div className="mt-6 flex gap-3">
              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="flex size-9 items-center justify-center rounded-lg bg-white/5 text-white/50 transition-all hover:bg-jd-red hover:text-white"
              >
                <svg
                  className="size-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="#"
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-lg bg-white/5 text-white/50 transition-all hover:bg-jd-red hover:text-white"
              >
                <svg
                  className="size-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex size-9 items-center justify-center rounded-lg bg-white/5 text-white/50 transition-all hover:bg-jd-red hover:text-white"
              >
                <svg
                  className="size-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              {/* Google Business */}
              <a
                href="#"
                aria-label="Google Business"
                className="flex size-9 items-center justify-center rounded-lg bg-white/5 text-white/50 transition-all hover:bg-jd-red hover:text-white"
              >
                <svg
                  className="size-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Service Areas
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="text-sm font-semibold text-white/70">
                Orange County
              </li>
              {ocCities.map((city) => (
                <li
                  key={city}
                  className="flex items-center gap-2 text-sm text-white/50"
                >
                  <MapPin className="size-3 text-jd-red/60" />
                  {city}
                </li>
              ))}
              <li className="pt-2 text-sm font-semibold text-white/70">
                Los Angeles County
              </li>
              {laCities.map((city) => (
                <li
                  key={city}
                  className="flex items-center gap-2 text-sm text-white/50"
                >
                  <MapPin className="size-3 text-jd-red/60" />
                  {city}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="tel:+17145550199"
                  className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
                >
                  <Phone className="size-3.5 text-jd-red/60" />
                  (714) 555-0199
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@jdconcretepumping.com"
                  className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
                >
                  <Mail className="size-3.5 text-jd-red/60" />
                  info@jdconcretepumping.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/50">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-jd-red/60" />
                1240 E. Orangethorpe Ave, Unit C,
                <br />
                Fullerton, CA 92831
              </li>
              <li className="flex items-start gap-2 text-sm text-white/50">
                <Clock className="mt-0.5 size-3.5 shrink-0 text-jd-red/60" />
                <span className="whitespace-pre-line">
                  Mon-Fri: 7am-6pm
                  {"\n"}Sat: 8am-3pm
                  {"\n"}Sun: Emergency Only
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} JD Concrete Pumping. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-xs text-white/40 transition-colors hover:text-white/70"
              >
                Privacy Policy
              </a>
              <span className="text-white/20">|</span>
              <a
                href="#"
                className="text-xs text-white/40 transition-colors hover:text-white/70"
              >
                Terms of Service
              </a>
              <span className="text-white/20">|</span>
              <span className="text-xs text-white/40">
                CA License #B-982654
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
