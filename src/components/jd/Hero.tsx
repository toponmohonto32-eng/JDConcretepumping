"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Clock,
  Shield,
  Award,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const trustBadges = [
  { icon: Clock, label: "24/7 Emergency Service" },
  { icon: Award, label: "15+ Years Experience" },
  { icon: Shield, label: "ACPA Certified" },
  { icon: Shield, label: "Fully Insured" },
];

export default function Hero() {
  const scrollToQuote = () => {
    const el = document.querySelector("#quote");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-jd-black"
    >
      {/* Background pattern */}
      <div className="concrete-pattern absolute inset-0" />

      {/* Gradient overlay */}
      <div className="hero-gradient absolute inset-0" />

      {/* Decorative diagonal line */}
      <div className="absolute -right-20 top-1/4 h-[600px] w-[600px] rounded-full bg-jd-red/5 blur-3xl" />
      <div className="absolute -left-32 bottom-1/4 h-[400px] w-[400px] rounded-full bg-jd-red/5 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Professional Concrete Pumping{" "}
            <span className="text-red-gradient">Services</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70 sm:text-xl"
          >
            London, Kent, Surrey, Essex &amp; South East England
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              onClick={scrollToQuote}
              className="h-14 w-full rounded-lg bg-jd-red px-8 text-base font-semibold text-white shadow-lg shadow-jd-red/25 transition-all hover:bg-jd-red-dark hover:shadow-xl hover:shadow-jd-red/30 sm:w-auto sm:text-lg"
            >
              Get a Free Quote
              <ArrowRight className="ml-2 size-5" />
            </Button>
            <Button
              size="lg"
              asChild
              variant="outline"
              className="h-14 w-full rounded-lg border-white/30 bg-transparent px-8 text-base font-semibold text-white transition-all hover:border-white/50 hover:bg-white/10 sm:w-auto sm:text-lg"
            >
              <a href="tel:01708123456">
                <Phone className="mr-2 size-5" />
                Call Now: 01708 123 456
              </a>
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
            className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4"
          >
            {trustBadges.map((badge, i) => (
              <div
                key={badge.label}
                className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm sm:px-6"
              >
                <badge.icon className="size-6 text-jd-red" />
                <span className="text-xs font-medium text-white/70 sm:text-sm">
                  {badge.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating phone button for mobile */}
      <a
        href="tel:01708123456"
        className="animate-float fixed bottom-24 right-4 z-40 flex size-14 items-center justify-center rounded-full bg-jd-red shadow-lg shadow-jd-red/30 lg:hidden"
        aria-label="Call us"
      >
        <Phone className="size-6 text-white" />
      </a>
    </section>
  );
}
