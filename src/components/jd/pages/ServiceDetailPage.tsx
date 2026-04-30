"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Phone,
  CheckCircle2,
  Wrench,
  Clock,
  Shield,
  Users,
  ArrowUpFromLine,
  GitBranch,
  Home,
  Car,
  Waves,
  BrickWall,
  Building2,
  Siren,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavStore } from "@/lib/store";

interface ServiceDetail {
  slug: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  description: string[];
  features: string[];
  specs: { label: string; value: string }[];
  perfectFor: string[];
  faq: { question: string; answer: string }[];
}

const services: ServiceDetail[] = [
  {
    slug: "boom-pump-hire",
    icon: ArrowUpFromLine,
    title: "Boom Pump Hire",
    tagline: "Reach New Heights with Professional Boom Pump Services",
    description: [
      "Our boom pump trucks are the backbone of large-scale concrete placement across Orange County and Los Angeles County. With boom arms reaching up to 47 meters (154 feet), we can place concrete precisely where it's needed — even on multi-story buildings, steep hillsides, or behind obstacles.",
      "Every JD boom pump is operated by an ACPA-certified pump operator with a minimum of 5 years of experience. Our fleet includes 8 boom trucks ranging from 28m to 47m reach, giving us the right equipment for any project size. From a 10-cubic-yard patio to a 500-cubic-yard commercial foundation, we handle it all.",
      "Unlike many competitors, we coordinate directly with your concrete supplier to ensure seamless delivery timing. This means no wasted concrete, no waiting, and no additional charges for delays. Our operators arrive early, set up efficiently, and communicate with your crew throughout the pour.",
    ],
    features: [
      "47-meter maximum reach capability",
      "ACPA-certified pump operators",
      "Precision remote-control placement",
      "Minimal property disruption",
      "GPS-tracked for real-time scheduling",
      "Clean operation — property left spotless",
      "8 boom trucks in fleet (28m to 47m)",
      "Direct coordination with ready-mix supplier",
    ],
    specs: [
      { label: "Max Reach", value: "47 meters (154 ft)" },
      { label: "Output Rate", value: "200+ cubic yards/hour" },
      { label: "Setup Time", value: "30-45 minutes" },
      { label: "Trucks Available", value: "8 units" },
      { label: "Boom Range", value: "28m to 47m" },
      { label: "Operator Certification", value: "ACPA Certified" },
    ],
    perfectFor: [
      "Multi-story buildings and apartments",
      "Commercial foundations and slabs",
      "Large residential projects",
      "Shopping centers and retail",
      "Office buildings and warehouses",
      "Parking structures",
      "Pool decks with limited access",
      "Hillside and elevated pours",
    ],
    faq: [
      {
        question: "How do I know what size boom pump I need?",
        answer: "During our free site assessment, we evaluate the distance from the street to the pour location, any obstacles (trees, fences, power lines), and the volume of concrete needed. We then recommend the most cost-effective boom size for your project.",
      },
      {
        question: "What access do you need for a boom pump?",
        answer: "Our boom trucks need a relatively flat, level area for setup — typically a driveway or street parking space. The truck footprint is approximately 30 feet long by 10 feet wide. We'll confirm access requirements during our site visit.",
      },
      {
        question: "How far in advance should I book?",
        answer: "We recommend booking at least 1-2 weeks in advance for scheduled projects. However, we also offer same-day and next-day service for emergencies and last-minute needs, subject to availability.",
      },
    ],
  },
  {
    slug: "line-pump-hire",
    icon: GitBranch,
    title: "Line Pump Hire",
    tagline: "Flexible Solutions for Tight-Access Areas",
    description: [
      "When boom pumps can't reach, our line pumps deliver. With flexible hose configurations extending over 200 meters, we navigate through gate openings, around corners, down stairs, and into backyards that other companies simply can't access.",
      "Line pumping is the preferred method for residential projects like patios, pool decks, ADU foundations, and backyard additions where space is limited. Our compact line pump units can fit through a standard 3-foot gate opening, making them ideal for properties with narrow side yards or enclosed backyards.",
      "Our experienced operators expertly route the line to minimize disruption to your landscaping, hardscaping, and existing structures. We use ground protection mats to prevent damage to lawns and pavers, and our hoses are thoroughly cleaned after each job to prevent concrete spills.",
    ],
    features: [
      "200+ meter hose line reach",
      "Navigates narrow passages and gates",
      "Ideal for backyards and tight spaces",
      "Gentle on landscaping and hardscaping",
      "Multiple hose diameter configurations",
      "Quick deployment — 20-30 min setup",
      "Ground protection mats included",
      "Clean, professional operation",
    ],
    specs: [
      { label: "Max Line Length", value: "200+ meters" },
      { label: "Output Rate", value: "40-150 cubic yards/hour" },
      { label: "Hose Diameters", value: '2", 3", 4"' },
      { label: "Setup Time", value: "20-30 minutes" },
      { label: "Gate Clearance", value: '3 feet minimum' },
      { label: "Ground Protection", value: "Mats included" },
    ],
    perfectFor: [
      "Backyard patios and entertaining areas",
      "Pool decks and surrounds",
      "Residential foundations (ADUs)",
      "Tight alley and side-yard access",
      "Indoor concrete pours",
      "Basement and below-grade work",
      "Retaining wall footings",
      "Small to medium volume pours",
    ],
    faq: [
      {
        question: "Can a line pump reach my backyard if there's no side access?",
        answer: "Yes! This is our specialty. We can run lines through a standard gate opening (3 feet wide) and route them around corners, over obstacles, and down stairs. If you have any access at all to your backyard, we can most likely pump there.",
      },
      {
        question: "Will the line pump damage my lawn or pavers?",
        answer: "No. We use ground protection mats and rubber hoses to protect your landscaping and hardscaping. Our operators are trained to minimize any impact on your property. We've pumped through thousands of residential properties without a single landscaping damage claim.",
      },
      {
        question: "How much concrete can a line pump handle?",
        answer: "Our line pumps are ideal for pours ranging from 3 to 150 cubic yards. For smaller residential projects (patios, pool decks, ADU foundations), a line pump is usually the most efficient and cost-effective option.",
      },
    ],
  },
  {
    slug: "residential-foundations",
    icon: Home,
    title: "Residential Foundations",
    tagline: "A Solid Start for Your Dream Home",
    description: [
      "The foundation is the most critical part of any home. JD Concrete Pumping ensures your foundation pour is executed with absolute precision — every cubic yard placed exactly where it belongs, with the right consistency and timing.",
      "We've poured foundations for over 500 new homes, ADUs, and room additions across Orange County and Los Angeles County. Our operators work seamlessly with your concrete finisher, rebar contractor, and inspector to ensure every detail is right. We understand the unique requirements of monolithic slab-on-grade, stem wall, and raised foundation pours.",
      "Foundation work requires meticulous planning. We coordinate with your structural engineer's specifications, verify rebar placement before pumping, and maintain consistent flow rates throughout the pour. This attention to detail is why general contractors and homeowners across Southern California trust JD for their most important pours.",
    ],
    features: [
      "New construction foundation pours",
      "ADU slab-on-grade specialists",
      "Room addition foundations",
      "Foundation repair and leveling",
      "Full rebar coordination",
      "Vapor barrier compatible",
      "Inspector coordination included",
      "Precision placement every time",
    ],
    specs: [
      { label: "Project Types", value: "New builds, ADUs, additions" },
      { label: "Volume Range", value: "5-200+ cubic yards" },
      { label: "Scheduling", value: "Same-day available" },
      { label: "Placement Accuracy", value: "Pinpoint precision" },
      { label: "Foundation Types", value: "Slab, stem wall, raised" },
      { label: "Crew Coordination", value: "Full service" },
    ],
    perfectFor: [
      "New home construction",
      "Accessory Dwelling Units (ADUs)",
      "Room additions and expansions",
      "Garage slab pours",
      "Foundation repair and leveling",
      "Crawl space fills",
      "Detached structure foundations",
      "Second-story additions",
    ],
    faq: [
      {
        question: "Do you coordinate with my structural engineer and inspector?",
        answer: "Absolutely. We work directly with your engineer's specifications and coordinate with your building inspector. We verify rebar placement, vapor barrier installation, and form dimensions before any concrete is placed.",
      },
      {
        question: "What's involved in an ADU foundation pour?",
        answer: "ADU foundations are typically slab-on-grade pours ranging from 400-1,200 square feet. We use a line pump for most ADU projects due to backyard access constraints. The pour usually takes 2-4 hours, and we coordinate with your ready-mix supplier for timely delivery.",
      },
      {
        question: "Can you pump concrete for foundation repairs?",
        answer: "Yes. We handle foundation leveling, crack repair injections, and partial foundation replacements. Our operators can work in tight crawl spaces and use specialized small-diameter lines for precise placement in repair situations.",
      },
    ],
  },
  {
    slug: "driveways-sidewalks",
    icon: Car,
    title: "Driveways & Sidewalks",
    tagline: "Beautiful, Durable Concrete Surfaces",
    description: [
      "Your driveway is the first thing visitors see — make it count. JD Concrete Pumping delivers concrete with precision for driveways, sidewalks, pathways, and courtyards that look stunning and last for decades.",
      "Whether you want a classic broom-finish driveway, an elegant stamped concrete design, or an exposed aggregate walkway, our pumping service ensures even placement and proper consolidation throughout the slab. This means fewer cracks, better durability, and a finished product you'll be proud of.",
      "We pump for both new installations and replacements. Our team coordinates with your concrete finisher to ensure proper control joint placement, screeding, and finishing techniques. We've completed hundreds of driveway projects across Orange County and LA County — from simple 500-square-foot replacements to elaborate 3,000-square-foot custom installations.",
    ],
    features: [
      "Stamped concrete support",
      "Colored concrete ready",
      "Standard broom finish available",
      "Exposed aggregate specialists",
      "Custom scoring patterns",
      "Expansion joint coordination",
      "Both new and replacement pours",
      "Residential and commercial",
    ],
    specs: [
      { label: "Surface Types", value: "Stamped, colored, broom, exposed" },
      { label: "Typical Volume", value: "5-30 cubic yards" },
      { label: "Driveway Width", value: "10-20 feet standard" },
      { label: "Finishes Available", value: "6+ options" },
      { label: "Common Size", value: '500-3,000 sq ft' },
      { label: "Reinforcement", value: "Rebar/wire mesh coordination" },
    ],
    perfectFor: [
      "New driveway installation",
      "Driveway replacement and upgrade",
      "Sidewalk and walkway creation",
      "Courtyard and entry paving",
      "Pathways through gardens",
      "Stamped and decorative overlays",
      "Curbing and edging",
      "Commercial walkway systems",
    ],
    faq: [
      {
        question: "How long does a typical driveway pour take?",
        answer: "Most residential driveway pours (800-1,500 sq ft) are completed in 3-5 hours, including setup and cleanup. The concrete itself is placed in about 1-2 hours. Your contractor will then need time for finishing, and the concrete typically cures for 7 days before light vehicle traffic.",
      },
      {
        question: "Do you work with decorative/stamped concrete?",
        answer: "Yes. We pump for stamped, colored, exposed aggregate, and all decorative concrete finishes. We coordinate with your decorative concrete contractor to ensure proper timing and placement for color hardener application, stamping, and release agent work.",
      },
      {
        question: "What about control joints and cracking?",
        answer: "We coordinate with your contractor to place control joints at proper intervals (typically every 8-10 feet). Properly placed control joints, combined with correct concrete mix design and proper curing, virtually eliminate random cracking. This is part of our standard service.",
      },
    ],
  },
  {
    slug: "patios-pool-decks",
    icon: Waves,
    title: "Patios & Pool Decks",
    tagline: "Transform Your Outdoor Living Space",
    description: [
      "Nothing transforms a backyard like a beautifully poured concrete patio or pool deck. JD Concrete Pumping specializes in navigating the tight access challenges that make backyard concrete projects difficult for many contractors.",
      "Our line pumps fit through standard gate openings and route around landscaping, pool equipment, and existing structures with ease. We protect your pool, plants, and hardscaping throughout the process. Whether you're building a new patio, resurfacing a pool deck, or creating an outdoor kitchen base, we deliver concrete precisely where it's needed.",
      "Pool deck projects require special attention to drainage slopes, expansion joints, and waterproofing details. Our operators understand these requirements and coordinate with your pool contractor to ensure the concrete substrate is prepared correctly for your chosen surface — whether that's cool deck, stamped concrete, or natural stone.",
    ],
    features: [
      "Backyard access solutions for any layout",
      "Pool-side precision work",
      "Custom shape capability (curves, angles)",
      "Decorative finish options supported",
      "Seam color matching for repairs",
      "Minimal landscape impact",
      "Drainage slope coordination",
      "Pool equipment protection",
    ],
    specs: [
      { label: "Typical Area", value: "200-2,000 sq ft" },
      { label: "Volume Range", value: "5-40 cubic yards" },
      { label: "Access Methods", value: "Line pump, small boom" },
      { label: "Finish Options", value: "Stamped, salt, exposed, broom" },
      { label: "Shapes", value: "Custom curves and angles" },
      { label: "Protection", value: "Pool and landscape covered" },
    ],
    perfectFor: [
      "New patio construction",
      "Pool deck installation and replacement",
      "Outdoor kitchen and BBQ base",
      "Fire pit and seating areas",
      "Outdoor entertainment spaces",
      "Patio extensions and expansions",
      "Spa and hot tub surrounds",
      "Courtyard and garden pathways",
    ],
    faq: [
      {
        question: "Can you pump concrete near an existing pool without damaging it?",
        answer: "Absolutely. We take extensive precautions to protect your pool, including covering it with tarps, protecting tile and coping, and ensuring no concrete enters the pool water. Our operators have completed hundreds of pool deck projects without incident.",
      },
      {
        question: "What if my backyard only has side-yard access?",
        answer: "That's our specialty. We use line pumps with flexible hoses that route through narrow side yards (as narrow as 3 feet wide). The hoses can turn corners and navigate around obstacles to reach any area of your backyard.",
      },
      {
        question: "Do you handle pool deck resurfacing?",
        answer: "We handle the concrete pumping for new pool deck installations. For resurfacing projects that require a thin concrete overlay (typically 1-2 inches), we use specialized line pump equipment with small-diameter hoses for precise, even placement over the existing deck.",
      },
    ],
  },
  {
    slug: "retaining-walls",
    icon: BrickWall,
    title: "Retaining Walls",
    tagline: "Engineered Strength for Your Landscape",
    description: [
      "Retaining walls require precise concrete placement to ensure structural integrity and long-term performance. JD Concrete Pumping delivers the exact specifications your project demands — from small residential garden walls to large commercial retaining structures.",
      "We understand the engineering requirements behind retaining wall construction, including proper rebar placement, concrete strength specifications, and pour timing for continuous or staged placements. Our operators coordinate with your structural engineer and retaining wall contractor to ensure every detail meets specification.",
      "Whether you're building a poured concrete retaining wall, a CMU (concrete masonry unit) wall with grout fill, or a soil nail wall, we have the equipment and expertise to handle it. Our fleet includes pumps suitable for both small residential wall projects and large commercial earth retention systems.",
    ],
    features: [
      "Engineered fill placement",
      "Reinforced concrete wall pours",
      "Gravity wall concrete supply",
      "Soil stabilization grouting",
      "Drainage system integration",
      "Slope management solutions",
      "CMU grout filling",
      "Commercial and residential",
    ],
    specs: [
      { label: "Wall Heights", value: "1-20+ feet" },
      { label: "Volume Range", value: "10-500+ cubic yards" },
      { label: "Rebar Integration", value: "Full coordination" },
      { label: "Pour Methods", value: "Continuous or staged" },
      { label: "Concrete Strengths", value: "3,000-6,000 PSI" },
      { label: "Wall Types", value: "Poured, CMU, soil nail" },
    ],
    perfectFor: [
      "Hillside properties and slopes",
      "Garden and landscape walls",
      "Property boundary walls",
      "Slope stabilization projects",
      "Parking area retaining walls",
      "Landscape terracing",
      "Foundation waterproofing walls",
      "Commercial earth retention",
    ],
    faq: [
      {
        question: "What types of retaining walls do you pump for?",
        answer: "We pump concrete for all types of retaining walls, including poured-in-place concrete walls, CMU block walls (grout fill), shotcrete walls, and soil nail walls. We coordinate with your engineer to ensure the correct concrete mix and placement method.",
      },
      {
        question: "Can you pump on a steep slope?",
        answer: "Yes. We use both boom pumps and line pumps for hillside projects, depending on access and reach requirements. Our operators are experienced in slope work and take appropriate safety precautions for elevated and uneven terrain.",
      },
    ],
  },
  {
    slug: "commercial-projects",
    icon: Building2,
    title: "Commercial Projects",
    tagline: "Large-Scale Solutions for Commercial Builds",
    description: [
      "JD Concrete Pumping has the fleet, the crew, and the experience to handle commercial concrete placement projects of any scale. From 5,000-square-foot retail pads to 50,000-square-foot warehouse slabs, we deliver reliable, efficient pumping for commercial builders throughout Southern California.",
      "Our commercial services include foundation pours, slab-on-grade, elevated decks, tilt-up panel casting, and large-scale site work. We maintain a fleet of 12 pump trucks and employ 25+ ACPA-certified operators, giving us the capacity to handle multiple pours simultaneously and meet aggressive construction schedules.",
      "We understand that commercial projects require precise scheduling, reliable equipment, and professional crews. Our project managers coordinate with your general contractor, concrete supplier, and finishing crew to ensure seamless execution. We offer flexible scheduling including nights and weekends to accommodate your timeline.",
    ],
    features: [
      "High-volume pumping capacity",
      "Multiple pump coordination",
      "Night and weekend scheduling",
      "Union-friendly experienced crews",
      "OSHA-compliant safety practices",
      "Dedicated project management",
      "GPS fleet tracking and dispatch",
      "Detailed post-project reporting",
    ],
    specs: [
      { label: "Volume Capacity", value: "Up to 1,000+ yards/day" },
      { label: "Equipment Fleet", value: "12 pump trucks" },
      { label: "Scheduling", value: "24/7 availability" },
      { label: "Team Size", value: "25+ certified operators" },
      { label: "Project Range", value: "5,000-100,000+ sq ft" },
      { label: "Response Time", value: "Same-day dispatch" },
    ],
    perfectFor: [
      "Warehouses and distribution centers",
      "Shopping centers and retail pads",
      "Office buildings and campuses",
      "Multi-family housing developments",
      "Parking structures and decks",
      "Industrial facilities",
      "Tilt-up panel construction",
      "Schools and institutional buildings",
    ],
    faq: [
      {
        question: "What's the largest project you've handled?",
        answer: "We've completed pours exceeding 500 cubic yards in a single day for large commercial projects. Our fleet has the capacity to handle multiple simultaneous pours, and we can scale our resources for projects of any size.",
      },
      {
        question: "Do you offer night and weekend scheduling?",
        answer: "Yes. We understand that commercial construction often requires off-hours work to minimize traffic disruption or meet tight deadlines. We offer flexible scheduling including early mornings, evenings, nights, and weekends.",
      },
    ],
  },
  {
    slug: "ready-mix-concrete",
    icon: Truck,
    title: "Ready Mix Concrete Delivery",
    tagline: "Quality Concrete Delivered On Time, Every Time",
    description: [
      "JD Concrete Pumping now offers complete ready mix concrete delivery services to complement our pumping capabilities. Get your concrete delivered and pumped by one trusted team — no need to coordinate with multiple vendors.",
      "We partner with the best ready mix plants in Orange County and Los Angeles County to deliver the exact concrete mix your project requires. Whether you need 3000 PSI sidewalk mix, 4000 PSI foundation concrete, 5000 PSI structural mix, or a custom decorative blend, we source it from certified batch plants and deliver it fresh to your job site.",
      "Coordinating ready mix delivery with pumping service eliminates the #1 cause of concrete job problems: timing mismatches between the concrete truck arrival and pump setup. When JD handles both, everything is synchronized perfectly — the pump is set up and ready when the concrete arrives, eliminating wait time and potential quality issues.",
    ],
    features: [
      "Custom mix designs available",
      "2,500 to 6,000+ PSI strengths",
      "Decorative and colored concrete",
      "Accelerated and retardant options",
      "Coordinated delivery + pumping",
      "Multiple batch plant partnerships",
      "Same-day scheduling available",
      "Volume from 1 yard to 500+ yards",
    ],
    specs: [
      { label: "Strength Range", value: "2,500-6,000+ PSI" },
      { label: "Volume Range", value: "1-500+ cubic yards" },
      { label: "Delivery Windows", value: "5:00 AM - 5:00 PM" },
      { label: "Lead Time", value: "Same-day available" },
      { label: "Mix Types", value: "Standard, lightweight, decorative" },
      { label: "Admixtures", value: "Accelerators, retarders, plasticizers" },
    ],
    perfectFor: [
      "Residential foundations and slabs",
      "Driveways and patios",
      "Pool decks and outdoor living",
      "Commercial foundations",
      "Sidewalks and curbing",
      "Decorative stamped concrete",
      "Footings and grade beams",
      "Any project requiring poured concrete",
    ],
    faq: [
      {
        question: "Why should I get both ready mix delivery and pumping from JD?",
        answer: "Coordinating delivery and pumping with one company eliminates timing mismatches, reduces communication errors, and gives you a single point of contact for your entire concrete operation. It also typically saves you money compared to hiring separate vendors.",
      },
      {
        question: "What concrete strengths do you deliver?",
        answer: "We deliver concrete ranging from 2,500 PSI (for non-structural applications) to 6,000+ PSI (for high-strength structural applications). We also source specialty mixes including lightweight concrete, fiber-reinforced concrete, and decorative colored concrete.",
      },
      {
        question: "How much lead time do you need for ready mix delivery?",
        answer: "We prefer 24-48 hours notice for scheduled deliveries, but we can often accommodate same-day orders for standard mixes. Custom mix designs and specialty concrete may require 3-5 days advance notice.",
      },
    ],
  },
  {
    slug: "emergency-services",
    icon: Siren,
    title: "Emergency Services",
    tagline: "24/7 Rapid Response When You Need It Most",
    description: [
      "Concrete emergencies don't wait for business hours, and neither do we. JD Concrete Pumping offers 24/7 emergency concrete pumping services throughout Orange County and Los Angeles County with a guaranteed 1-hour response time.",
      "Whether it's a foundation that needs immediate repair, a commercial pour that fell behind schedule, weather-related damage that needs urgent attention, or any time-sensitive concrete situation, our emergency team is ready to mobilize at a moment's notice. We keep trucks and crews on standby specifically for emergency calls.",
      "Our emergency dispatch line is answered 24 hours a day, 7 days a week, 365 days a year. When you call, you speak directly with our dispatch team — not an answering service. We immediately assess your situation, identify the closest available truck and crew, and get them en route to your location.",
    ],
    features: [
      "24/7/365 availability",
      "1-hour response time guaranteed",
      "Weekend and holiday service",
      "Emergency containment services",
      "Rapid mobilization and deployment",
      "All pump types available",
      "Direct dispatch (no answering service)",
      "After-hours and overtime available",
    ],
    specs: [
      { label: "Response Time", value: "Within 1 hour" },
      { label: "Availability", value: "24/7/365" },
      { label: "Coverage Area", value: "OC & LA County" },
      { label: "Emergency Line", value: "(626) 926-7987" },
      { label: "Equipment", value: "Full fleet access" },
      { label: "Crews on Standby", value: "Always available" },
    ],
    perfectFor: [
      "Foundation emergencies and failures",
      "Time-sensitive commercial pours",
      "Weather-related concrete damage",
      "Construction schedule recovery",
      "Structural repair situations",
      "Flood and water damage remediation",
      "Last-minute project needs",
      "Contractor emergency backup",
    ],
    faq: [
      {
        question: "What qualifies as an emergency?",
        answer: "Any time-sensitive concrete situation where delay could cause structural damage, financial loss, or safety concerns. This includes foundation failures, urgent repairs, behind-schedule commercial projects, and any situation where you need concrete pumped outside normal business hours.",
      },
      {
        question: "Is there an extra charge for emergency service?",
        answer: "Emergency and after-hours calls may have a premium rate, which we'll quote upfront before dispatching. There are no surprise charges — we always provide transparent pricing, even for emergency situations.",
      },
      {
        question: "How fast can you really get to my location?",
        answer: "We guarantee arrival within 1 hour for calls within our primary service area (Orange County). For Los Angeles County locations, response time is typically 1-2 hours depending on traffic and exact location. We'll provide an estimated arrival time when you call.",
      },
    ],
  },
];

