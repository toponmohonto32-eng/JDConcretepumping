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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavStore } from "@/lib/store";

const services = [
  {
    slug: "boom-pump-hire",
    icon: ArrowUpFromLine,
    title: "Boom Pump Hire",
    description:
      "Reach up to 47 meters with our state-of-the-art boom pumps. Perfect for multi-story buildings, commercial foundations, and large-scale residential projects across OC and LA.",
  },
  {
    slug: "ready-mix-concrete",
    icon: Truck,
    title: "Ready Mix Concrete Delivery",
    description:
      "Quality concrete delivered on time, every time. From standard 3,000 PSI to high-strength 6,000+ PSI, we coordinate custom mix designs from certified batch plants. Combined with our pumping service, you get one seamless concrete operation.",
  },
  {
    slug: "line-pump-hire",
    icon: GitBranch,
    title: "Line Pump Hire",
    description:
      "Flexible hose lines up to 200+ meters for hard-to-reach areas. Ideal for backyard patios, pool decks, and residential foundations where access is limited.",
  },
  {
    slug: "residential-foundations",
    icon: Home,
    title: "Residential Foundations",
    description:
      "Precision placement for new home foundations, additions, and ADUs. We work with your contractor to ensure perfect concrete placement every time.",
  },
  {
    slug: "driveways-sidewalks",
    icon: Car,
    title: "Driveways & Sidewalks",
    description:
      "Beautiful, durable concrete driveways and sidewalks. From stamped and colored finishes to standard broom finish.",
  },
  {
    slug: "patios-pool-decks",
    icon: Waves,
    title: "Patios & Pool Decks",
    description:
      "Transform your outdoor living space. Our pumps deliver concrete precisely to backyard patios, pool decks, and outdoor kitchens.",
  },
  {
    slug: "retaining-walls",
    icon: BrickWall,
    title: "Retaining Walls",
    description:
      "Engineered concrete placement for retaining walls and hardscape features.",
  },
  {
    slug: "commercial-projects",
    icon: Building2,
    title: "Commercial Projects",
    description:
      "Large-scale concrete placement for warehouses, shopping centers, office buildings, and multi-family developments.",
  },
  {
    slug: "emergency-services",
    icon: Siren,
    title: "Emergency Services",
    description:
      "24/7 emergency service covers Orange County and Los Angeles. Rapid response for time-sensitive projects.",
  },
];

