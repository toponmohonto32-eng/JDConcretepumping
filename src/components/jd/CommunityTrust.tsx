"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Star, Trophy, GraduationCap, Home, Handshake, Heart } from "lucide-react";

const testimonials = [
  {
    quote:
      "JD poured our new driveway in Anaheim Hills and the result is stunning. The crew was professional, clean, and finished ahead of schedule. Best concrete company in OC!",
    name: "Michael R.",
    location: "Anaheim Hills",
    stars: 5,
  },
  {
    quote:
      "We needed a pool deck poured in our tight backyard in Irvine. JD brought a line pump and got it done perfectly. Couldn't believe how clean they left the property.",
    name: "Jennifer L.",
    location: "Irvine",
    stars: 5,
  },
  {
    quote:
      "As a real estate agent, I recommend JD to all my clients. They're reliable, fairly priced, and their work quality is second to none.",
    name: "David K.",
    location: "Newport Beach",
    stars: 5,
  },
];

const communityActivities = [
  {
    icon: Trophy,
    title: "Youth Sports Sponsorships",
    description:
      "Sponsoring local Little League, AYSO soccer, and high school athletic programs since 2005.",
  },
  {
    icon: GraduationCap,
    title: "School Fundraisers",
    description:
      "Annual donations to Fullerton, Anaheim, and Irvine school districts.",
  },
  {
    icon: Home,
    title: "Habitat for Humanity",
    description:
      "Volunteering concrete pumping services for Habitat builds in Orange County.",
  },
  {
    icon: Handshake,
    title: "Local Business Alliance",
    description:
      "Active member of Fullerton and Anaheim Chambers of Commerce.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="size-4 fill-yellow-400 text-yellow-400"
        />
      ))}
    </div>
  );
}

function TestimonialCard() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [nextTestimonial]);

  const t = testimonials[activeIndex];

  return (
    <div className="relative min-h-[280px]">
      {/* Quote icon */}
      <div className="mb-4 text-5xl font-serif leading-none text-jd-red/20">
        &ldquo;
      </div>

      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-sm leading-relaxed text-jd-grey-dark">
          {t.quote}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-jd-black">{t.name}</p>
            <p className="text-xs text-jd-grey">{t.location}</p>
          </div>
          <StarRating count={t.stars} />
        </div>
      </motion.div>

      {/* Dots */}
      <div className="mt-5 flex gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === activeIndex
                ? "w-6 bg-jd-red"
                : "w-2 bg-jd-grey-light"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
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

export default function CommunityTrust() {
  return (
    <section id="community" className="bg-jd-grey-lighter py-20 sm:py-28">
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
            Trusted by Our Community
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
            Don&apos;t just take our word for it — hear from homeowners who
            trust JD Concrete Pumping.
          </p>
        </motion.div>

        {/* 3-column layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-14 grid gap-8 md:grid-cols-3"
        >
          {/* Column 1: Google Reviews */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-jd-grey-light bg-white p-6 shadow-sm"
          >
            {/* Google Logo */}
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-[#4285F4]">
                <span className="text-lg font-bold text-white">G</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-jd-black">
                  Google Reviews
                </p>
                <p className="text-xs text-jd-grey">Verified Reviews</p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-4xl font-extrabold text-jd-black">4.9</p>
              <p className="mt-1 text-sm text-jd-grey">out of 5</p>
              <div className="mt-3 flex justify-center">
                <StarRating count={5} />
              </div>
              <p className="mt-3 text-sm text-jd-grey">
                Based on <span className="font-semibold text-jd-black">375+</span> reviews
              </p>
            </div>

            {/* Mini testimonial preview */}
            <div className="mt-6 space-y-3 border-t border-jd-grey-light pt-5">
              <div className="flex gap-2">
                <StarRating count={5} />
              </div>
              <p className="text-xs leading-relaxed text-jd-grey">
                &ldquo;Professional crew, clean work, finished ahead of
                schedule. Highly recommend!&rdquo;
              </p>
              <p className="text-xs font-medium text-jd-black">
                — Sarah M., Fullerton
              </p>
            </div>
          </motion.div>

          {/* Column 2: Testimonials Carousel */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-jd-grey-light bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-jd-red/10">
                <Star className="size-5 text-jd-red" />
              </div>
              <div>
                <p className="text-sm font-semibold text-jd-black">
                  Customer Testimonials
                </p>
                <p className="text-xs text-jd-grey">Real Reviews</p>
              </div>
            </div>

            <div className="mt-6">
              <TestimonialCard />
            </div>
          </motion.div>

          {/* Column 3: Community Involvement */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-jd-grey-light bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-jd-red/10">
                <Heart className="size-5 text-jd-red" />
              </div>
              <div>
                <p className="text-sm font-semibold text-jd-black">
                  Giving Back
                </p>
                <p className="text-xs text-jd-grey">Community First</p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {communityActivities.map((activity) => (
                <div key={activity.title} className="flex gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-jd-grey-lighter">
                    <activity.icon className="size-4 text-jd-red" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-jd-black">
                      {activity.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-jd-grey">
                      {activity.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
