"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Star,
  Shield,
  Award,
  Clock,
  Users,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const trustBadges = [
  { icon: Star, label: "4.9\u2605 Google Rating" },
  { icon: Award, label: "1,000+ Projects" },
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Clock, label: "22+ Years" },
  { icon: Users, label: "Homeowner Trusted" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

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

      {/* Decorative red glow blurs */}
      <div className="absolute -right-20 top-1/4 h-[500px] w-[500px] rounded-full bg-jd-red/10 blur-[120px]" />
      <div className="absolute -left-32 bottom-1/3 h-[400px] w-[400px] rounded-full bg-jd-red/8 blur-[100px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto max-w-5xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Southern California&apos;s Most{" "}
            <span className="text-red-gradient">Trusted</span>{" "}
            Concrete Pumping Company
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70 sm:text-xl"
          >
            Serving Orange County &amp; Los Angeles County Homeowners Since
            2003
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
              Get a Free Estimate
              <ArrowRight className="ml-2 size-5" />
            </Button>
            <Button
              size="lg"
              asChild
              variant="outline"
              className="h-14 w-full rounded-lg border-white/30 bg-transparent px-8 text-base font-semibold text-white transition-all hover:border-white/50 hover:bg-white/10 sm:w-auto sm:text-lg"
            >
              <a href="tel:+16269267987">
                <Phone className="mr-2 size-5" />
                Call (626) 926-7987
              </a>
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }}
            className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5"
          >
            {trustBadges.map((badge) => (
              <motion.div
                key={badge.label}
                variants={itemVariants}
                className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3 backdrop-blur-sm sm:px-5 sm:py-4"
              >
                <badge.icon className="size-5 text-jd-red sm:size-6" />
                <span className="text-xs font-medium text-white/70 sm:text-sm">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating phone button for mobile */}
      <a
        href="tel:+16269267987"
        className="animate-float fixed bottom-24 right-4 z-40 flex size-14 items-center justify-center rounded-full bg-jd-red shadow-lg shadow-jd-red/30 lg:hidden"
        aria-label="Call us"
      >
        <Phone className="size-6 text-white" />
      </a>
    </section>
  );
}
