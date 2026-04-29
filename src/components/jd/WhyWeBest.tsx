"use client";

import { motion } from "framer-motion";
import {
  Star,
  Users,
  PoundSterling,
  Shield,
  Clock,
  Heart,
  Wrench,
  MapPin,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Star,
    title: "4.9\u2605 Google Rating",
    description:
      "With over 375 five-star reviews, our reputation speaks for itself. We\u2019re the highest-rated concrete pumping company in Orange County.",
  },
  {
    icon: Users,
    title: "Homeowner-Focused",
    description:
      "Unlike competitors who prioritize commercial jobs, we specialize in residential projects. We understand the unique needs of homeowners.",
  },
  {
    icon: PoundSterling,
    title: "Transparent Pricing",
    description:
      "No hidden fees, no surprise charges. You get a detailed, written quote before any work begins. That\u2019s our guarantee.",
  },
  {
    icon: Shield,
    title: "Licensed & Insured",
    description:
      "CA License #B-982654. Fully insured for your protection. All operators are ACPA certified with clean safety records.",
  },
  {
    icon: Clock,
    title: "Same-Day Service",
    description:
      "Need it done today? We offer same-day and next-day scheduling for homeowners across OC and LA. Flexible availability that fits your timeline.",
  },
  {
    icon: Heart,
    title: "Family-Owned Since 2003",
    description:
      "We\u2019re not a faceless corporation. As a family-owned business, we treat every home like it\u2019s our own.",
  },
  {
    icon: Wrench,
    title: "All Pump Types",
    description:
      "Boom pumps, line pumps, and specialized equipment for any project. We have the right tools for every job, big or small.",
  },
  {
    icon: MapPin,
    title: "Local Community Roots",
    description:
      "Born and raised in Orange County. We sponsor local youth sports, support school fundraisers, and give back to the communities we serve.",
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

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function WhyWeBest() {
  return (
    <section id="why-best" className="bg-white py-20 sm:py-28">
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
            What Sets JD Concrete Pumping Apart
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
            Homeowners across Orange County and Los Angeles trust us for a
            reason.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group flex gap-4 rounded-xl border border-jd-grey-light bg-white p-6 transition-all duration-300 hover:border-jd-red/30 hover:shadow-lg hover:shadow-jd-red/5"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-jd-red/10 transition-colors group-hover:bg-jd-red/20">
                <feature.icon className="size-6 text-jd-red" />
              </div>
              <div>
                <h3 className="text-base font-bold text-jd-black">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-jd-grey">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
