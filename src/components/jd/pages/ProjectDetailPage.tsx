"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Phone,
  MapPin,
  Clock,
  Wrench,
  HardHat,
  CheckCircle2,
  AlertTriangle,
  Award,
} from "lucide-react";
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
  solution: string;
  result: string;
}

const projects: Project[] = [
  {
    title: "Custom Driveway Installation",
    slug: "custom-driveway-installation",
    location: "Anaheim Hills, CA",
    type: "Residential",
    description: "Complete driveway replacement featuring a stamped concrete finish with European fan pattern and decorative border. The homeowner wanted to upgrade from a cracked, aging asphalt driveway to a stunning concrete surface that would enhance curb appeal.",
    size: "1,800 sq ft",
    duration: "1 day",
    equipment: "32m Boom Pump",
    challenges: "Narrow driveway access with mature landscaping on both sides. The property had a steep approach grade that required careful pour planning. The homeowner wanted the work completed in a single day to minimize disruption.",
    solution: "Used our 32m boom pump to place concrete directly from the street, avoiding any damage to the mature trees and hedges. Coordinated with the ready-mix supplier for a staged delivery of 25 cubic yards, ensuring consistent concrete temperature throughout the pour.",
    result: "A stunning European fan pattern driveway with custom charcoal release agent and matching decorative border. The homeowner was thrilled with the result and left a 5-star Google review praising our professionalism and clean work.",
  },
  {
    title: "Pool Deck & Patio",
    slug: "pool-deck-patio",
    location: "Irvine, CA",
    type: "Pool Deck",
    description: "1,200 sq ft pool deck and surrounding patio with exposed aggregate finish for a newly constructed backyard pool. The project required precise concrete placement around the pool shell and careful coordination with the pool builder.",
    size: "1,200 sq ft",
    duration: "1 day",
    equipment: "Line Pump (200+ ft)",
    challenges: "Tight backyard access through a standard 4-foot gate. Existing pool equipment, landscaping, and a newly installed pool shell all needed protection. The pool deck had a complex shape with curves and multiple levels.",
    solution: "Routed line pump hoses through the gate and around the pool equipment using ground protection mats. Placed concrete in stages to accommodate the multi-level design and ensure proper drainage slopes. Used concrete with fiber mesh reinforcement for enhanced crack resistance.",
    result: "Beautiful exposed aggregate pool deck with a salt finish that stays cool underfoot. The multi-level design flows naturally from the pool to the patio area. The pool builder praised our precision and coordination.",
  },
  {
    title: "New Home Foundation",
    slug: "new-home-foundation",
    location: "Yorba Linda, CA",
    type: "Residential",
    description: "Full foundation pour for a custom 4,200 sq ft single-family home including garage slab, interior footings, and monolithic slab-on-grade with thickened edge beams.",
    size: "4,200 sq ft home + garage",
    duration: "1 day",
    equipment: "42m Boom Pump",
    challenges: "Sloped lot requiring a stepped foundation design. Multiple footing depths and thickened beam locations needed precise concrete volume control. The structural engineer specified 4000 PSI concrete with a specific water-cement ratio.",
    solution: "Deployed our 42m boom pump to reach all areas of the foundation from a single setup position. Placed concrete in a continuous pour starting from the lowest elevation, working uphill to prevent cold joints. Coordinated with the rebar inspector and concrete finisher throughout.",
    result: "A flawless monolithic pour with no cold joints, voids, or honeycombing. The building inspector commended the quality of the foundation. The general contractor has since used JD for three additional foundation projects.",
  },
  {
    title: "Commercial Retail Center",
    slug: "commercial-retail-center",
    location: "Huntington Beach, CA",
    type: "Commercial",
    description: "Large-scale foundation and slab work for a 15,000 sq ft retail shopping center including footings, stem walls, and 6-inch slab-on-grade for multiple tenant spaces.",
    size: "15,000 sq ft",
    duration: "3 days",
    equipment: "47m Boom Pump",
    challenges: "Limited staging area due to an adjacent occupied parking lot. Tight construction schedule required completing all concrete work within a 3-day window. City noise ordinances restricted work hours to 7am-7pm.",
    solution: "Used our largest 47m boom pump to maximize reach from a single setup position, minimizing the need to move equipment. Staged the pour over 3 days: Day 1 footings, Day 2 stem walls, Day 3 slab. Deployed a second pump truck on Day 3 for the large slab area to meet the deadline.",
    result: "All concrete work completed on schedule despite the tight timeline. The slab achieved excellent flatness specifications (FF50/FL30) suitable for retail floor finishes. The developer cited our efficiency as a key factor in keeping the project on track.",
  },
  {
    title: "Backyard Oasis Patio",
    slug: "backyard-oasis-patio",
    location: "Newport Beach, CA",
    type: "Pool Deck",
    description: "Premium 800 sq ft pool deck and patio surround for a luxury backyard renovation featuring colored concrete with custom scoring patterns and integral salt finish.",
    size: "800 sq ft",
    duration: "1 day",
    equipment: "Line Pump",
    challenges: "Gate-only access to a fully landscaped backyard with premium stone pavers, mature specimen trees, and an existing pool. The homeowner requested absolutely no damage to any landscaping, as the entire yard had been recently redesigned.",
    solution: "Used our compact line pump unit with 3-inch hoses for maximum flexibility. Installed extensive ground protection including plywood walkways and landscape barrier fabric. Assigned our most experienced residential operator who specializes in luxury properties.",
    result: "The pool deck was placed perfectly with no damage to any landscaping, hardscaping, or the existing pool. The custom scoring patterns were executed flawlessly. The landscape architect was so impressed they now recommend JD exclusively to their clients.",
  },
  {
    title: "ADU Foundation",
    slug: "adu-foundation",
    location: "Fullerton, CA",
    type: "Residential",
    description: "600 sq ft slab-on-grade foundation for an Accessory Dwelling Unit (ADU) in a residential backyard, including thickened edge beams and utility trench coordination.",
    size: "600 sq ft",
    duration: "Half day",
    equipment: "Line Pump",
    challenges: "Side-yard access only, with a 3-foot-wide passage between the main house and the property line. Existing underground utilities (water, gas, electrical) ran through the pour area and needed to be avoided or coordinated around.",
    solution: "Used ground-penetrating radar to locate and mark all underground utilities before setup. Routed line pump hoses through the narrow side yard with protective matting. Coordinated with the plumber and electrician to ensure utility conduits were properly positioned before the pour.",
    result: "A clean, level slab ready for framing in just 4 hours total (including setup and cleanup). The homeowner was surprised at how fast and clean the process was. They've since referred JD to two neighbors building similar ADU projects.",
  },
  {
    title: "Stamped Concrete Driveway",
    slug: "stamped-concrete-driveway",
    location: "Long Beach, CA",
    type: "Driveway",
    description: "1,800 sq ft stamped concrete driveway replacement with European fan pattern, dark release agent, and custom color hardener in a warm terra cotta tone.",
    size: "1,800 sq ft",
    duration: "1 day",
    equipment: "36m Boom Pump",
    challenges: "The existing driveway had significant settling and cracking, requiring demolition and grading work before the pour. City of Long Beach required a permit and inspection. The homeowner wanted a specific stamped pattern and color that required precise timing during placement.",
    solution: "Coordinated with the demolition contractor to ensure the site was properly graded and prepared before our arrival. Worked with the homeowner's concrete finisher to time the color hardener application and stamping sequence perfectly with our pour rate.",
    result: "A beautiful terra cotta colored driveway with the European fan pattern, sealed with a high-gloss acrylic sealer. The neighbors were so impressed that two additional homes on the same block have since requested similar work using JD Concrete Pumping.",
  },
  {
    title: "Townhome Complex",
    slug: "townhome-complex",
    location: "Santa Ana, CA",
    type: "Commercial",
    description: "Foundation pours for a 24-unit townhome development requiring 12 separate pour stages over 5 days, including slab-on-grade, stem walls, and garage slabs.",
    size: "12,000 sq ft total",
    duration: "5 days",
    equipment: "47m Boom Pump + 36m Boom Pump",
    challenges: "The development required 12 separate pours for individual townhome units, each with specific scheduling requirements based on framing and inspection timelines. Coordinating with the general contractor's master schedule was critical.",
    solution: "Assigned a dedicated project manager to coordinate all 12 pour stages with the GC's schedule. Pre-positioned two boom pump trucks on-site for the duration of the project to enable rapid setup for each pour stage. Maintained detailed daily logs for the GC's records.",
    result: "All 12 pour stages completed on schedule with zero delays. The GC praised our communication and scheduling, noting it was the smoothest multi-stage concrete operation they'd experienced. JD has been contracted for the developer's next two projects.",
  },
];

