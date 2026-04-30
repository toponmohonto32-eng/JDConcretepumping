"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, HardHat, Phone, ArrowRight, Square, Layers, Truck, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavStore } from "@/lib/store";

interface Project {
  title: string;
  slug: string;
  location: string;
  type: "Residential" | "Commercial" | "Pool Deck" | "Driveway";
  description: string;
  size: string;
  duration: string;
  equipment: string;
  challenges: string;
  result: string;
}

const projects: Project[] = [
  {
    title: "Custom Driveway Installation",
    slug: "custom-driveway-installation",
    location: "Anaheim Hills",
    type: "Residential",
    description: "Stamped concrete driveway with decorative border featuring a European fan pattern that transforms the home's curb appeal.",
    size: "1,800 sq ft",
    duration: "1 day",
    equipment: "32m Boom Pump",
    challenges: "Narrow access with mature landscaping",
    result: "Stunning European fan pattern driveway",
  },
  {
    title: "Pool Deck & Patio",
    slug: "pool-deck-patio",
    location: "Irvine",
    type: "Pool Deck",
    description: "1,200 sq ft pool deck with exposed aggregate finish, creating a slip-resistant and elegant outdoor living space.",
    size: "1,200 sq ft",
    duration: "1 day",
    equipment: "Line Pump 200+ ft",
    challenges: "Tight backyard access, pool safety",
    result: "Beautiful exposed aggregate finish",
  },
  {
    title: "New Home Foundation",
    slug: "new-home-foundation",
    location: "Yorba Linda",
    type: "Residential",
    description: "Full foundation pour for a 4,200 sq ft custom home on a challenging sloped lot with precise rebar coordination.",
    size: "4,200 sq ft home",
    duration: "1 day",
    equipment: "42m Boom Pump",
    challenges: "Sloped lot, rebar coordination",
    result: "Perfect monolithic pour",
  },
  {
    title: "Commercial Retail Center",
    slug: "commercial-retail-center",
    location: "Huntington Beach",
    type: "Commercial",
    description: "Large-scale foundation pour for a 15,000 sq ft retail center with tight deadlines and limited staging area.",
    size: "15,000 sq ft",
    duration: "3 days",
    equipment: "47m Boom Pump",
    challenges: "Limited staging area, tight deadline",
    result: "Completed ahead of schedule",
  },
  {
    title: "Backyard Oasis Patio",
    slug: "backyard-oasis-patio",
    location: "Newport Beach",
    type: "Pool Deck",
    description: "Premium pool deck with colored concrete, custom scoring, and a salt finish for a luxurious backyard retreat.",
    size: "800 sq ft",
    duration: "1 day",
    equipment: "Line Pump",
    challenges: "Gate access only, premium finish required",
    result: "Custom scoring with salt finish",
  },
  {
    title: "ADU Foundation",
    slug: "adu-foundation",
    location: "Fullerton",
    type: "Residential",
    description: "600 sq ft ADU slab on grade poured through side yard access, navigating existing structures with precision.",
    size: "600 sq ft",
    duration: "1/2 day",
    equipment: "Line Pump",
    challenges: "Side yard access, existing structures",
    result: "Clean slab ready for framing",
  },
  {
    title: "Stamped Concrete Driveway",
    slug: "stamped-concrete-driveway",
    location: "Long Beach",
    type: "Driveway",
    description: "1,800 sq ft stamped concrete driveway with European fan pattern and dark release for a dramatic, high-end look.",
    size: "1,800 sq ft",
    duration: "1 day",
    equipment: "36m Boom Pump",
    challenges: "City permit coordination",
    result: "European fan with dark release",
  },
  {
    title: "Townhome Complex",
    slug: "townhome-complex",
    location: "Santa Ana",
    type: "Commercial",
    description: "24-unit townhome development foundations requiring multiple pour stages and precise scheduling coordination.",
    size: "12,000 sq ft",
    duration: "5 days",
    equipment: "47m Boom Pump",
    challenges: "Multiple pour stages, coordination",
    result: "All units on schedule",
  },
];

const filterTabs: ("All" | "Residential" | "Commercial" | "Pool Deck" | "Driveway")[] = [
  "All",
  "Residential",
  "Commercial",
  "Pool Deck",
  "Driveway",
];

