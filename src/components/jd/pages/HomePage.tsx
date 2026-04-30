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
  ArrowUpFromLine,
  GitBranch,
  Home,
  Car,
  Waves,
  BrickWall,
  Building2,
  Siren,
  Truck,
  MapPin,
  CheckCircle2,
  Wrench,
  HardHat,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavStore } from "@/lib/store";

const trustBadges = [
  { icon: Star, label: "4.9★ Google Rating" },
  { icon: Award, label: "1,000+ Projects" },
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Clock, label: "22+ Years" },
  { icon: Users, label: "Homeowner Trusted" },
];

const quickServices = [
  { icon: ArrowUpFromLine, title: "Boom Pump Hire", desc: "Reach up to 47 meters with state-of-the-art boom pumps for any project height.", slug: "boom-pump-hire", image: "https://images.unsplash.com/photo-1590644365607-1c5a0a1e9b9c?w=600&q=80", typeLabel: "Equipment" },
  { icon: Truck, title: "Ready Mix Concrete Delivery", desc: "Quality concrete delivered on time. Custom mixes from 2,500 to 6,000+ PSI.", slug: "ready-mix-concrete", image: "https://images.unsplash.com/photo-1571366343168-63aa200a3e48?w=600&q=80", typeLabel: "Delivery" },
  { icon: GitBranch, title: "Line Pump Hire", desc: "Flexible hose lines up to 200+ meters for tight access areas.", slug: "line-pump-hire", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", typeLabel: "Equipment" },
  { icon: Home, title: "Residential Foundations", desc: "Precision placement for new homes, additions & ADUs.", slug: "residential-foundations", image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600&q=80", typeLabel: "Residential" },
  { icon: Car, title: "Driveways & Sidewalks", desc: "Stamped, colored & standard concrete paving solutions.", slug: "driveways-sidewalks", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", typeLabel: "Residential" },
  { icon: Waves, title: "Patios & Pool Decks", desc: "Transform outdoor living with precision concrete placement.", slug: "patios-pool-decks", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", typeLabel: "Outdoor" },
  { icon: BrickWall, title: "Retaining Walls", desc: "Engineered concrete solutions for retaining walls.", slug: "retaining-walls", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80", typeLabel: "Structural" },
  { icon: Building2, title: "Commercial Projects", desc: "Large-scale placement for commercial builds of any size.", slug: "commercial-projects", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80", typeLabel: "Commercial" },
  { icon: Siren, title: "Emergency Services", desc: "24/7 rapid response for urgent concrete pumping needs.", slug: "emergency-services", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80", typeLabel: "24/7" },
];

const recentProjects = [
  { title: "Custom Driveway Installation", location: "Anaheim Hills, CA", type: "Residential", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80" },
  { title: "Pool Deck & Patio Pour", location: "Irvine, CA", type: "Pool Deck", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80" },
  { title: "New Home Foundation", location: "Yorba Linda, CA", type: "Residential", image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600&q=80" },
  { title: "Commercial Retail Center", location: "Huntington Beach, CA", type: "Commercial", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80" },
  { title: "Backyard Oasis Patio", location: "Newport Beach, CA", type: "Pool Deck", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80" },
  { title: "ADU Foundation Pour", location: "Fullerton, CA", type: "Residential", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80" },
];

const whyChoose = [
  { icon: Clock, title: "Same-Day Service", desc: "Need concrete fast? We offer same-day scheduling for most projects." },
  { icon: Shield, title: "Licensed & Insured", desc: "CA License #B-982654. Full liability coverage for your protection." },
  { icon: Users, title: "25+ Certified Operators", desc: "Our experienced team ensures safe, precise placement every time." },
  { icon: Wrench, title: "Full Equipment Fleet", desc: "12 pump trucks ready to deploy — boom, line, and trailer pumps." },
  { icon: CheckCircle2, title: "375+ Five-Star Reviews", desc: "Rated 4.9★ on Google by real homeowners across SoCal." },
  { icon: HardHat, title: "22+ Years Experience", desc: "Serving Orange County & LA County since 2003 with expertise." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function HomePage() {
  const navigate = useNavStore((s) => s.navigate);

  return (
    <>
      {/* ========== HERO SECTION - Full bleed bg image like royalpumpingandjetting.com ========== */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-jd-black">
        {/* Top red accent line */}
        <div className="absolute left-0 top-0 z-20 h-1 w-full bg-jd-red" />

        {/* Full-bleed background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
            alt="Concrete pumping truck on construction site"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Clean dark gradient overlay - ensures text readability, image visible through it */}
        <div className="absolute inset-0 bg-gradient-to-b from-jd-black/70 via-jd-black/50 to-jd-black/90" />

        {/* Subtle concrete texture overlay for depth */}
        <div className="concrete-pattern absolute inset-0" />

        {/* Bottom fade to blend with next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-jd-black to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 pb-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm"
            >
              <Zap className="size-4 text-jd-red" />
              <span className="text-sm font-medium text-white/80">Orange County &amp; LA County&apos;s #1 Concrete Pumping Service</span>
            </motion.div>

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

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="mx-auto mt-6 max-w-2xl text-lg text-white/70 sm:text-xl"
            >
              Professional concrete pumping for residential &amp; commercial projects. Serving homeowners since 2003 with 1,000+ projects completed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button
                size="lg"
                onClick={() => navigate("contact")}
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
                  <span className="text-xs font-medium text-white/70 sm:text-sm">{badge.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <a
          href="tel:+16269267987"
          className="animate-float fixed bottom-24 right-4 z-40 flex size-14 items-center justify-center rounded-full bg-jd-red shadow-lg shadow-jd-red/30 lg:hidden"
          aria-label="Call us"
        >
          <Phone className="size-6 text-white" />
        </a>
      </section>

      {/* ========== QUICK SERVICES - Light section with subtle texture ========== */}
      <section className="relative bg-white py-20 sm:py-28">
        {/* Subtle concrete texture on light background */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              Our Concrete Pumping Services
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
              From small residential patios to large commercial foundations, we deliver precision concrete pumping for every project.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          >
            {quickServices.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                onClick={() => navigate("service-detail", service.slug)}
                className="group cursor-pointer overflow-hidden rounded-xl border border-jd-grey-light bg-white transition-all duration-300 hover:border-jd-red hover:shadow-lg hover:shadow-jd-red/5"
              >
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-jd-grey-lighter">
                  <img src={service.image} alt={service.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-jd-black/60 via-jd-black/10 to-transparent" />
                  <div className="absolute left-3 top-3">
                    <span className="rounded-full bg-jd-red px-3 py-1 text-xs font-semibold text-white">{service.typeLabel}</span>
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-jd-black">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-jd-grey">{service.desc}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-semibold text-jd-red opacity-0 transition-opacity group-hover:opacity-100">
                    Learn More <ArrowRight className="ml-1 size-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 text-center">
            <Button
              onClick={() => navigate("services")}
              variant="outline"
              className="border-jd-red text-jd-red hover:bg-jd-red hover:text-white"
            >
              View All Services <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US - Dark section with visible background image ========== */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        {/* Full background image - concrete construction scene */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1590644365607-1c5a0a1e9b9c?w=1920&q=80"
            alt="Concrete construction"
            className="h-full w-full object-cover"
          />
        </div>
        {/* Dark overlay to ensure readability */}
        <div className="absolute inset-0 bg-jd-black/85" />
        {/* Subtle texture for depth */}
        <div className="concrete-pattern absolute inset-0 opacity-40" />
        {/* Top red accent */}
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Why Choose JD Concrete Pumping?
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
              We combine decades of experience with modern equipment to deliver the best concrete pumping service in Southern California.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {whyChoose.map((item) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/10 sm:p-8"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-jd-red/15">
                  <item.icon className="size-6 text-jd-red" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========== STATS BAR - Dark section with concrete background ========== */}
      <section className="relative overflow-hidden bg-jd-black py-16 sm:py-20">
        {/* Background image at medium opacity */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571366343168-63aa200a3e48?w=1920&q=80"
            alt="Concrete pour"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-jd-black/75" />
        <div className="concrete-pattern absolute inset-0 opacity-30" />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:gap-6 lg:grid-cols-4">
            {[
              { value: "1,000+", label: "Projects Completed" },
              { value: "22+", label: "Years Serving SoCal" },
              { value: "4.9★", label: "Google Rating" },
              { value: "375+", label: "Five-Star Reviews" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center gap-2 py-2"
              >
                <span className="text-4xl font-extrabold text-jd-red sm:text-5xl">{stat.value}</span>
                <span className="text-sm font-medium text-white/70 sm:text-base">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== RECENT PROJECTS - Clean light section with warm undertone ========== */}
      <section className="relative bg-jd-offwhite py-20 sm:py-28">
        {/* Very subtle diagonal pattern */}
        <div className="absolute inset-0 opacity-[0.015]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 35px,
                #000 35px,
                #000 36px
              )`,
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">Recent Projects</h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
              Real projects from real homeowners across Orange County and Los Angeles County.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentProjects.map((project) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                onClick={() => navigate("project-detail", project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}
                className="group cursor-pointer overflow-hidden rounded-xl border border-jd-grey-light bg-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-jd-grey-light">
                  <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                  <div className="absolute left-3 top-3">
                    <span className="rounded-full bg-jd-red/90 px-3 py-1 text-xs font-medium text-white">{project.type}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs text-white/90 backdrop-blur-sm">
                    <MapPin className="size-3" />
                    {project.location}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-jd-black transition-colors group-hover:text-jd-red">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button
              onClick={() => navigate("projects")}
              variant="outline"
              className="border-jd-red text-jd-red hover:bg-jd-red hover:text-white"
            >
              View All Projects <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* ========== QUICK ABOUT - Split layout with background image ========== */}
      <section className="relative overflow-hidden bg-jd-grey-lighter py-20 sm:py-28">
        {/* Subtle concrete texture background */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-0 lg:grid-cols-5">
            {/* Left - Image with dramatic overlay */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative flex min-h-[360px] flex-col overflow-hidden bg-jd-black sm:min-h-[420px] lg:col-span-2 lg:rounded-l-2xl"
            >
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" alt="Concrete pump truck at work" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-jd-black/90 via-jd-black/40 to-jd-black/20" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8">
                <span className="text-7xl font-extrabold text-jd-red sm:text-8xl lg:text-9xl">22+</span>
                <span className="mt-2 text-lg font-semibold tracking-wide text-white/90 sm:text-xl">Years Serving</span>
                <span className="mt-1 text-sm text-white/50">Orange County &amp; Los Angeles County</span>
              </div>
            </motion.div>

            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-3 lg:rounded-r-2xl lg:border lg:border-l-0 lg:border-jd-grey-light"
            >
              <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">About JD Concrete Pumping</h2>
              <div className="mt-3 h-1 w-16 rounded-full bg-jd-red" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-jd-grey-dark sm:text-lg">
                <p>
                  Founded in 2003 by Jim Delgado, JD Concrete Pumping started with a single pump truck and a simple belief: every homeowner deserves the same level of professional concrete service as commercial developers.
                </p>
                <p>
                  With over 22 years of experience serving Orange County and Los Angeles County communities, we&apos;ve completed more than 1,000 residential projects. Our team of 25+ certified operators brings unmatched expertise to every job.
                </p>
              </div>
              <Button
                onClick={() => navigate("about")}
                className="mt-8 w-fit bg-jd-red hover:bg-jd-red-dark text-white"
              >
                Learn More About Us <ArrowRight className="ml-2 size-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== PROCESS PREVIEW - Dark section with bg image ========== */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=1920&q=80"
            alt="Foundation work"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-jd-black/80" />
        <div className="concrete-pattern absolute inset-0 opacity-30" />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">How It Works</h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
              Getting your concrete project done is easy with JD Concrete Pumping.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              { step: "01", title: "Request a Quote", desc: "Call us or fill out our form. We respond within 1 hour during business hours." },
              { step: "02", title: "Free Site Assessment", desc: "Our team visits your property to evaluate access, volume, and requirements." },
              { step: "03", title: "Schedule & Pump", desc: "We arrive on time with the right equipment and pump your concrete precisely." },
              { step: "04", title: "Job Complete", desc: "Clean, professional finish. We clean up after ourselves — no mess left behind." },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={itemVariants}
                className="relative rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8"
              >
                <span className="text-4xl font-extrabold text-jd-red/30 sm:text-5xl">{item.step}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 text-center">
            <Button
              onClick={() => navigate("process")}
              variant="outline"
              className="border-white/30 text-white hover:border-white/50 hover:bg-white/10"
            >
              See Our Full Process <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* ========== CTA SECTION - Dramatic background image ========== */}
      <section className="relative overflow-hidden bg-jd-black py-20 sm:py-28">
        {/* Full background image - more visible this time */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571366343168-63aa200a3e48?w=1920&q=80"
            alt="Concrete pumping equipment"
            className="h-full w-full object-cover"
          />
        </div>
        {/* Gradient overlay - lighter to let image show through */}
        <div className="absolute inset-0 bg-gradient-to-r from-jd-black/80 via-jd-black/60 to-jd-black/80" />
        <div className="concrete-pattern absolute inset-0 opacity-20" />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Start Your Project?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
              Get a free, no-obligation estimate. We&apos;ll get back to you within 1 hour during business hours.
            </p>

            {/* Contact info strip */}
            <div className="mx-auto mt-8 flex max-w-lg flex-col items-center justify-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:flex-row sm:p-6">
              <div className="flex items-center gap-3 text-left">
                <div className="flex size-10 items-center justify-center rounded-full bg-jd-red/15">
                  <Phone className="size-5 text-jd-red" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Call Us Now</p>
                  <a href="tel:+16269267987" className="text-sm font-bold text-white hover:text-jd-red transition-colors">(626) 926-7987</a>
                </div>
              </div>
              <div className="hidden h-10 w-px bg-white/20 sm:block" />
              <div className="flex items-center gap-3 text-left">
                <div className="flex size-10 items-center justify-center rounded-full bg-jd-red/15">
                  <MapPin className="size-5 text-jd-red" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Serving</p>
                  <p className="text-sm font-bold text-white">OC &amp; LA County</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                onClick={() => navigate("contact")}
                className="h-14 w-full rounded-lg bg-jd-red px-8 text-base font-semibold text-white shadow-lg shadow-jd-red/25 hover:bg-jd-red-dark sm:w-auto sm:text-lg"
              >
                Get a Free Estimate
                <ArrowRight className="ml-2 size-5" />
              </Button>
              <Button
                size="lg"
                asChild
                variant="outline"
                className="h-14 w-full rounded-lg border-white/30 bg-transparent px-8 text-base font-semibold text-white hover:border-white/50 hover:bg-white/10 sm:w-auto sm:text-lg"
              >
                <a href="tel:+16269267987">
                  <Phone className="mr-2 size-5" />
                  (626) 926-7987
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
