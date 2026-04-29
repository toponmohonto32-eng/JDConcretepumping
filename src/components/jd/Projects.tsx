"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  HardHat,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

type ProjectType = "Residential" | "Commercial" | "Pool Deck" | "Driveway";

interface Project {
  title: string;
  location: string;
  type: ProjectType;
  description: string;
}

const projects: Project[] = [
  {
    title: "Custom Driveway Installation",
    location: "Anaheim Hills, CA",
    type: "Residential",
    description:
      "Stamped concrete driveway with decorative border for a 5,000 sq ft property.",
  },
  {
    title: "Pool Deck & Patio",
    location: "Irvine, CA",
    type: "Pool Deck",
    description:
      "1,200 sq ft pool deck and surrounding patio with exposed aggregate finish.",
  },
  {
    title: "New Home Foundation",
    location: "Yorba Linda, CA",
    type: "Residential",
    description:
      "Full foundation pour for custom 4,200 sq ft home including garage slab.",
  },
  {
    title: "Commercial Retail Center",
    location: "Huntington Beach, CA",
    type: "Commercial",
    description:
      "Large-scale foundation and slab work for 15,000 sq ft retail complex.",
  },
  {
    title: "Backyard Oasis Patio",
    location: "Newport Beach, CA",
    type: "Pool Deck",
    description:
      "Premium pool deck with colored concrete and custom scoring patterns.",
  },
  {
    title: "ADU Foundation",
    location: "Fullerton, CA",
    type: "Residential",
    description:
      "Accessory Dwelling Unit foundation pour, 600 sq ft slab on grade.",
  },
  {
    title: "Stamped Concrete Driveway",
    location: "Long Beach, CA",
    type: "Driveway",
    description:
      "1,800 sq ft driveway with European fan pattern and dark release agent.",
  },
  {
    title: "Townhome Complex",
    location: "Santa Ana, CA",
    type: "Commercial",
    description:
      "Multi-unit foundation pours for 24-unit townhome development.",
  },
];

const filters: Array<"All" | ProjectType> = [
  "All",
  "Residential",
  "Commercial",
  "Pool Deck",
  "Driveway",
];

const typeColors: Record<ProjectType, string> = {
  Residential: "bg-jd-red/10 text-jd-red",
  Commercial: "bg-jd-black/10 text-jd-black",
  "Pool Deck": "bg-jd-grey-light text-jd-grey",
  Driveway: "bg-jd-charcoal/10 text-jd-charcoal",
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectType>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  return (
    <section id="projects" className="bg-white py-20 sm:py-28">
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
            Recent Projects
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-jd-grey sm:text-lg">
            Real projects from real homeowners across Orange County and Los
            Angeles County.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeFilter === filter
                  ? "bg-jd-red text-white shadow-md shadow-jd-red/20"
                  : "bg-jd-grey-light text-jd-grey hover:bg-jd-grey-light/80 shadow-sm"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer overflow-hidden rounded-xl border border-jd-grey-light bg-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                {/* Image placeholder */}
                <div className="relative flex aspect-[16/10] items-center justify-center bg-jd-grey-light">
                  <div className="flex flex-col items-center gap-2 text-jd-grey/40">
                    <HardHat className="size-12" />
                    <span className="text-xs font-medium">Project Photo</span>
                  </div>
                  <div className="absolute left-3 top-3">
                    <Badge
                      className={`${typeColors[project.type]} border-0 text-xs font-medium`}
                    >
                      {project.type}
                    </Badge>
                  </div>
                </div>

                {/* Card content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-jd-black transition-colors group-hover:text-jd-red">
                    {project.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-jd-grey">
                    <MapPin className="size-3.5 shrink-0" />
                    {project.location}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-jd-grey-dark">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
