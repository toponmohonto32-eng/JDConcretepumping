"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Shield,
  Handshake,
  Award,
  Users,
} from "lucide-react";

const coreValues = [
  { label: "Safety First", icon: Shield },
  { label: "Honesty", icon: Handshake },
  { label: "Quality", icon: Award },
  { label: "Community", icon: Users },
];

export default function MissionVision() {
  return (
    <section id="mission-vision" className="bg-jd-grey-lighter py-20 sm:py-28">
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
            Our Mission &amp; Vision
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
        </motion.div>

        {/* Two-column layout with red divider */}
        <div className="relative mt-14 grid items-start gap-0 md:grid-cols-2 md:gap-10">
          {/* Red vertical divider (desktop only) */}
          <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-jd-red/20 md:block" />

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl bg-white p-6 shadow-sm sm:p-8 lg:p-10"
          >
            {/* Icon */}
            <div className="flex size-14 items-center justify-center rounded-full bg-jd-red/10">
              <Target className="size-7 text-jd-red" />
            </div>

            <h3 className="mt-5 text-2xl font-bold text-jd-black">
              Our Mission
            </h3>
            <div className="mt-2 h-0.5 w-10 rounded-full bg-jd-red" />

            <p className="mt-5 text-base leading-relaxed text-jd-grey-dark">
              To empower Southern California homeowners with reliable,
              professional, and affordable concrete pumping services. We believe
              every family deserves a beautiful, durable concrete project —
              delivered on time, on budget, and with the highest standards of
              quality and safety.
            </p>

            {/* Core Values */}
            <div className="mt-8">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-jd-black/60">
                Core Values
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {coreValues.map((value) => (
                  <div
                    key={value.label}
                    className="flex flex-col items-center gap-2 rounded-xl border border-jd-grey-light bg-jd-grey-lighter p-3 transition-all duration-300 hover:border-jd-red/30 hover:shadow-sm"
                  >
                    <div className="flex size-10 items-center justify-center rounded-full bg-jd-red/10 text-jd-red">
                      <value.icon className="size-4" />
                    </div>
                    <span className="text-xs font-semibold text-jd-black">
                      {value.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mt-8 rounded-2xl bg-white p-6 shadow-sm sm:p-8 md:mt-0 lg:p-10"
          >
            {/* Icon */}
            <div className="flex size-14 items-center justify-center rounded-full bg-jd-red/10">
              <Eye className="size-7 text-jd-red" />
            </div>

            <h3 className="mt-5 text-2xl font-bold text-jd-black">
              Our Vision
            </h3>
            <div className="mt-2 h-0.5 w-10 rounded-full bg-jd-red" />

            <p className="mt-5 text-base leading-relaxed text-jd-grey-dark">
              To be recognized as the most trusted concrete pumping company in
              Southern California — not just for our technical expertise, but for
              the way we treat our customers, our employees, and our communities.
              We envision a future where every homeowner in Orange County and Los
              Angeles knows they can count on JD Concrete Pumping.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