export default function ServiceDetailPage() {
  const pageParam = useNavStore((s) => s.pageParam);
  const navigate = useNavStore((s) => s.navigate);
  const goHome = useNavStore((s) => s.goHome);

  const service = services.find((s) => s.slug === pageParam);

  if (!service) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-jd-grey-lighter px-4">
        <Siren className="size-16 text-jd-grey/40" />
        <h1 className="mt-6 text-2xl font-bold text-jd-black">Service Not Found</h1>
        <p className="mt-2 text-jd-grey">The service you&apos;re looking for doesn&apos;t exist.</p>
        <div className="mt-6 flex gap-3">
          <Button onClick={() => navigate("services")} className="bg-jd-red hover:bg-jd-red-dark text-white">
            View All Services
          </Button>
          <Button onClick={goHome} variant="outline">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const relatedServices = services.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-jd-black pb-16 pt-32 sm:pt-40">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80"
            alt="Concrete pumping equipment"
            className="h-full w-full object-cover object-center opacity-25"
          />
        </div>
        <div className="absolute inset-0 bg-jd-black/70" />
        <div className="absolute left-0 top-0 h-1.5 w-full bg-jd-red" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-2 text-sm text-white/50"
          >
            <button onClick={goHome} className="transition-colors hover:text-white">Home</button>
            <span>/</span>
            <button onClick={() => navigate("services")} className="transition-colors hover:text-white">Services</button>
            <span>/</span>
            <span className="text-white/80">{service.title}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex size-16 items-center justify-center rounded-2xl bg-jd-red/20">
              <service.icon className="size-8 text-jd-red" />
            </div>
            <h1 className="mt-6 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/60">{service.tagline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => navigate("contact")}
                className="h-12 rounded-md bg-jd-red px-6 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-jd-red-dark sm:h-14 sm:px-8 sm:text-base"
              >
                Get a Free Estimate <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-md border-2 border-white/30 bg-white/5 px-6 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10 sm:h-14 sm:px-8 sm:text-base">
                <a href="tel:+16269267987">
                  <Phone className="mr-2 size-4" /> (626) 926-7987
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            {service.description.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-base leading-relaxed text-jd-grey-dark sm:text-lg"
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* Features + Specs */}
      <section className="bg-jd-grey-lighter py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-jd-black">What&apos;s Included</h2>
              <div className="mt-2 h-1 w-12 rounded-full bg-jd-red" />
              <ul className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-jd-red" />
                    <span className="text-sm text-jd-grey-dark sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Specs */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-jd-black">Specifications</h2>
              <div className="mt-2 h-1 w-12 rounded-full bg-jd-red" />
              <div className="mt-6 rounded-xl border border-jd-grey-light bg-white p-6">
                <div className="space-y-4">
                  {service.specs.map((spec) => (
                    <div key={spec.label} className="flex items-center justify-between border-b border-jd-grey-light pb-3 last:border-0 last:pb-0">
                      <span className="text-sm font-medium text-jd-grey">{spec.label}</span>
                      <span className="text-sm font-bold text-jd-black">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Perfect For */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-jd-black sm:text-3xl">Perfect For</h2>
            <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-jd-red" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {service.perfectFor.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-jd-grey-light bg-jd-grey-lighter p-3">
                <CheckCircle2 className="size-4 shrink-0 text-jd-red" />
                <span className="text-sm text-jd-black">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-jd-grey-lighter py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-jd-black sm:text-3xl">Frequently Asked Questions</h2>
            <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-jd-red" />
          </motion.div>
          <div className="mt-10 space-y-6">
            {service.faq.map((item, i) => (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-jd-grey-light bg-white p-6"
              >
                <h3 className="text-base font-bold text-jd-black">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-jd-grey">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-jd-black py-16 sm:py-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=1920&q=80"
            alt="Construction site"
            className="h-full w-full object-cover opacity-15"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-jd-black via-jd-black/90 to-jd-black/80" />
        <div className="absolute left-0 top-0 h-1.5 w-full bg-jd-red" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Ready to Start Your {service.title} Project?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60 sm:text-base">
              Get a free, no-obligation estimate. We respond within 1 hour during business hours.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                onClick={() => navigate("contact")}
                className="h-12 rounded-md bg-jd-red px-6 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-jd-red-dark sm:h-14 sm:px-8 sm:text-base"
              >
                Get a Free Estimate <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-md border-2 border-white/30 bg-white/5 px-6 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10 sm:h-14 sm:px-8 sm:text-base">
                <a href="tel:+16269267987">
                  <Phone className="mr-2 size-4" /> (626) 926-7987
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-jd-black sm:text-3xl">Other Services</h2>
            <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-jd-red" />
          </motion.div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((rel) => (
              <motion.div
                key={rel.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => navigate("service-detail", rel.slug)}
                className="group cursor-pointer rounded-xl border border-jd-grey-light bg-white p-5 transition-all hover:border-jd-red hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-jd-red/10 transition-colors group-hover:bg-jd-red/20">
                  <rel.icon className="size-6 text-jd-red" />
                </div>
                <h3 className="mt-3 text-base font-bold text-jd-black">{rel.title}</h3>
                <p className="mt-1 text-sm text-jd-grey">{rel.tagline}</p>
                <span className="mt-3 inline-flex items-center text-sm font-semibold text-jd-red opacity-0 transition-opacity group-hover:opacity-100">
                  Learn More <ArrowRight className="ml-1 size-3" />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
