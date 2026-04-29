"use client";

import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useNavStore, type PageSlug } from "@/lib/store";

const quickLinks: { label: string; page: PageSlug }[] = [
  { label: "Services", page: "services" },
  { label: "About Us", page: "about" },
  { label: "Our Process", page: "process" },
  { label: "Projects", page: "projects" },
  { label: "Service Areas", page: "areas" },
  { label: "Get Quote", page: "contact" },
];

const ocCities = ["Fullerton", "Anaheim", "Irvine", "Huntington Beach", "Newport Beach"];
const laCities = ["Long Beach", "Whittier", "Norwalk", "Downey", "Los Angeles"];

export default function Footer() {
  const navigate = useNavStore((s) => s.navigate);
  const goHome = useNavStore((s) => s.goHome);

  return (
    <footer className="bg-[#111111]">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Logo + description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <button onClick={goHome} className="inline-block">
              <Image
                src="/logo.svg"
                alt="JD Concrete Pumping"
                width={160}
                height={40}
                className="h-9 w-auto brightness-0 invert"
              />
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Southern California&apos;s most trusted concrete pumping and ready
              mix delivery company. Serving Orange County &amp; LA County
              homeowners since 2003.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                {
                  label: "Facebook",
                  path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
                  href: "#",
                },
                {
                  label: "Instagram",
                  path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
                  href: "#",
                },
                {
                  label: "Google",
                  path: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z M12 2.25A9.77 9.77 0 0 0 2.25 12c0 5.99 4.39 10.95 10.11 11.85v-8.39H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95H15.8c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.39C19.6 23.03 24 18.06 24 12.07 24 5.37 18.63 0 12 0S0 5.37 0 12c0 5.99 4.39 10.95 10.13 11.85z",
                  href: "https://goo.gl/maps/92831",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-lg bg-white/5 text-white/50 transition-all hover:bg-jd-red hover:text-white"
                >
                  <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.page + link.label}>
                  <button
                    onClick={() => navigate(link.page)}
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
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Service Areas</h3>
            <ul className="mt-4 space-y-3">
              <li className="text-sm font-semibold text-white/70">Orange County</li>
              {ocCities.map((city) => (
                <li key={city} className="flex items-center gap-2 text-sm text-white/50">
                  <MapPin className="size-3 text-jd-red/60" />{city}
                </li>
              ))}
              <li className="pt-2 text-sm font-semibold text-white/70">Los Angeles County</li>
              {laCities.map((city) => (
                <li key={city} className="flex items-center gap-2 text-sm text-white/50">
                  <MapPin className="size-3 text-jd-red/60" />{city}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="tel:+16269267987"
                  className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
                >
                  <Phone className="size-3.5 text-jd-red/60" />(626) 926-7987
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@jdconcretepumping.com"
                  className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
                >
                  <Mail className="size-3.5 text-jd-red/60" />info@jdconcretepumping.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/50">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-jd-red/60" />
                1240 E. Orangethorpe Ave, Unit C,<br />Fullerton, CA 92831
              </li>
              <li className="flex items-start gap-2 text-sm text-white/50">
                <Clock className="mt-0.5 size-3.5 shrink-0 text-jd-red/60" />
                <span className="whitespace-pre-line">Mon-Fri: 7am-6pm{"\n"}Sat: 8am-3pm{"\n"}Sun: Emergency Only</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} JD Concrete Pumping. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-xs text-white/40 transition-colors hover:text-white/70">Privacy Policy</a>
              <span className="text-white/20">|</span>
              <a href="#" className="text-xs text-white/40 transition-colors hover:text-white/70">Terms of Service</a>
              <span className="text-white/20">|</span>
              <span className="text-xs text-white/40">CA License #B-982654</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
