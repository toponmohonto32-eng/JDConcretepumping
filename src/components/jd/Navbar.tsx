"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Areas", href: "#service-areas" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-jd-black/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.svg"
            alt="JD Concrete Pumping"
            width={144}
            height={40}
            className="h-9 w-36 sm:h-10 sm:w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-7 xl:flex">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleLinkClick(link.href)}
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop CTA + Phone */}
        <div className="hidden items-center gap-4 xl:flex">
          <a
            href="tel:7145550199"
            className="flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <Phone className="size-4" />
            (714) 555-0199
          </a>
          <Button
            onClick={() => handleLinkClick("#quote")}
            className="bg-jd-red hover:bg-jd-red-dark text-white"
          >
            Get a Quote
          </Button>
        </div>

        {/* Mobile: Phone + Hamburger */}
        <div className="flex items-center gap-3 xl:hidden">
          <a
            href="tel:7145550199"
            className="flex items-center gap-1.5 text-sm font-medium text-white/90"
          >
            <Phone className="size-4" />
            <span className="hidden sm:inline">(714) 555-0199</span>
          </a>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <button
              className="flex size-10 items-center justify-center rounded-md text-white hover:bg-white/10"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
            <SheetContent side="right" className="w-80 bg-jd-black p-0">
              <SheetHeader className="border-b border-white/10 px-6 py-5">
                <SheetTitle className="text-left text-white">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/logo-icon.svg"
                      alt="JD"
                      width={32}
                      height={32}
                    />
                    <span className="text-lg font-bold">JD Concrete Pumping</span>
                  </div>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col px-4 py-4">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="flex w-full items-center rounded-lg px-4 py-3 text-left text-base font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      {link.label}
                    </button>
                  </SheetClose>
                ))}
                <div className="my-4 border-t border-white/10" />
                <SheetClose asChild>
                  <a
                    href="tel:7145550199"
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-white/80 hover:bg-white/10"
                  >
                    <Phone className="size-5 text-jd-red" />
                    <span className="text-base font-medium">
                      (714) 555-0199
                    </span>
                  </a>
                </SheetClose>
                <div className="mt-2 px-4">
                  <Button
                    onClick={() => handleLinkClick("#quote")}
                    className="w-full bg-jd-red hover:bg-jd-red-dark text-white"
                  >
                    Get a Free Quote
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
