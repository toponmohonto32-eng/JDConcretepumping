"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavStore } from "@/lib/store";

const orangeCountyCities = [
  "Anaheim",
  "Anaheim Hills",
  "Brea",
  "Buena Park",
  "Costa Mesa",
  "Cypress",
  "Fountain Valley",
  "Fullerton",
  "Garden Grove",
  "Huntington Beach",
  "Irvine",
  "La Habra",
  "La Palma",
  "Los Alamitos",
  "Newport Beach",
  "Orange",
  "Placentia",
  "Rossmoor",
  "Santa Ana",
  "Seal Beach",
  "Stanton",
  "Tustin",
  "Villa Park",
  "Westminster",
  "Yorba Linda",
];

const losAngelesCities = [
  "Alhambra",
  "Arcadia",
  "Baldwin Park",
  "Bellflower",
  "Burbank",
  "Carson",
  "Cerritos",
  "Claremont",
  "Commerce",
  "Covina",
  "Diamond Bar",
  "Downey",
  "El Monte",
  "Glendale",
  "Glendora",
  "Hacienda Heights",
  "Industry",
  "La Mirada",
  "La Puente",
  "Lakewood",
  "Long Beach",
  "Los Angeles",
  "Montebello",
  "Monterey Park",
  "Norwalk",
  "Pico Rivera",
  "Pomona",
  "Rowland Heights",
  "San Gabriel",
  "San Marino",
  "Santa Fe Springs",
  "Sierra Madre",
  "South Pasadena",
  "Whittier",
];

const coverageDetails = [
  {
    icon: Clock,
    title: "Fast Response Times",
    description:
      "Within 1 hour for emergency calls, same-day service for scheduled appointments.",
  },
  {
    icon: MapPin,
    title: "No Travel Fees",
    description:
      "Free travel within our standard service area covering Orange County and LA County.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description:
      "Weekend and evening availability to accommodate your project timeline.",
  },
  {
    icon: MapPin,
    title: "Free Site Visits",
    description:
      "We come to your property to assess the job and provide a detailed estimate — at no charge.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function AreasPage() {
  const navigate = useNavStore((s) => s.navigate);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-jd-black sm:min-h-[480px]">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Southern California landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="concrete-pattern absolute inset-0" />
        <div className="hero-gradient absolute inset-0" />
        <div className="absolute -right-20 top-1/4 h-[400px] w-[400px] rounded-full bg-jd-red/10 blur-[120px]" />
        <div className="absolute -left-32 bottom-1/3 h-[350px] w-[350px] rounded-full bg-jd-red/8 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 sm:py-28 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Our <span className="text-red-gradient">Service Areas</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70 sm:text-xl"
          >
            Proudly Serving Homeowners Across Southern California
          </motion.p>
        </div>
      </section>

      {/* ===== INTRO ===== */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-lg leading-relaxed text-jd-grey sm:text-xl"
          >
            JD Concrete Pumping provides professional concrete pumping services
            throughout{" "}
            <strong className="font-semibold text-jd-black">
              Orange County
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-jd-black">
              Los Angeles County
            </strong>
            . Whether you&apos;re building a new home, adding an ADU, pouring a
            driveway, or need emergency concrete placement, our fleet of boom
            pumps and line pumps is ready to reach your job site quickly and
            efficiently.
          </motion.p>
        </div>
      </section>

      {/* ===== ORANGE COUNTY ===== */}
      <section className="bg-jd-grey-lighter py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center sm:mb-12"
          >
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-jd-red/10">
              <MapPin className="size-7 text-jd-red" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              Orange County
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
              Our home base — serving every community in Orange County.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-4"
          >
            {orangeCountyCities.map((city) => (
              <motion.div
                key={city}
                variants={itemVariants}
                className="flex items-center gap-2 rounded-lg border border-jd-grey-light bg-white px-4 py-3 text-sm font-medium text-jd-black transition-colors hover:border-jd-red hover:text-jd-red sm:text-base"
              >
                <MapPin className="size-3.5 shrink-0 text-jd-red" />
                {city}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== LOS ANGELES COUNTY ===== */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center sm:mb-12"
          >
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-jd-red/10">
              <MapPin className="size-7 text-jd-red" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              Los Angeles County
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
            <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
              Extending our reach across the greater LA area.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-4"
          >
            {losAngelesCities.map((city) => (
              <motion.div
                key={city}
                variants={itemVariants}
                className="flex items-center gap-2 rounded-lg border border-jd-grey-light bg-white px-4 py-3 text-sm font-medium text-jd-black transition-colors hover:border-jd-red hover:text-jd-red sm:text-base"
              >
                <MapPin className="size-3.5 shrink-0 text-jd-red" />
                {city}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== COVERAGE DETAILS ===== */}
      <section className="bg-jd-grey-lighter py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              Our Coverage Commitment
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {coverageDetails.map((detail) => (
              <motion.div
                key={detail.title}
                variants={itemVariants}
                className="rounded-xl border border-jd-grey-light bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-jd-red/10">
                  <detail.icon className="size-6 text-jd-red" />
                </div>
                <h3 className="text-lg font-bold text-jd-black">
                  {detail.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-jd-grey">
                  {detail.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== CTA — Don't See Your City? ===== */}
      <section className="relative overflow-hidden bg-jd-black py-20 sm:py-24">
        <img
          src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1920&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-10"
        />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Don&apos;t See Your City?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
              We regularly expand our service area. Give us a call and
              we&apos;ll let you know if we can reach your project. Many
              locations outside our listed areas can still be serviced.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="h-14 w-full rounded-lg bg-jd-red px-8 text-base font-semibold text-white shadow-lg shadow-jd-red/25 hover:bg-jd-red-dark sm:w-auto sm:text-lg"
              >
                <a href="tel:+16269267987">
                  <Phone className="mr-2 size-5" />
                  Call (626) 926-7987
                </a>
              </Button>
              <Button
                size="lg"
                onClick={() => navigate("contact")}
                variant="outline"
                className="h-14 w-full rounded-lg border-white/30 bg-transparent px-8 text-base font-semibold text-white hover:border-white/50 hover:bg-white/10 sm:w-auto sm:text-lg"
              >
                Request an Estimate
                <ArrowRight className="ml-2 size-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