const typeColors: Record<string, string> = {
  Residential: "bg-jd-red/10 text-jd-red",
  Commercial: "bg-jd-black/10 text-jd-black",
  "Pool Deck": "bg-jd-grey-light text-jd-grey",
  Driveway: "bg-jd-charcoal/10 text-jd-charcoal",
};

const projectImages: Record<string, string> = {
  "custom-driveway-installation": "https://images.unsplash.com/photo-1633319987184-55abe254437e?w=1200&q=80",
  "pool-deck-patio": "https://images.unsplash.com/photo-1757803772778-59ba09d0adcc?w=1200&q=80",
  "new-home-foundation": "https://images.unsplash.com/photo-1685464196387-854858ce0f4f?w=1200&q=80",
  "commercial-retail-center": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80",
  "backyard-oasis-patio": "https://images.unsplash.com/photo-1685366309327-d9600b3d6a7c?w=1200&q=80",
  "adu-foundation": "https://images.unsplash.com/photo-1673978483362-7394ef237825?w=1200&q=80",
  "stamped-concrete-driveway": "https://images.unsplash.com/photo-1618579830810-e89b6d35ff56?w=1200&q=80",
  "townhome-complex": "https://images.unsplash.com/photo-1776202128321-2576846d556c?w=1200&q=80",
};

