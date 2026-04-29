"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Home,
  Factory,
  MapPin,
  HardHat,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

type ProjectType = "Commercial" | "Residential" | "Industrial";

interface Project {
  title: string;
  location: string;
  type: ProjectType;
  icon: typeof Building2;
}

const projects: Project[] = [
  {
    title: "Canary Wharf Tower Foundation",
    location: "London Docklands",
    type: "Commercial",
    icon: Building2,
  },
  {
    title: "Residential Estate Development",
    location: "Bromley, Kent",
    type: "Residential",
    icon: Home,
  },
  {
    title: "Industrial Warehouse Complex",
    location: "Essex",
    type: "Industrial",
    icon: Factory,
  },
  {
    title: "School Extension Project",
    location: "Surrey",
    type: "Commercial",
    icon: Building2,
  },
  {
    title: "Luxury Home Foundation",
    location: "Sevenoaks, Kent",
    type: "Residential",
    icon: Home,
  },
  {
    title: "Retail Park Development",
    location: "Croydon",
    type: "Commercial",
    icon: Building2,
  },
];

const filters: Array<"All" | ProjectType> = [
  "All",
  "Commercial",
  "Residential",
  "Industrial",
];

const typeColors: Record<ProjectType, string> = {
  Commercial: "bg-jd-red/10 text-jd-red",
  Residential: "bg-jd-grey-light text-jd-grey-dark",
  Industrial: "bg-jd-black/10 text-jd-black",
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectType>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  return (
    <section id="projects" className="bg-jd-grey-lighter py-20 sm:py-28">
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
            Take a look at some of the projects we&apos;ve completed across
            London and the South East.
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
                  : "bg-white text-jd-grey hover:bg-white/80 shadow-sm"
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
                className="group cursor-pointer overflow-hidden rounded-xl border border-jd-grey-light bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
              >
                {/* Image placeholder */}
                <div className="relative flex aspect-[16/10] items-center justify-center bg-jd-grey-light">
                  <div className="flex flex-col items-center gap-2 text-jd-grey/40">
                    <HardHat className="size-12" />
                    <span className="text-xs font-medium">Project Photo</span>
                  </div>
                  <div className="absolute left-3 top-3">
                    <Badge
                      className={`${typeColors[project.type]} text-xs font-medium`}
                    >
                      {project.type}
                    </Badge>
                  </div>
                </div>

                {/* Card content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-jd-black group-hover:text-jd-red transition-colors">
                    {project.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-jd-grey">
                    <MapPin className="size-3.5" />
                    {project.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
