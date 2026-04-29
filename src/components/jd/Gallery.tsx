"use client";

import { motion } from "framer-motion";
import {
  HardHat,
  Building,
  Home,
  Layers,
  Waves,
  Building2,
  BrickWall,
  MapPin,
  Car,
} from "lucide-react";

interface GalleryItem {
  title: string;
  location: string;
  aspect: string;
  icon: typeof HardHat;
}

const galleryItems: GalleryItem[] = [
  {
    title: "Driveway - Anaheim Hills",
    location: "Anaheim Hills, CA",
    aspect: "aspect-[4/3]",
    icon: Home,
  },
  {
    title: "Pool Deck - Newport Beach",
    location: "Newport Beach, CA",
    aspect: "aspect-[3/4]",
    icon: Waves,
  },
  {
    title: "Foundation Pour - Yorba Linda",
    location: "Yorba Linda, CA",
    aspect: "aspect-square",
    icon: Building,
  },
  {
    title: "Patio - Irvine",
    location: "Irvine, CA",
    aspect: "aspect-[4/5]",
    icon: Layers,
  },
  {
    title: "Commercial Slab - HB",
    location: "Huntington Beach, CA",
    aspect: "aspect-[4/3]",
    icon: Building2,
  },
  {
    title: "ADU Foundation - Fullerton",
    location: "Fullerton, CA",
    aspect: "aspect-[3/4]",
    icon: Home,
  },
  {
    title: "Retaining Wall - Brea",
    location: "Brea, CA",
    aspect: "aspect-square",
    icon: BrickWall,
  },
  {
    title: "Sidewalk - Long Beach",
    location: "Long Beach, CA",
    aspect: "aspect-[4/3]",
    icon: MapPin,
  },
  {
    title: "Pool Deck - Laguna Beach",
    location: "Laguna Beach, CA",
    aspect: "aspect-[3/4]",
    icon: Waves,
  },
  {
    title: "Foundation - Santa Ana",
    location: "Santa Ana, CA",
    aspect: "aspect-square",
    icon: HardHat,
  },
  {
    title: "Driveway - Garden Grove",
    location: "Garden Grove, CA",
    aspect: "aspect-[4/5]",
    icon: Car,
  },
  {
    title: "Commercial - Anaheim",
    location: "Anaheim, CA",
    aspect: "aspect-[4/3]",
    icon: Building2,
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-jd-grey-lighter py-20 sm:py-28">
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
            Project Gallery
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
            A look at our craftsmanship. Every project is completed with precision
            and care.
          </p>
        </motion.div>

        {/* Masonry grid using CSS columns */}
        <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.05 * (index % 4) }}
              className="mb-4 break-inside-avoid"
            >
              <div className="group relative cursor-pointer overflow-hidden rounded-xl">
                {/* Image placeholder with varying aspect ratios */}
                <div
                  className={`${item.aspect} flex items-center justify-center bg-jd-grey-light transition-transform duration-500 group-hover:scale-105`}
                >
                  <item.icon className="size-10 text-jd-grey/30" />
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-jd-black/80 via-jd-black/40 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    {item.title}
                  </h3>
                  <div className="mt-1 flex items-center gap-1 text-xs text-white/70">
                    <MapPin className="size-3" />
                    {item.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
