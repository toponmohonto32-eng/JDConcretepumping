"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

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

const laCountyCities = [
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

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

function CityGrid({ cities }: { cities: string[] }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3 md:grid-cols-4"
    >
      {cities.map((city) => (
        <motion.div
          key={city}
          variants={itemVariants}
          className="flex items-center gap-1.5 text-sm text-jd-grey transition-colors duration-200 cursor-default hover:text-jd-red"
        >
          <MapPin className="size-3 shrink-0 text-jd-red/40" />
          {city}
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function ServiceAreas() {
  return (
    <section id="service-areas" className="bg-white py-20 sm:py-28">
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
            Our Service Areas
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
            Proudly serving homeowners across Southern California.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Orange County */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-jd-red/10">
                <MapPin className="size-5 text-jd-red" />
              </div>
              <h3 className="text-2xl font-bold text-jd-black">
                Orange County
              </h3>
            </div>
            <CityGrid cities={orangeCountyCities} />
          </motion.div>

          {/* Red divider - hidden on mobile */}
          <div className="hidden lg:block">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-jd-red/20" />
          </div>

          {/* Los Angeles County */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-jd-red/10">
                <MapPin className="size-5 text-jd-red" />
              </div>
              <h3 className="text-2xl font-bold text-jd-black">
                Los Angeles County
              </h3>
            </div>
            <CityGrid cities={laCountyCities} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
