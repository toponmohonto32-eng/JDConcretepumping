"use client";

import { useState, useEffect } from "react";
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
import { useNavStore, type PageSlug } from "@/lib/store";

const navLinks: { label: string; page: PageSlug }[] = [
  { label: "Services", page: "services" },
  { label: "About", page: "about" },
  { label: "Process", page: "process" },
  { label: "Projects", page: "projects" },
  { label: "Areas", page: "areas" },
  { label: "Contact", page: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentPage = useNavStore((s) => s.currentPage);
  const navigate = useNavStore((s) => s.navigate);
  const goHome = useNavStore((s) => s.goHome);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (page: PageSlug) => {
    setMobileOpen(false);
    navigate(page);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-jd-black/97 backdrop-blur-lg shadow-lg shadow-black/20 border-b border-white/5"
          : "bg-gradient-to-b from-jd-black/80 via-jd-black/40 to-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button onClick={goHome} className="flex items-center">
          <img
            src="/logo.svg"
            alt="JD Concrete Pumping"
            className="h-9 w-auto sm:h-10 lg:h-11"
          />
        </button>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNav(link.page)}
              className={`relative text-[13px] font-semibold uppercase tracking-wide transition-colors ${
                currentPage === link.page
                  ? "text-jd-red after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:bg-jd-red after:rounded-full"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop CTA + Phone */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+16269267987"
            className="flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-jd-red"
          >
            <Phone className="size-4" />
            (626) 926-7987
          </a>
          <Button
            onClick={() => handleNav("contact")}
            className="bg-jd-red hover:bg-jd-red-dark text-white"
          >
            Get a Quote
          </Button>
        </div>

        {/* Mobile: Phone + Hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="tel:+16269267987"
            className="flex items-center gap-1.5 text-sm font-medium text-white/90"
          >
            <Phone className="size-4" />
            <span className="hidden sm:inline">(626) 926-7987</span>
          </a>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          {/* Mobile menu - also show on lg breakpoint as backup */}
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
                    <img
                      src="/logo-icon.svg"
                      alt="JD Concrete Pumping"
                      className="h-8 w-8 rounded"
                    />
                    <span className="text-lg font-bold">JD Concrete Pumping</span>
                  </div>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col px-4 py-4">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.page}>
                    <button
                      onClick={() => handleNav(link.page)}
                      className={`flex w-full items-center rounded-lg px-4 py-3 text-left text-base font-medium transition-colors hover:bg-white/10 ${
                        currentPage === link.page
                          ? "text-jd-red"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </button>
                  </SheetClose>
                ))}
                <div className="my-4 border-t border-white/10" />
                <SheetClose asChild>
                  <a
                    href="tel:+16269267987"
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-white/80 hover:bg-white/10"
                  >
                    <Phone className="size-5 text-jd-red" />
                    <span className="text-base font-medium">(626) 926-7987</span>
                  </a>
                </SheetClose>
                <div className="mt-2 px-4">
                  <Button
                    onClick={() => handleNav("contact")}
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
