"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: 1,
    title: "Free Consultation",
    description:
      "Call us at (714) 555-0199 or fill out our online form. Tell us about your project \u2014 no commitment required.",
  },
  {
    number: 2,
    title: "Site Assessment",
    description:
      "We\u2019ll visit your property to evaluate access, measurements, and ground conditions. Same-day visits available.",
  },
  {
    number: 3,
    title: "Detailed Quote",
    description:
      "Receive a written quote with transparent pricing \u2014 no hidden fees. We break down every cost so you know exactly what you\u2019re paying for.",
  },
  {
    number: 4,
    title: "Professional Pumping",
    description:
      "Our certified operators arrive on time with the right equipment. We coordinate with your concrete supplier for seamless delivery.",
  },
  {
    number: 5,
    title: "Precision Placement",
    description:
      "Concrete is placed exactly where needed. Our experienced crew ensures clean, efficient work with minimal disruption to your property.",
  },
  {
    number: 6,
    title: "Cleanup & Inspection",
    description:
      "We leave your property spotless. A final walkthrough ensures you\u2019re 100% satisfied with the result.",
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

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Process() {
  return (
    <section id="process" className="bg-jd-grey-lighter py-20 sm:py-28">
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
            How It Works
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
            Our simple 6-step process makes concrete pumping easy for
            homeowners.
          </p>
        </motion.div>

        {/* Steps timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14"
        >
          {/* Desktop: horizontal timeline */}
          <div className="hidden md:block">
            <div className="relative grid grid-cols-6 gap-0">
              {/* Connecting line */}
              <div className="absolute left-[calc(8.33%-2px)] right-[calc(8.33%-2px)] top-8 h-0.5 bg-jd-red/20" />
              {steps.map((step) => (
                <motion.div
                  key={step.number}
                  variants={stepVariants}
                  className="relative flex flex-col items-center px-3"
                >
                  {/* Step number */}
                  <div className="relative z-10 flex size-16 items-center justify-center rounded-full bg-jd-red text-lg font-bold text-white shadow-lg shadow-jd-red/25">
                    {step.number}
                  </div>
                  {/* Content */}
                  <h3 className="mt-5 text-center text-base font-bold text-jd-black">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-center text-sm leading-relaxed text-jd-grey">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="relative md:hidden">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={stepVariants}
                className="relative flex gap-5 pb-10 last:pb-0"
              >
                {/* Vertical line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-jd-red/20" />
                )}
                {/* Step number */}
                <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-jd-red text-base font-bold text-white shadow-lg shadow-jd-red/25">
                  {step.number}
                </div>
                {/* Content */}
                <div className="pt-1">
                  <h3 className="text-base font-bold text-jd-black">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-jd-grey">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
