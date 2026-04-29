"use client";

import { motion } from "framer-motion";
import { ArrowUpFromLine, GitBranch, Layers, Siren } from "lucide-react";

const services = [
  {
    icon: ArrowUpFromLine,
    title: "Boom Pump Hire",
    description:
      "Reach up to 42m. Perfect for high-rise, commercial and large-scale residential projects.",
  },
  {
    icon: GitBranch,
    title: "Line Pump Hire",
    description:
      "Ideal for residential foundations, footings, and hard-to-reach areas. Flexible hose up to 150m.",
  },
  {
    icon: Layers,
    title: "Ground Slab Pumping",
    description:
      "Specialist ground slab and floor construction. Precision placement for warehouses and commercial floors.",
  },
  {
    icon: Siren,
    title: "Emergency Pumping",
    description:
      "24/7 emergency call-out service. Rapid response for urgent concrete pumping needs across the South East.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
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
            Our Services
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
            From residential foundations to commercial high-rises, we have the
            equipment and expertise for every concrete pumping project.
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
