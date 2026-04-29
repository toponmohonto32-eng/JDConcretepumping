"use client";

import { motion } from "framer-motion";
import {
  ArrowUpFromLine,
  GitBranch,
  Home,
  Car,
  Waves,
  BrickWall,
  Building2,
  Siren,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: ArrowUpFromLine,
    title: "Boom Pump Hire",
    description:
      "Reach up to 47 meters with our state-of-the-art boom pumps. Perfect for multi-story buildings, commercial foundations, and large-scale residential projects across OC and LA.",
  },
  {
    icon: GitBranch,
    title: "Line Pump Hire",
    description:
      "Flexible hose lines up to 200+ meters for hard-to-reach areas. Ideal for backyard patios, pool decks, and residential foundations where access is limited.",
  },
  {
    icon: Home,
    title: "Residential Foundations",
    description:
      "Precision placement for new home foundations, additions, and ADUs. We work with your contractor to ensure perfect concrete placement every time.",
  },
  {
    icon: Car,
    title: "Driveways & Sidewalks",
    description:
      "Beautiful, durable concrete driveways and sidewalks. From stamped and colored finishes to standard broom finish, we handle residential paving projects of all sizes.",
  },
  {
    icon: Waves,
    title: "Patios & Pool Decks",
    description:
      "Transform your outdoor living space. Our pumps deliver concrete precisely to backyard patios, pool decks, and outdoor kitchens \u2014 even in tight-access areas.",
  },
  {
    icon: BrickWall,
    title: "Retaining Walls",
    description:
      "Engineered concrete placement for retaining walls and hardscape features. We handle both residential and commercial retaining wall projects.",
  },
  {
    icon: Building2,
    title: "Commercial Projects",
    description:
      "Large-scale concrete placement for warehouses, shopping centers, office buildings, and multi-family developments throughout Southern California.",
  },
  {
    icon: Siren,
    title: "Emergency Services",
    description:
      "Need concrete pumped urgently? Our 24/7 emergency service covers Orange County and Los Angeles. Rapid response for time-sensitive projects.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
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
            From small residential patios to large commercial foundations, we
            deliver precision concrete pumping for every project.
          </p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group rounded-xl border border-jd-grey-light bg-white p-6 transition-all duration-300 hover:border-jd-red hover:shadow-lg hover:shadow-jd-red/5 sm:p-8"
            >
              <div className="flex size-14 items-center justify-center rounded-xl bg-jd-red/10 transition-colors group-hover:bg-jd-red/20">
                <service.icon className="size-7 text-jd-red" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-jd-black">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-jd-grey">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