export default function ProjectDetailPage() {
  const pageParam = useNavStore((s) => s.pageParam);
  const navigate = useNavStore((s) => s.navigate);
  const goHome = useNavStore((s) => s.goHome);

  const project = projects.find((p) => p.slug === pageParam);

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-jd-grey-lighter px-4">
        <HardHat className="size-16 text-jd-grey/40" />
        <h1 className="mt-6 text-2xl font-bold text-jd-black">Project Not Found</h1>
        <p className="mt-2 text-jd-grey">The project you&apos;re looking for doesn&apos;t exist.</p>
        <div className="mt-6 flex gap-3">
          <Button onClick={() => navigate("projects")} className="bg-jd-red hover:bg-jd-red-dark text-white">
            View All Projects
          </Button>
          <Button onClick={goHome} variant="outline">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-jd-black pb-16 pt-32 sm:pt-40">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1772632905125-79bb4a9edb7d?w=1920&q=80"
            alt="Concrete pump project"
            className="h-full w-full object-cover object-center opacity-25"
          />
        </div>
        <div className="concrete-pattern absolute inset-0" />
        <div className="hero-gradient absolute inset-0" />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-2 text-sm text-white/50"
          >
            <button onClick={goHome} className="transition-colors hover:text-white">Home</button>
            <span>/</span>
            <button onClick={() => navigate("projects")} className="transition-colors hover:text-white">Projects</button>
            <span>/</span>
            <span className="text-white/80">{project.title}</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className={`${typeColors[project.type]} border-0`}>{project.type}</Badge>
            <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">{project.title}</h1>
            <div className="mt-3 flex items-center gap-2 text-white/60">
              <MapPin className="size-4" />
              {project.location}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Image */}
      <section className="bg-jd-grey-lighter py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative flex aspect-[21/9] items-center justify-center overflow-hidden rounded-2xl bg-jd-grey-light">
            <img
              src={projectImages[project.slug] || ""}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="absolute bottom-6 left-6 z-10">
              <Badge className={`${typeColors[project.type]} border-0 text-sm`}>{project.type}</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: MapPin, label: "Location", value: project.location },
              { icon: Wrench, label: "Project Size", value: project.size },
              { icon: Clock, label: "Duration", value: project.duration },
              { icon: HardHat, label: "Equipment", value: project.equipment },
            ].map((fact) => (
              <div key={fact.label} className="flex items-start gap-3 rounded-xl border border-jd-grey-light p-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-jd-red/10">
                  <fact.icon className="size-5 text-jd-red" />
                </div>
                <div>
                  <p className="text-xs font-medium text-jd-grey">{fact.label}</p>
                  <p className="mt-0.5 text-sm font-bold text-jd-black">{fact.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="bg-white pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base leading-relaxed text-jd-grey-dark sm:text-lg"
          >
            {project.description}
          </motion.p>
        </div>
      </section>

      {/* Challenge, Solution, Result */}
      <section className="bg-jd-grey-lighter py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              { icon: AlertTriangle, title: "The Challenge", content: project.challenges, color: "text-amber-600 bg-amber-50" },
              { icon: Wrench, title: "Our Solution", content: project.solution, color: "text-jd-red bg-jd-red/10" },
              { icon: Award, title: "The Result", content: project.result, color: "text-green-600 bg-green-50" },
            ].map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="rounded-2xl border border-jd-grey-light bg-white p-6 sm:p-8"
              >
                <div className={`flex size-12 items-center justify-center rounded-xl ${section.color}`}>
                  <section.icon className="size-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-jd-black">{section.title}</h3>
                <div className="mt-3 h-0.5 w-10 rounded-full bg-jd-red" />
                <p className="mt-4 text-sm leading-relaxed text-jd-grey-dark">{section.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-jd-black py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Have a Similar Project?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/60">
              Let us bring the same level of professionalism and precision to your project. Free estimates available.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button onClick={() => navigate("contact")} className="bg-jd-red hover:bg-jd-red-dark text-white">
                Get a Free Estimate <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button asChild variant="outline" className="border-white/30 text-white hover:bg-white/10">
                <a href="tel:+16269267987"><Phone className="mr-2 size-4" /> (626) 926-7987</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
            <h2 className="text-2xl font-bold text-jd-black sm:text-3xl">More Projects</h2>
            <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-jd-red" />
          </motion.div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => navigate("project-detail", p.slug)}
                className="group cursor-pointer overflow-hidden rounded-xl border border-jd-grey-light bg-white shadow-sm transition-all hover:scale-[1.02] hover:shadow-lg"
              >
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-jd-grey-light">
                  <img
                    src={projectImages[p.slug] || ""}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute left-3 top-3 z-10">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium text-white bg-black/50 backdrop-blur-sm`}>{p.type}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-jd-black group-hover:text-jd-red">{p.title}</h3>
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-jd-grey">
                    <MapPin className="size-3.5" /> {p.location}
                  </div>
                  <p className="mt-2 text-sm text-jd-grey-dark line-clamp-2">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button onClick={() => navigate("projects")} variant="outline" className="border-jd-red text-jd-red hover:bg-jd-red hover:text-white">
              View All Projects <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
