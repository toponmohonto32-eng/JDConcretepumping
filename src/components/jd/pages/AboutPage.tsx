"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useNavStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Star,
  Shield,
  Handshake,
  Award,
  Users,
  HardHat,
  Clock,
  DollarSign,
  FileCheck,
  Home,
  Heart,
  Building2,
  Truck,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Quote,
  MapPin,
  TrendingUp,
  Target,
  Eye,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ------------------------------------------------------------------ */
/*  Section wrapper helper                                             */
/* ------------------------------------------------------------------ */
function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      {children}
    </section>
  );
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

/* ================================================================== */
/*  ABOUT PAGE                                                         */
/* ================================================================== */
export default function AboutPage() {
  const navigate = useNavStore((s) => s.navigate);

  /* ---------- Testimonial carousel state ---------- */
  const testimonials = [
    {
      name: "Michael R.",
      location: "Anaheim Hills",
      rating: 5,
      text: "JD Concrete Pumping made our backyard patio project a breeze. The crew was professional, on time, and cleaned up perfectly. Couldn't have asked for a better experience. Highly recommend to anyone needing concrete pumping!",
    },
    {
      name: "Jennifer L.",
      location: "Irvine",
      rating: 5,
      text: "We had a tricky layout for our new driveway and the JD team handled it flawlessly. Their expertise with the pump truck saved us days of manual labor. Fair pricing and outstanding communication throughout the entire project.",
    },
    {
      name: "David K.",
      location: "Newport Beach",
      rating: 5,
      text: "As a general contractor, I've worked with many pumping companies. JD Concrete Pumping is by far the most reliable. They show up when they say they will and their operators are top-notch professionals.",
    },
    {
      name: "Sarah M.",
      location: "Fullerton",
      rating: 5,
      text: "From the first phone call to the finished pour, everything was seamless. Jim and his team treated our small residential project with the same care as a large commercial job. That's true professionalism.",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = useCallback(() => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevTestimonial = useCallback(() => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [nextTestimonial]);

  /* ---------- Core values data ---------- */
  const coreValues = [
    {
      icon: Shield,
      title: "Safety First",
      desc: "Every job begins and ends with safety protocols that protect our team and your property.",
    },
    {
      icon: Handshake,
      title: "Honesty",
      desc: "Transparent pricing, honest timelines, and straightforward communication — always.",
    },
    {
      icon: Award,
      title: "Quality",
      desc: "We never cut corners. Every pour meets the highest industry standards.",
    },
    {
      icon: Users,
      title: "Community",
      desc: "We invest in the neighborhoods we serve — because Southern California is our home.",
    },
  ];

  /* ---------- What Sets Us Apart data ---------- */
  const features = [
    {
      icon: Star,
      title: "4.9★ Google Rating",
      desc: "Over 375 five-star reviews from homeowners who trust us with their most important projects.",
    },
    {
      icon: Home,
      title: "Homeowner-Focused",
      desc: "We specialize in residential projects and understand what homeowners care about most.",
    },
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      desc: "Detailed quotes with no hidden fees. You'll know exactly what to expect before we arrive.",
    },
    {
      icon: FileCheck,
      title: "Licensed & Insured",
      desc: "Fully licensed (CA Lic. #B-982654) and insured for your complete peace of mind.",
    },
    {
      icon: Clock,
      title: "Same-Day Service",
      desc: "Need it done fast? We offer same-day and next-day scheduling to keep your project moving.",
    },
    {
      icon: Heart,
      title: "Family-Owned Since 2003",
      desc: "Three generations of concrete expertise with old-school values and modern equipment.",
    },
    {
      icon: Truck,
      title: "All Pump Types",
      desc: "Line pumps, boom pumps, and trailer pumps — we have the right equipment for every job.",
    },
    {
      icon: Building2,
      title: "Local Community Roots",
      desc: "Born and raised in Southern California. We know the terrain, regulations, and people.",
    },
  ];

  /* ---------- Community giving items ---------- */
  const communityItems = [
    { icon: TrendingUp, label: "Youth Sports Sponsorships" },
    { icon: Heart, label: "School Fundraisers" },
    { icon: Home, label: "Habitat for Humanity" },
    { icon: Users, label: "Local Business Alliance" },
  ];

  /* ---------- Stats data ---------- */
  const stats = [
    { value: "1,000+", label: "Projects Completed" },
    { value: "22+", label: "Years in Business" },
    { value: "4.9★", label: "Google Rating" },
    { value: "375+", label: "Five-Star Reviews" },
  ];

  /* ================================================================ */
  return (
    <div className="min-h-screen bg-white">
      {/* ============================================================ */}
      {/*  1. HERO SECTION                                             */}
      {/* ============================================================ */}
      <Section className="relative overflow-hidden bg-jd-black py-28 md:py-36" id="about-hero">
        <img
          src="https://images.unsplash.com/photo-1668056511860-181d73e164db?w=1920&q=80"
          alt="Concrete pumping team at work"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Concrete-pattern overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        {/* Hero gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />
        {/* Red accent line */}
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

        <Container className="relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.span
              variants={fadeUp}
              custom={0}
              className="mb-4 inline-block rounded-full border border-jd-red/30 bg-jd-red/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-jd-red"
            >
              About Us
            </motion.span>
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              About{" "}
              <span className="bg-gradient-to-r from-jd-red to-red-400 bg-clip-text text-transparent">
                JD Concrete Pumping
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400 sm:text-xl"
            >
              Southern California&apos;s Most Trusted Concrete Pumping Company Since 2003
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="mt-8 flex items-center justify-center gap-4">
              <Button
                size="lg"
                onClick={() => navigate("contact")}
                className="bg-jd-red font-bold text-white hover:bg-jd-red/90"
              >
                Get Free Estimate
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-neutral-600 font-bold text-white hover:bg-white/10"
              >
                <a href="tel:+16269267987">
                  <Phone className="mr-2 h-4 w-4" />
                  (626) 926-7987
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      {/* ============================================================ */}
      {/*  2. OUR STORY SECTION                                        */}
      {/* ============================================================ */}
      <Section className="bg-white" id="our-story">
        <Container>
          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Left Panel — Dark */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
              className="relative overflow-hidden rounded-2xl bg-jd-black p-10 md:p-14"
            >
              <img
                src="https://images.unsplash.com/photo-1772632905125-79bb4a9edb7d?w=800&q=80"
                alt="Concrete pump equipment"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              {/* Subtle decorative element */}
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-jd-red/10" />
              <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-jd-red/5" />

              <div className="relative z-10">
                <motion.div variants={fadeUp} custom={0} className="flex items-center gap-3">
                  <HardHat className="h-8 w-8 text-jd-red" />
                  <span className="text-sm font-semibold uppercase tracking-widest text-neutral-400">
                    Our Story
                  </span>
                </motion.div>
                <motion.p variants={fadeUp} custom={1} className="mt-4 text-7xl font-extrabold leading-none text-white md:text-8xl">
                  22<span className="text-jd-red">+</span>
                </motion.p>
                <motion.p variants={fadeUp} custom={2} className="mt-3 text-2xl font-bold text-neutral-300">
                  Years of Excellence
                </motion.p>
                <motion.div variants={fadeUp} custom={3} className="mt-8 space-y-4">
                  {[
                    "Founded 2003 — Fullerton, CA",
                    "12-Truck Fleet",
                    "25+ ACPA-Certified Operators",
                    "Family-Owned & Operated",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 shrink-0 text-jd-red" />
                      <span className="text-sm text-neutral-300">{item}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            {/* Right Panel — Story Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              <motion.span
                variants={fadeUp}
                custom={0}
                className="text-xs font-semibold uppercase tracking-widest text-jd-red"
              >
                Our Journey
              </motion.span>
              <motion.h2
                variants={fadeUp}
                custom={1}
                className="mt-3 text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl"
              >
                From One Truck to Southern California&apos;s Most Trusted Team
              </motion.h2>
              <motion.div variants={fadeUp} custom={2} className="mt-6 space-y-5 text-jd-grey leading-relaxed">
                <p>
                  In 2003, Jim Delgado founded JD Concrete Pumping with a single pump truck and a vision:
                  to provide Southern California homeowners with the most reliable, professional, and affordable
                  concrete pumping services available.
                </p>
                <p>
                  Starting from his home base in Fullerton, CA, Jim built the company one job at a time — earning
                  a reputation for showing up on time, communicating clearly, and delivering exceptional results.
                  Word spread fast, and within a few years, JD Concrete Pumping had grown into a 12-truck fleet
                  serving communities across Orange County and Los Angeles.
                </p>
                <p>
                  Today, with over 1,000 completed projects and a team of 25+ ACPA-certified operators, JD
                  Concrete Pumping remains family-owned and operated. Jim&apos;s commitment to old-school values —
                  honesty, hard work, and treating every customer like family — hasn&apos;t changed. That&apos;s
                  why homeowners across Southern California continue to trust us with their most important projects.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* ============================================================ */}
      {/*  3. STATS BAR                                                */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-jd-black">
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />
        <Container className="py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="grid grid-cols-2 gap-8 md:grid-cols-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                custom={i}
                className="text-center"
              >
                <p className="text-4xl font-extrabold text-white md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium tracking-wide text-neutral-400">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* ============================================================ */}
      {/*  4. MISSION & VISION SECTION                                 */}
      {/* ============================================================ */}
      <Section className="bg-jd-grey-lighter" id="mission-vision">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="text-xs font-semibold uppercase tracking-widest text-jd-red"
            >
              What Drives Us
            </motion.span>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="mt-3 text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl"
            >
              Mission &amp; Vision
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="mt-14 grid gap-12 md:grid-cols-2"
          >
            {/* Mission */}
            <motion.div
              variants={fadeUp}
              custom={0}
              className="rounded-2xl bg-white p-8 shadow-sm md:p-10"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-jd-red/10">
                  <Target className="h-5 w-5 text-jd-red" />
                </div>
                <h3 className="text-xl font-bold text-jd-black">Our Mission</h3>
              </div>
              <div className="mb-4 h-1 w-12 rounded-full bg-jd-red" />
              <p className="leading-relaxed text-jd-grey">
                To empower Southern California homeowners with reliable, professional, and affordable concrete
                pumping services. We believe every homeowner deserves a contractor who shows up on time,
                communicates clearly, and delivers outstanding results — every single time.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              variants={fadeUp}
              custom={1}
              className="rounded-2xl bg-white p-8 shadow-sm md:p-10"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-jd-red/10">
                  <Eye className="h-5 w-5 text-jd-red" />
                </div>
                <h3 className="text-xl font-bold text-jd-black">Our Vision</h3>
              </div>
              <div className="mb-4 h-1 w-12 rounded-full bg-jd-red" />
              <p className="leading-relaxed text-jd-grey">
                To be recognized as the most trusted concrete pumping company in Southern California — known
                for our unwavering commitment to safety, quality, and community. We aim to set the standard
                by which all concrete pumping companies are measured.
              </p>
            </motion.div>
          </motion.div>

          {/* Core Values */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="mt-16"
          >
            <motion.h3
              variants={fadeUp}
              custom={0}
              className="mb-2 text-center text-xl font-bold text-jd-black"
            >
              Our Core Values
            </motion.h3>
            <div className="mx-auto mb-10 h-1 w-16 rounded-full bg-jd-red" />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {coreValues.map((value, i) => (
                <motion.div
                  key={value.title}
                  variants={scaleIn}
                  custom={i}
                  className="group rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm transition-all hover:border-jd-red/30 hover:shadow-md"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-jd-red/10 transition-colors group-hover:bg-jd-red">
                    <value.icon className="h-7 w-7 text-jd-red transition-colors group-hover:text-white" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-jd-black">{value.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-jd-grey">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* ============================================================ */}
      {/*  5. WHAT SETS US APART SECTION                               */}
      {/* ============================================================ */}
      <Section className="bg-white" id="what-sets-us-apart">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="text-xs font-semibold uppercase tracking-widest text-jd-red"
            >
              Why Choose Us
            </motion.span>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="mt-3 text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl"
            >
              What Sets Us Apart
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mx-auto mt-4 max-w-2xl text-jd-grey"
            >
              We&apos;re not just another concrete pumping company. Here&apos;s why homeowners across Southern
              California choose JD Concrete Pumping for their projects.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="mt-14 grid gap-6 sm:grid-cols-2"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={scaleIn}
                custom={i}
                className="group flex gap-5 rounded-xl border border-neutral-200 bg-white p-6 transition-all hover:border-jd-red/30 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-jd-red/10 transition-colors group-hover:bg-jd-red">
                  <feature.icon className="h-6 w-6 text-jd-red transition-colors group-hover:text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-jd-black">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-jd-grey">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* ============================================================ */}
      {/*  6. COMMUNITY TRUST SECTION                                  */}
      {/* ============================================================ */}
      <Section className="bg-jd-grey-lighter" id="community-trust">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="text-xs font-semibold uppercase tracking-widest text-jd-red"
            >
              Trusted by Hundreds
            </motion.span>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="mt-3 text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl"
            >
              Community Trust
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mx-auto mt-4 max-w-2xl text-jd-grey"
            >
              Our reputation is built on real results and genuine relationships with the homeowners we serve.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="mt-14 grid gap-8 lg:grid-cols-3"
          >
            {/* --- Google Reviews Card --- */}
            <motion.div
              variants={fadeUp}
              custom={0}
              className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-sm text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
              </div>
              <p className="mt-5 text-5xl font-extrabold text-jd-black">4.9</p>
              <div className="mt-2 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="mt-2 text-lg font-semibold text-jd-black">375+ Reviews</p>
              <p className="mt-1 text-sm text-jd-grey">on Google</p>
              <div className="mt-6 h-px w-full bg-neutral-200" />
              <div className="mt-6 space-y-3 text-left text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-jd-red" />
                  <span className="text-jd-grey">Consistently rated 5 stars across all platforms</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-jd-red" />
                  <span className="text-jd-grey">Verified reviews from real customers</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-jd-red" />
                  <span className="text-jd-grey">Top-rated contractor in Orange County</span>
                </div>
              </div>
            </motion.div>

            {/* --- Testimonials Carousel --- */}
            <motion.div
              variants={fadeUp}
              custom={1}
              className="flex flex-col rounded-2xl bg-white p-8 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-jd-black">Customer Stories</h3>
                <div className="flex gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 transition-colors hover:border-jd-red hover:text-jd-red"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 transition-colors hover:border-jd-red hover:text-jd-red"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1">
                {testimonials.map((t, idx) => (
                  <motion.div
                    key={idx}
                    initial={false}
                    animate={{
                      opacity: idx === currentTestimonial ? 1 : 0,
                      x: idx === currentTestimonial ? 0 : 30,
                    }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className={`absolute inset-0 ${
                      idx === currentTestimonial ? "relative" : "pointer-events-none"
                    }`}
                  >
                    <Quote className="mb-3 h-8 w-8 text-jd-red/20" />
                    <p className="flex-1 text-sm leading-relaxed text-jd-grey italic">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-jd-red font-bold text-sm text-white">
                        {t.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-jd-black">{t.name}</p>
                        <div className="flex items-center gap-1 text-xs text-jd-grey">
                          <MapPin className="h-3 w-3" />
                          {t.location}
                        </div>
                      </div>
                      <div className="ml-auto flex gap-0.5">
                        {Array.from({ length: t.rating }).map((_, si) => (
                          <Star
                            key={si}
                            className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Dots indicator */}
              <div className="mt-6 flex justify-center gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTestimonial(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentTestimonial
                        ? "w-6 bg-jd-red"
                        : "w-2 bg-neutral-300 hover:bg-neutral-400"
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>
            </motion.div>

            {/* --- Community Giving Card --- */}
            <motion.div
              variants={fadeUp}
              custom={2}
              className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-sm text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-jd-red/10">
                <Heart className="h-8 w-8 text-jd-red" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-jd-black">Community Giving</h3>
              <p className="mt-2 text-sm leading-relaxed text-jd-grey">
                We believe in giving back to the communities that have supported us for over two decades.
              </p>
              <div className="mt-8 w-full space-y-4">
                {communityItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-lg bg-jd-grey-lighter p-4 transition-colors hover:bg-jd-grey-lighter/80"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-jd-red/10">
                      <item.icon className="h-5 w-5 text-jd-red" />
                    </div>
                    <span className="text-sm font-semibold text-jd-black">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      {/* ============================================================ */}
      {/*  7. CTA SECTION                                              */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-jd-black py-20 md:py-28">
        <img
          src="https://images.unsplash.com/photo-1728333689594-9aaaf19dde10?w=1920&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center opacity-20"
        />
        {/* Decorative elements */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-jd-red/5" />
        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-jd-red/5" />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

        <Container className="relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              Ready to Work With Southern California&apos;s Best?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="mx-auto mt-5 max-w-xl text-lg text-neutral-400"
            >
              Get your free, no-obligation estimate today. Our team is standing by to help make your concrete
              project a success.
            </motion.p>
            <motion.div
              variants={fadeUp}
              custom={2}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button
                size="lg"
                onClick={() => navigate("contact")}
                className="bg-jd-red px-8 font-bold text-white hover:bg-jd-red/90"
              >
                Get Free Estimate
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-neutral-600 px-8 font-bold text-white hover:bg-white/10"
              >
                <a href="tel:+16269267987">
                  <Phone className="mr-2 h-4 w-4" />
                  Call (626) 926-7987
                </a>
              </Button>
            </motion.div>
            <motion.p variants={fadeUp} custom={3} className="mt-6 text-sm text-neutral-500">
              No pressure, no hidden fees — just an honest quote from a trusted local company.
            </motion.p>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
