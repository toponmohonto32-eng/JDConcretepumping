"use client";

import { motion } from "framer-motion";
import { HardHat, Users, Truck, ClipboardCheck, Star } from "lucide-react";

const stats = [
  { label: "Team Members", value: "25+", icon: Users },
  { label: "Pump Trucks", value: "12", icon: Truck },
  { label: "Projects", value: "1,000+", icon: ClipboardCheck },
  { label: "Reviews", value: "375+", icon: Star },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split layout */}
        <div className="grid items-stretch gap-0 lg:grid-cols-5">
          {/* Left panel - dark visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden bg-jd-black p-8 sm:min-h-[420px] lg:col-span-2 lg:rounded-l-2xl"
          >
            {/* Concrete pattern overlay */}
            <div className="concrete-pattern absolute inset-0" />

            {/* Decorative red accent line */}
            <div className="absolute right-0 top-1/2 h-1/2 w-1 -translate-y-1/2 rounded-full bg-jd-red" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <HardHat className="mb-6 size-16 text-jd-red/80" />
              <span className="text-7xl font-extrabold text-jd-red sm:text-8xl lg:text-9xl">
                22+
              </span>
              <span className="mt-2 text-lg font-semibold tracking-wide text-white/90 sm:text-xl">
                Years Serving
              </span>
              <span className="mt-1 text-sm text-white/50">
                Orange County &amp; Los Angeles County
              </span>
            </div>

            {/* Decorative corner accents */}
            <div className="absolute left-6 top-6 h-8 w-8 border-l-2 border-t-2 border-jd-red/30" />
            <div className="absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-jd-red/30" />
          </motion.div>

          {/* Right panel - text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-3 lg:rounded-r-2xl lg:border lg:border-l-0 lg:border-jd-grey-light"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              About JD Concrete Pumping
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-jd-red" />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-jd-grey-dark sm:text-lg">
              <p>
                Founded in 2003 by Jim Delgado, JD Concrete Pumping started with
                a single pump truck and a simple belief: every homeowner deserves
                the same level of professional concrete service as commercial
                developers. What began as a one-man operation in Orange County has
                grown into Southern California&apos;s most trusted concrete pumping
                company.
              </p>
              <p>
                With over 22 years of experience serving Orange County and Los
                Angeles County communities, we&apos;ve completed more than 1,000
                residential projects — from small backyard patios in Irvine to
                large foundation pours in Anaheim Hills. Our team of 25+ certified
                operators brings unmatched expertise to every job.
              </p>
              <p>
                We&apos;re not just a service provider — we&apos;re your neighbors.
                We live in the communities we serve, our kids go to local schools,
                and we take pride in contributing to the growth and beauty of
                Southern California. When you hire JD, you&apos;re hiring family.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mini stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              className="group flex items-center gap-4 rounded-xl border border-jd-grey-light bg-white p-4 shadow-sm transition-all duration-300 hover:border-jd-red/30 hover:shadow-md"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-jd-red/10 text-jd-red transition-colors duration-300 group-hover:bg-jd-red group-hover:text-white">
                <stat.icon className="size-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-jd-black sm:text-2xl">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-jd-grey sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