const equipmentStats = [
  {
    icon: Truck,
    value: "12",
    label: "Pump Trucks in Fleet",
    description:
      "A diverse fleet ready for any project size, from small residential jobs to large commercial pours.",
  },
  {
    icon: Ruler,
    value: "28m–47m",
    label: "Boom Pump Range",
    description:
      "Boom pumps ranging from 28 meters to 47 meters, giving us the reach to handle multi-story construction.",
  },
  {
    icon: Gauge,
    value: "200m+",
    label: "Line Pump Reach",
    description:
      "Line pumps capable of delivering concrete over 200 meters through flexible hose systems.",
  },
  {
    icon: ShieldCheck,
    value: "ACPA",
    label: "Certified Standards",
    description:
      "All equipment maintained to the highest American Concrete Pumping Association safety and performance standards.",
  },
  {
    icon: HardHat,
    value: "5+",
    label: "Certified Batch Plants",
    description:
      "Ready Mix partnerships with 5+ certified batch plants, ensuring quality concrete from standard 3,000 PSI to high-strength 6,000+ PSI mix designs.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const serviceImages: Record<string, string> = {
  "boom-pump-hire": "https://images.unsplash.com/photo-1725543186377-83b872c04bfd?w=600&q=80",
  "ready-mix-concrete": "https://images.unsplash.com/photo-1728333689594-9aaaf19dde10?w=600&q=80",
  "line-pump-hire": "https://images.unsplash.com/photo-1776202128321-2576846d556c?w=600&q=80",
  "residential-foundations": "https://images.unsplash.com/photo-1685464196387-854858ce0f4f?w=600&q=80",
  "driveways-sidewalks": "https://images.unsplash.com/photo-1633319987184-55abe254437e?w=600&q=80",
  "patios-pool-decks": "https://images.unsplash.com/photo-1757803772778-59ba09d0adcc?w=600&q=80",
  "retaining-walls": "https://images.unsplash.com/photo-1641698680673-edab78703c0b?w=600&q=80",
  "commercial-projects": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80",
  "emergency-services": "https://images.unsplash.com/photo-1673978483362-7394ef237825?w=600&q=80",
};

export default function ServicesPage() {
  const navigate = useNavStore((s) => s.navigate);

  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden bg-jd-black">
        <div className="absolute left-0 top-0 z-20 h-1 w-full bg-jd-red" />
        <img
          src="https://images.unsplash.com/photo-1725543186377-83b872c04bfd?w=1920&q=80"
          alt="Concrete pumping equipment at job site"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="concrete-pattern absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-jd-red/90 via-jd-red/70 to-jd-black" />
        <div className="absolute -right-24 top-1/4 h-[500px] w-[500px] rounded-full bg-white/5 blur-[120px]" />
        <div className="absolute -left-32 bottom-1/3 h-[400px] w-[400px] rounded-full bg-jd-red/20 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Our Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/80 sm:text-xl"
          >
            Professional concrete pumping solutions for residential and
            commercial projects across Orange County &amp; Los Angeles County.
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
              className="h-14 w-full rounded-lg bg-white px-8 text-base font-semibold text-jd-red shadow-lg transition-all hover:bg-white/90 sm:w-auto sm:text-lg"
            >
              Get a Free Estimate
              <ArrowRight className="ml-2 size-5" />
            </Button>
            <Button
              size="lg"
              asChild
              variant="outline"
              className="h-14 w-full rounded-lg border-white/40 bg-transparent px-8 text-base font-semibold text-white transition-all hover:border-white/60 hover:bg-white/10 sm:w-auto sm:text-lg"
            >
              <a href="tel:+16269267987">
                <Phone className="mr-2 size-5" />
                Call (626) 926-7987
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ─── Services Grid ─── */}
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
              What We Offer
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
              From backyard patios to multi-story commercial foundations, our
              fleet of 12 pump trucks and certified operators deliver precision
              concrete placement for every project.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.slug}
                variants={itemVariants}
                onClick={() => navigate("service-detail", service.slug)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-jd-grey-light bg-white shadow-sm transition-all duration-300 hover:border-jd-red hover:shadow-lg hover:shadow-jd-red/5"
              >
                {/* Service image */}
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-jd-grey-lighter">
                  <img
                    src={serviceImages[service.slug] || ""}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-jd-red/10 transition-colors group-hover:bg-jd-red">
                      <service.icon className="size-6 text-jd-red transition-colors group-hover:text-white" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-jd-black transition-colors group-hover:text-jd-red sm:text-lg">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-jd-grey">
                    {service.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-jd-red transition-all group-hover:gap-2">
                    Learn More
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Our Equipment ─── */}
      <section className="relative overflow-hidden bg-jd-grey-lighter py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              Our Equipment
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
              A well-maintained fleet means fewer delays and better results for
              your project. Here&apos;s what we bring to every job site.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          >
            {equipmentStats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="group rounded-xl border border-jd-grey-light bg-white p-6 shadow-sm transition-all duration-300 hover:border-jd-red hover:shadow-lg hover:shadow-jd-red/5 sm:p-8"
              >
                <div className="flex size-14 items-center justify-center rounded-xl bg-jd-red/10 transition-colors group-hover:bg-jd-red">
                  <stat.icon className="size-7 text-jd-red transition-colors group-hover:text-white" />
                </div>
                <span className="mt-5 block text-3xl font-extrabold text-jd-black sm:text-4xl">
                  {stat.value}
                </span>
                <h3 className="mt-1 text-base font-bold text-jd-black">
                  {stat.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-jd-grey">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Equipment guarantees strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12 grid grid-cols-1 gap-4 rounded-xl bg-jd-black p-6 sm:grid-cols-3 sm:p-8"
          >
            {[
              "All trucks inspected daily before dispatch",
              "Certified ACPA operators on every job",
              "Backup equipment available on standby",
            ].item((text) => (
              <div key={text} className="flex items-center gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-jd-red" />
                <span className="text-sm font-medium text-white/80">
                  {text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="relative overflow-hidden bg-jd-black py-20 sm:py-28">
        <div className="concrete-pattern absolute inset-0 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-jd-red/10 to-transparent" />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
              Whether you&apos;re planning a small residential pour or a large
              commercial project, our team is here to help. Get a free estimate
              today — we respond within 1 hour during business hours.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
                  (626) 926-7987
                </a>
              </Button>
            </div>

            <p className="mt-8 text-sm text-white/40">
              Free estimates &bull; No obligation &bull; Insured &amp;
              licensed
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