const projectImages: Record<string, string> = {
  "custom-driveway-installation": "https://images.unsplash.com/photo-1633319987184-55abe254437e?w=600&q=80",
  "pool-deck-patio": "https://images.unsplash.com/photo-1757803772778-59ba09d0adcc?w=600&q=80",
  "new-home-foundation": "https://images.unsplash.com/photo-1685464196387-854858ce0f4f?w=600&q=80",
  "commercial-retail-center": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80",
  "backyard-oasis-patio": "https://images.unsplash.com/photo-1685366309327-d9600b3d6a7c?w=600&q=80",
  "adu-foundation": "https://images.unsplash.com/photo-1673978483362-7394ef237825?w=600&q=80",
  "stamped-concrete-driveway": "https://images.unsplash.com/photo-1618579830810-e89b6d35ff56?w=600&q=80",
  "townhome-complex": "https://images.unsplash.com/photo-1776202128321-2576846d556c?w=600&q=80",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function ProjectsPage() {
  const navigate = useNavStore((s) => s.navigate);
  const [activeFilter, setActiveFilter] = useState<"All" | "Residential" | "Commercial" | "Pool Deck" | "Driveway">("All");

  const filteredProjects = activeFilter === "All" ? projects : projects.filter((p) => p.type === activeFilter);

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-jd-black sm:min-h-[480px]">
        <img
          src="https://images.unsplash.com/photo-1641698680673-edab78703c0b?w=1920&q=80"
          alt="Construction project"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="concrete-pattern absolute inset-0" />
        <div className="hero-gradient absolute inset-0" />
        <div className="absolute -right-20 top-1/4 h-[500px] w-[500px] rounded-full bg-jd-red/10 blur-[120px]" />
        <div className="absolute -left-32 bottom-1/3 h-[400px] w-[400px] rounded-full bg-jd-red/8 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Badge className="mb-4 border-jd-red/30 bg-jd-red/10 px-4 py-1.5 text-sm font-medium text-jd-red">
              <HardHat className="mr-1.5 size-4" />
              Portfolio
            </Badge>
            <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Our <span className="text-red-gradient">Projects</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70 sm:text-xl">
              Real projects from real homeowners across Orange County and Los Angeles County
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-0 z-30 border-b border-jd-grey-light bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-4 sm:gap-3">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                  activeFilter === tab
                    ? "bg-jd-red text-white shadow-md shadow-jd-red/20"
                    : "bg-jd-grey-lighter text-jd-grey hover:bg-jd-grey-light hover:text-jd-black"
                }`}
              >
                {tab}
                {tab !== "All" && (
                  <span className="ml-1.5 text-xs opacity-70">
                    ({projects.filter((p) => p.type === tab).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="bg-jd-grey-lighter py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  variants={itemVariants}
                  layout
                  onClick={() => navigate("project-detail", project.slug)}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-jd-grey-light bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-jd-red/5"
                >
                  {/* Image Placeholder */}
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-jd-grey-light to-jd-grey-lighter">
                    <img
                      src={projectImages[project.slug] || ""}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute left-3 top-3 z-10">
                      <Badge className="bg-jd-red/90 px-3 py-1 text-xs font-semibold text-white hover:bg-jd-red/90">
                        {project.type}
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs text-white/90 backdrop-blur-sm">
                      <Ruler className="size-3" />
                      {project.size}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-jd-black transition-colors group-hover:text-jd-red">
                      {project.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-1.5 text-sm text-jd-grey">
                      <MapPin className="size-3.5 shrink-0" />
                      {project.location}, CA
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-jd-grey">
                      {project.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-jd-grey-light pt-4">
                      <div className="flex items-center gap-3 text-xs text-jd-grey">
                        <span className="flex items-center gap-1">
                          <Layers className="size-3" />
                          {project.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Truck className="size-3" />
                          {project.equipment.split(" ").slice(0, 2).join(" ")}
                        </span>
                      </div>
                      <span className="flex items-center text-sm font-semibold text-jd-red opacity-0 transition-opacity group-hover:opacity-100">
                        View <ArrowRight className="ml-1 size-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Square className="mb-4 size-12 text-jd-grey-light" />
              <p className="text-lg font-semibold text-jd-grey">No projects found in this category.</p>
              <p className="mt-1 text-sm text-jd-grey">
                Try selecting a different filter or{" "}
                <button
                  onClick={() => setActiveFilter("All")}
                  className="text-jd-red underline hover:text-jd-red-dark"
                >
                  view all projects
                </button>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Project Stats */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-jd-black sm:text-4xl">
              Why Homeowners Choose Us
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              { value: "1,000+", label: "Projects Completed", icon: HardHat },
              { value: "4.9/5", label: "Average Rating", icon: MapPin },
              { value: "22+", label: "Years Experience", icon: Truck },
              { value: "100%", label: "Satisfaction Rate", icon: Square },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="rounded-xl border border-jd-grey-light bg-jd-grey-lighter p-6 text-center"
              >
                <stat.icon className="mx-auto mb-3 size-8 text-jd-red" />
                <div className="text-3xl font-extrabold text-jd-black">{stat.value}</div>
                <div className="mt-1 text-sm font-medium text-jd-grey">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-jd-black py-20 sm:py-28">
        <img
          src="https://images.unsplash.com/photo-1728333689594-9aaaf19dde10?w=1920&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="concrete-pattern absolute inset-0 opacity-30" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Start Your Project?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
              Every project you see started with a simple conversation. Let&apos;s discuss your concrete pumping needs and turn your vision into reality.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                onClick={() => navigate("contact")}
                className="h-14 w-full rounded-lg bg-jd-red px-8 text-base font-semibold text-white shadow-lg shadow-jd-red/25 hover:bg-jd-red-dark sm:w-auto sm:text-lg"
              >
                Get a Free Estimate
                <ArrowRight className="ml-2 size-5" />
              </Button>
              <Button
                size="lg"
                asChild
                variant="outline"
                className="h-14 w-full rounded-lg border-white/30 bg-transparent px-8 text-base font-semibold text-white hover:border-white/50 hover:bg-white/10 sm:w-auto sm:text-lg"
              >
                <a href="tel:+16269267987">
                  <Phone className="mr-2 size-5" />
                  (626) 926-7987
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
