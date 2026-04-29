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
  { icon: ArrowUpFromLine, title: "Boom Pump Hire", desc: "Reach up to 47 meters with state-of-the-art boom pumps.", slug: "boom-pump-hire", image: "https://images.unsplash.com/photo-1725543186377-83b872c04bfd?w=600&q=80", typeLabel: "Equipment" },
  { icon: Truck, title: "Ready Mix Concrete Delivery", desc: "Quality concrete delivered on time. Custom mixes from 2,500 to 6,000+ PSI for any project size.", slug: "ready-mix-concrete", image: "https://images.unsplash.com/photo-1728333689594-9aaaf19dde10?w=600&q=80", typeLabel: "Delivery" },
  { icon: GitBranch, title: "Line Pump Hire", desc: "Flexible hose lines up to 200+ meters for tight access.", slug: "line-pump-hire", image: "https://images.unsplash.com/photo-1776202128321-2576846d556c?w=600&q=80", typeLabel: "Equipment" },
  { icon: Home, title: "Residential Foundations", desc: "Precision placement for new homes, additions & ADUs.", slug: "residential-foundations", image: "https://images.unsplash.com/photo-1685464196387-854858ce0f4f?w=600&q=80", typeLabel: "Residential" },
  { icon: Car, title: "Driveways & Sidewalks", desc: "Stamped, colored & standard concrete paving.", slug: "driveways-sidewalks", image: "https://images.unsplash.com/photo-1633319987184-55abe254437e?w=600&q=80", typeLabel: "Residential" },
  { icon: Waves, title: "Patios & Pool Decks", desc: "Transform outdoor living with precision placement.", slug: "patios-pool-decks", image: "https://images.unsplash.com/photo-1757803772778-59ba09d0adcc?w=600&q=80", typeLabel: "Outdoor" },
  { icon: BrickWall, title: "Retaining Walls", desc: "Engineered concrete for retaining walls.", slug: "retaining-walls", image: "https://images.unsplash.com/photo-1641698680673-edab78703c0b?w=600&q=80", typeLabel: "Structural" },
  { icon: Building2, title: "Commercial Projects", desc: "Large-scale placement for commercial builds.", slug: "commercial-projects", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80", typeLabel: "Commercial" },
  { icon: Siren, title: "Emergency Services", desc: "24/7 rapid response for urgent projects.", slug: "emergency-services", image: "https://images.unsplash.com/photo-1673978483362-7394ef237825?w=600&q=80", typeLabel: "24/7" },
];

const recentProjects = [
  { title: "Custom Driveway Installation", location: "Anaheim Hills, CA", type: "Residential", image: "https://images.unsplash.com/photo-1633319987184-55abe254437e?w=600&q=80" },
  { title: "Pool Deck & Patio", location: "Irvine, CA", type: "Pool Deck", image: "https://images.unsplash.com/photo-1757803772778-59ba09d0adcc?w=600&q=80" },
  { title: "New Home Foundation", location: "Yorba Linda, CA", type: "Residential", image: "https://images.unsplash.com/photo-1685464196387-854858ce0f4f?w=600&q=80" },
  { title: "Commercial Retail Center", location: "Huntington Beach, CA", type: "Commercial", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80" },
  { title: "Backyard Oasis Patio", location: "Newport Beach, CA", type: "Pool Deck", image: "https://images.unsplash.com/photo-1685366309327-d9600b3d6a7c?w=600&q=80" },
  { title: "ADU Foundation", location: "Fullerton, CA", type: "Residential", image: "https://images.unsplash.com/photo-1673978483362-7394ef237825?w=600&q=80" },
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
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-jd-black">
        <div className="absolute left-0 top-0 z-20 h-1 w-full bg-jd-red" />
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1772632905125-79bb4a9edb7d?w=1920&q=80" alt="Concrete pumping truck" className="h-full w-full object-cover object-center" />
        </div>
        <div className="concrete-pattern absolute inset-0" />
        <div className="hero-gradient absolute inset-0" />
        <div className="absolute -right-20 top-1/4 h-[500px] w-[500px] rounded-full bg-jd-red/10 blur-[120px]" />
        <div className="absolute -left-32 bottom-1/3 h-[400px] w-[400px] rounded-full bg-jd-red/8 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
          <div className="text-center">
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
              Serving Orange County &amp; Los Angeles County Homeowners Since 2003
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

      {/* Quick Services Overview */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-jd-black/60 to-transparent" />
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

      {/* Stats Bar */}
      <section className="relative overflow-hidden bg-jd-black py-16 sm:py-20">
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
              <div key={stat.label} className="flex flex-col items-center gap-2 py-2">
                <span className="text-4xl font-extrabold text-jd-red sm:text-5xl">{stat.value}</span>
                <span className="text-sm font-medium text-white/70 sm:text-base">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

      {/* Quick About */}
      <section className="bg-jd-grey-lighter py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-0 lg:grid-cols-5">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative flex min-h-[360px] flex-col overflow-hidden bg-jd-black sm:min-h-[420px] lg:col-span-2 lg:rounded-l-2xl"
            >
              <img src="https://images.unsplash.com/photo-1668056511860-181d73e164db?w=800&q=80" alt="Construction workers" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-jd-black/80 via-jd-black/30 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8">
                <span className="text-7xl font-extrabold text-jd-red sm:text-8xl lg:text-9xl">22+</span>
                <span className="mt-2 text-lg font-semibold tracking-wide text-white/90 sm:text-xl">Years Serving</span>
                <span className="mt-1 text-sm text-white/50">Orange County &amp; Los Angeles County</span>
              </div>
            </motion.div>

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

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-jd-black py-20 sm:py-28">
        <img
          src="https://images.unsplash.com/photo-1728333689594-9aaaf19dde10?w=1920&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-10"
        />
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
