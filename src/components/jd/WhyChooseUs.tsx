"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Clock,
  Award,
  Users,
  MapPin,
  PoundSterling,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "ACPA Certified Operators",
    description:
      "All our operators hold ACPA certifications, ensuring the highest standards of safety and professionalism.",
  },
  {
    icon: Clock,
    title: "Same Day Availability",
    description:
      "Need concrete pumped urgently? We offer same-day and next-day service across our coverage area.",
  },
  {
    icon: Award,
    title: "Schwing Stetter Partnership",
    description:
      "Our fleet of premium Schwing Stetter pumps guarantees reliability and performance on every job.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "With over 15 years in the industry, our team has the expertise to handle projects of any scale.",
  },
  {
    icon: MapPin,
    title: "Wide Coverage Area",
    description:
      "We serve London, Kent, Surrey, Essex, Sussex, Hampshire and the wider South East.",
  },
  {
    icon: PoundSterling,
    title: "Competitive Pricing",
    description:
      "Transparent pricing with no hidden fees. Get a detailed quote before any work begins.",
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

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-white py-20 sm:py-28">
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
            Why Choose JD Concrete Pumping
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
            We&apos;re the trusted choice for concrete pumping across London
            and the South East. Here&apos;s why.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="flex gap-4"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-jd-red/10">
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
