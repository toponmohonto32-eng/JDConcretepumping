"use client";

import { motion } from "framer-motion";
import {
  Phone,
  ArrowRight,
  ArrowUpFromLine,
  GitBranch,
  Home,
  Car,
  Waves,
  BrickWall,
  Building2,
  Siren,
  HardHat,
  Truck,
  Ruler,
  Gauge,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Star,
  Zap,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavStore } from "@/lib/store";

const services = [
  {
    slug: "boom-pump-hire",
    icon: ArrowUpFromLine,
    title: "Boom Pump Hire",
    description:
      "Reach up to 47 meters with our state-of-the-art boom pumps. Perfect for multi-story buildings, commercial foundations, and large-scale residential projects.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80",
  },
  {
    slug: "ready-mix-concrete",
    icon: Truck,
    title: "Ready Mix Concrete Delivery",
    description:
      "Quality concrete delivered on time, every time. From standard 3,000 PSI to high-strength 6,000+ PSI, with one seamless operation from delivery to placement.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
  },
  {
    slug: "line-pump-hire",
    icon: GitBranch,
    title: "Line Pump Hire",
    description:
      "Flexible hose lines up to 200+ meters for hard-to-reach areas. Ideal for backyard patios, pool decks, and residential foundations where access is limited.",
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80",
  },
  {
    slug: "residential-foundations",
    icon: Home,
    title: "Residential Foundations",
    description:
      "Precision placement for new home foundations, additions, and ADUs. We work with your contractor to ensure perfect concrete placement every time.",
    image:
      "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=600&q=80",
  },
  {
    slug: "driveways-sidewalks",
    icon: Car,
    title: "Driveways & Sidewalks",
    description:
      "Beautiful, durable concrete driveways and sidewalks. From stamped and colored finishes to standard broom finish — built to last decades.",
    image:
      "https://images.unsplash.com/photo-1633319987184-55abe254437e?w=600&q=80",
  },
  {
    slug: "patios-pool-decks",
    icon: Waves,
    title: "Patios & Pool Decks",
    description:
      "Transform your outdoor living space. Our pumps deliver concrete precisely to backyard patios, pool decks, and outdoor kitchens with minimal disruption.",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80",
  },
  {
    slug: "retaining-walls",
    icon: BrickWall,
    title: "Retaining Walls",
    description:
      "Engineered concrete placement for retaining walls and hardscape features. From small garden walls to large commercial retaining structures.",
    image:
      "https://images.unsplash.com/photo-1621155346337-1d19476ba7d6?w=600&q=80",
  },
  {
    slug: "commercial-projects",
    icon: Building2,
    title: "Commercial Projects",
    description:
      "Large-scale concrete placement for warehouses, shopping centers, office buildings, and multi-family developments across Southern California.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80",
  },
  {
    slug: "emergency-services",
    icon: Siren,
    title: "Emergency Services",
    description:
      "24/7 emergency concrete pumping across Orange County and Los Angeles County. Rapid response with a guaranteed 1-hour arrival time.",
    image:
      "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=600&q=80",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesPage() {
  const navigate = useNavStore((s) => s.navigate);

  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="relative flex min-h-[560px] items-center justify-center overflow-hidden bg-jd-black sm:min-h-[600px]">
        {/* Full bleed background image */}
        <img
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80"
          alt="Concrete pump truck at construction site"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-jd-black/75" />
        {/* Red accent bar */}
        <div className="absolute left-0 top-0 z-20 h-1.5 w-full bg-jd-red" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-32 text-center sm:px-6 sm:py-36 lg:px-8 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Red badge */}
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-jd-red/40 bg-jd-red/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-jd-red sm:text-sm">
              <Zap className="size-3.5" />
              Professional Concrete Solutions
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Our Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-5 max-w-2xl text-base text-white/70 sm:text-lg sm:leading-relaxed"
          >
            From backyard patios to multi-story commercial foundations — our fleet
            of 12 pump trucks and 25+ certified operators deliver precision
            concrete placement across Orange County &amp; Los Angeles County.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row"
          >
            <Button
              size="lg"
              onClick={() => navigate("contact")}
              className="h-12 w-full rounded-md bg-jd-red px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-jd-red-dark sm:h-14 sm:w-auto sm:text-base"
            >
              Get a Free Estimate
              <ArrowRight className="ml-2 size-4" />
            </Button>
            <Button
              size="lg"
              asChild
              variant="outline"
              className="h-12 w-full rounded-md border-2 border-white/30 bg-white/5 px-8 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10 sm:h-14 sm:w-auto sm:text-base"
            >
              <a href="tel:+16269267987">
                <Phone className="mr-2 size-4" />
                Call (626) 926-7987
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ─── Quick Stats Bar ─── */}
      <section className="border-b border-jd-grey-light bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-jd-grey-light sm:grid-cols-4">
          {[
            { icon: Truck, value: "12+", label: "Pump Trucks" },
            { icon: HardHat, value: "25+", label: "Certified Operators" },
            { icon: Star, value: "4.9", label: "Google Rating" },
            { icon: MapPin, value: "59+", label: "Cities Served" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col items-center py-6 sm:py-8"
            >
              <stat.icon className="mb-2 size-5 text-jd-red" />
              <span className="text-2xl font-extrabold text-jd-black sm:text-3xl">
                {stat.value}
              </span>
              <span className="mt-0.5 text-xs font-medium text-jd-grey sm:text-sm">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Services Grid ─── */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              What We Offer
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-sm text-jd-grey sm:text-base sm:leading-relaxed">
              Comprehensive concrete pumping solutions for every project size.
              Click any service to learn more about our capabilities and
              specifications.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => (
              <motion.div
                key={service.slug}
                variants={itemVariants}
                onClick={() => navigate("service-detail", service.slug)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-jd-grey-light bg-white transition-all duration-200 hover:border-jd-red/30"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-jd-black/60 via-transparent to-transparent" />
                  {/* Icon overlay */}
                  <div className="absolute bottom-3 left-3 flex size-10 items-center justify-center rounded-md bg-jd-red transition-transform duration-200 group-hover:scale-110">
                    <service.icon className="size-5 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold text-jd-black transition-colors group-hover:text-jd-red sm:text-lg">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-jd-grey">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-jd-red transition-all group-hover:gap-2.5">
                    Learn More
                    <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Our Equipment (Dark Section with BG Image) ─── */}
      <section className="relative overflow-hidden bg-jd-black py-16 sm:py-24">
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1920&q=80"
          alt="Construction equipment"
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-jd-black/90 via-jd-black/80 to-jd-black/95" />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Our Equipment &amp; Capability
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60 sm:text-base">
              A well-maintained fleet means fewer delays and better results for
              your project.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                icon: Truck,
                value: "12",
                label: "Pump Trucks",
                desc: "A diverse fleet ready for any project size.",
              },
              {
                icon: Ruler,
                value: "28m–47m",
                label: "Boom Reach",
                desc: "Multi-story construction capability.",
              },
              {
                icon: Gauge,
                value: "200m+",
                label: "Line Pump Reach",
                desc: "Flexible hose for tight-access areas.",
              },
              {
                icon: ShieldCheck,
                value: "ACPA",
                label: "Certified Standards",
                desc: "Highest safety & performance standards.",
              },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-jd-red/30 hover:bg-white/10 sm:p-8"
              >
                <div className="flex size-12 items-center justify-center rounded-md bg-jd-red">
                  <stat.icon className="size-6 text-white" />
                </div>
                <span className="mt-5 block text-3xl font-extrabold text-white sm:text-4xl">
                  {stat.value}
                </span>
                <h3 className="mt-1 text-sm font-bold text-white sm:text-base">
                  {stat.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/50 sm:text-sm">
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-10 grid grid-cols-1 gap-4 rounded-lg border border-white/10 bg-white/5 p-5 sm:mt-12 sm:grid-cols-3 sm:p-6"
          >
            {[
              "All trucks inspected daily before dispatch",
              "Certified ACPA operators on every job",
              "Backup equipment available on standby",
            ].map((text) => (
              <div key={text} className="flex items-center gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-jd-red" />
                <span className="text-xs font-medium text-white/70 sm:text-sm">
                  {text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Why Choose JD (with background image) ─── */}
      <section className="relative overflow-hidden bg-jd-grey-lighter py-16 sm:py-24">
        {/* Subtle background */}
        <img
          src="https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=1920&q=80"
          alt="Construction background"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.04]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              Why Choose JD Concrete Pumping?
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-12 grid gap-8 sm:mt-16 md:grid-cols-2 lg:grid-cols-3"
          >
            {[
              {
                icon: Clock,
                title: "On-Time, Every Time",
                desc: "We coordinate directly with your ready-mix supplier so the pump is ready when the concrete arrives. No wasted time, no extra charges.",
              },
              {
                icon: ShieldCheck,
                title: "Fully Licensed & Insured",
                desc: "CA License #B-982654. Full liability insurance, workers' comp, and equipment coverage on every job site.",
              },
              {
                icon: Star,
                title: "4.9 Star Rating",
                desc: "375+ five-star reviews on Google. Our reputation is built on reliability, professionalism, and exceptional results.",
              },
              {
                icon: HardHat,
                title: "ACPA Certified Operators",
                desc: "Every pump operator is ACPA-certified with a minimum of 5 years' experience. Precision and safety on every pour.",
              },
              {
                icon: Zap,
                title: "1-Hour Emergency Response",
                desc: "24/7 emergency dispatch with guaranteed 1-hour response time in Orange County. No answering service — real people.",
              },
              {
                icon: MapPin,
                title: "59+ Cities Covered",
                desc: "Full coverage across Orange County and Los Angeles County. From the coast to the Inland Empire.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="group flex flex-col rounded-lg border border-jd-grey-light bg-white p-6 transition-all duration-200 hover:border-jd-red/30"
              >
                <div className="flex size-11 items-center justify-center rounded-md bg-jd-red/10 transition-colors group-hover:bg-jd-red">
                  <item.icon className="size-5 text-jd-red transition-colors group-hover:text-white" />
                </div>
                <h3 className="mt-4 text-base font-bold text-jd-black sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-jd-grey">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CTA Section (Dark with background) ─── */}
      <section className="relative overflow-hidden bg-jd-black py-16 sm:py-24">
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=1920&q=80"
          alt="Construction site"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-jd-black via-jd-black/85 to-jd-black/70" />
        <div className="absolute left-0 top-0 h-1.5 w-full bg-jd-red" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60 sm:text-base sm:leading-relaxed">
              Whether you&apos;re planning a small residential pour or a large
              commercial project, our team is here to help. Get a free estimate
              today — we respond within 1 hour during business hours.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row">
              <Button
                size="lg"
                onClick={() => navigate("contact")}
                className="h-12 w-full rounded-md bg-jd-red px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-jd-red-dark sm:h-14 sm:w-auto sm:text-base"
              >
                Get a Free Estimate
                <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button
                size="lg"
                asChild
                variant="outline"
                className="h-12 w-full rounded-md border-2 border-white/30 bg-white/5 px-8 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10 sm:h-14 sm:w-auto sm:text-base"
              >
                <a href="tel:+16269267987">
                  <Phone className="mr-2 size-4" />
                  Call (626) 926-7987
                </a>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/40 sm:mt-10 sm:text-sm">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-jd-red" />
                Free Estimates
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-jd-red" />
                No Obligation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-jd-red" />
                Licensed &amp; Insured
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5 text-jd-red" />
                1-Hour Response
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
