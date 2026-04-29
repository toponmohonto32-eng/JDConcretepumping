"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatItemProps {
  value: string;
  suffix: string;
  prefix?: string;
  label: string;
  numericValue: number;
  delay: number;
}

function StatItem({ value, suffix, prefix, label, numericValue, delay }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = numericValue;
    const duration = 2000;
    const stepTime = Math.max(Math.floor(duration / end), 20);
    const timer = setInterval(() => {
      start += Math.max(1, Math.floor(end / 40));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, numericValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center gap-2 py-6 sm:py-0"
    >
      <span className="text-4xl font-extrabold text-jd-red sm:text-5xl">
        {isInView ? `${prefix ?? ""}${count}${suffix}` : `${prefix ?? ""}${value}`}
      </span>
      <span className="text-sm font-medium text-white/70 sm:text-base">
        {label}
      </span>
    </motion.div>
  );
}

const stats = [
  { value: "1,000+", suffix: "+", prefix: "", label: "Projects Completed", numericValue: 1000, delay: 0 },
  { value: "22+", suffix: "+", prefix: "", label: "Years Serving SoCal", numericValue: 22, delay: 0.1 },
  { value: "4.9\u2605", suffix: "\u2605", prefix: "4.", label: "Google Rating", numericValue: 9, delay: 0.2 },
  { value: "375+", suffix: "+", prefix: "", label: "Five-Star Reviews", numericValue: 375, delay: 0.3 },
];

export default function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden bg-jd-black py-16 sm:py-20">
      {/* Pattern overlay at 30% opacity */}
      <div className="concrete-pattern absolute inset-0 opacity-30" />

      {/* Red accent line at top */}
      <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
