"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Calculator,
  ClipboardCheck,
  FileText,
  Truck,
  Crosshair,
  Sparkles,
  ShieldCheck,
  Clock,
  Users,
  CheckCircle2,
  ArrowRight,
  Droplets,
  Hammer,
  AlertTriangle,
  TreePine,
  Bell,
  Wrench,
  HardHat,
  LayoutGrid,
  Droplet,
  CircleDollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavStore } from "@/lib/store";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const steps = [
  {
    number: 1,
    title: "Free Consultation",
    icon: Phone,
    description: [
      "Getting started is easy and completely free. Simply give us a call at (626) 926-7987 or fill out our convenient online contact form. One of our friendly team members will be happy to discuss your upcoming project and answer any questions you might have about concrete pumping services.",
      "During this initial conversation, we'll take the time to understand the scope of your project — whether it's a new driveway, patio, pool deck, foundation, or any other residential concrete application. We'll help you understand which type of pump and equipment is best suited for your specific needs and provide you with a rough timeline for completion.",
      "There's absolutely no commitment or pressure at this stage. Our goal is to educate and inform you so you can make the best decision for your project. We're here to help, and we want you to feel confident every step of the way.",
    ],
    tips: [
      "Have your property dimensions ready",
      "Photos of your project area are incredibly helpful",
      "Know where your access points are located",
      "Consider your preferred timeline for the project",
    ],
  },
  {
    number: 2,
    title: "Site Assessment",
    icon: ClipboardCheck,
    description: [
      "Once we've had our initial consultation, we'll schedule a convenient time to visit your property for a thorough on-site assessment. We understand your time is valuable, which is why we offer same-day visits whenever our schedule allows.",
      "During the site visit, our experienced team will evaluate every aspect of your property that could affect the pumping operation. We'll carefully measure distances, assess ground conditions, and identify any potential challenges that need to be addressed before pour day. This thorough evaluation ensures there are no surprises when our crew and equipment arrive.",
      "Our assessment covers truck access routes, ground stability and soil conditions, the exact distance from the street to the pour location, any obstacles such as trees, fences, slopes, or structures, and power line clearances — especially important if a boom pump is needed.",
    ],
    tips: [
      "Point out any underground utilities or sprinkler lines",
      "Mention any homeowner association (HOA) requirements",
      "Let us know about any access restrictions or narrow gates",
      "Identify areas of your property you'd like extra protection for",
    ],
  },
  {
    number: 3,
    title: "Detailed Quote",
    icon: FileText,
    description: [
      "After completing the site assessment, we'll prepare a comprehensive written quote that outlines every detail of your project with full pricing transparency. We believe in honest, upfront communication — which means absolutely no hidden fees and no surprise charges on your final bill.",
      "Your detailed quote will include the specific equipment type and size recommended for your project, the estimated time our crew will spend on site, the crew size needed for efficient completion, and any additional charges that may apply — such as long line fees or after-hours service fees. We'll also clearly outline our payment terms so you know exactly what to expect.",
      "Every quote is valid for 30 days, giving you plenty of time to review the information, compare options, and make your decision. If anything changes with your project scope during that time, just let us know and we'll update the quote accordingly at no extra cost.",
    ],
    tips: [
      "Review every line item carefully",
      "Ask questions about anything that's unclear",
      "Compare our quote with others — we're confident in our value",
      "Quotes are valid for 30 days with no obligation",
    ],
  },
  {
    number: 4,
    title: "Professional Pumping",
    icon: Truck,
    description: [
      "On the day of your scheduled pour, our certified pump operators will arrive on time and fully prepared. We take pride in punctuality because we know your concrete supplier's schedule depends on it. Our team coordinates directly with your concrete delivery service to ensure seamless timing between the truck arrival and the start of pumping.",
      "Before any work begins, our crew conducts a thorough safety briefing to ensure everyone on site understands the plan. We protect your property by laying down ground coverings and mats in the work area. If your project might affect neighbors — such as temporary street parking adjustments — we'll help with neighbor notifications in advance.",
      "All of our equipment is professionally maintained, calibrated, and tested before every job. Our operators are fully certified and carry years of hands-on experience with residential concrete pumping. When our crew arrives, you can feel confident that your project is in expert hands.",
    ],
    tips: [
      "Ensure clear access for our trucks on the scheduled day",
      "Have your concrete finisher ready to work alongside our crew",
      "Keep pets and children at a safe distance during pumping",
      "Our crew will walk you through the plan before starting",
    ],
  },
  {
    number: 5,
    title: "Precision Placement",
    icon: Crosshair,
    description: [
      "This is where the magic happens. Our experienced crew places concrete exactly where it's needed — with precision, control, and minimal waste. Whether we're filling a foundation form, pouring a driveway, or supplying a decorative patio, every cubic yard is directed with expert accuracy.",
      "We work seamlessly with your concrete finisher to ensure the entire process flows smoothly. Real-time communication throughout the pour means adjustments are made instantly, and any concerns are addressed on the spot. Our operators maintain a steady, consistent flow that makes the finisher's job easier and produces better results.",
      "We're committed to minimizing disruption to your daily life and your neighborhood. Our crew works efficiently and cleans up as we go, so there's no mess left behind. The goal is a clean, professional experience from start to finish — not just a great concrete pour.",
    ],
    tips: [
      "Your finisher should be ready when concrete arrives",
      "Communication with our operator is key — speak up with any concerns",
      "We'll adjust placement in real time as needed",
      "Our crew cleans as they work to minimize mess",
    ],
  },
  {
    number: 6,
    title: "Cleanup & Inspection",
    icon: Sparkles,
    description: [
      "Once the pour is complete, our job isn't done until your property looks as good — or better — than when we arrived. Our crew systematically removes all hoses, pipelines, and equipment from your property. Any wash-out areas are thoroughly cleaned and restored, and we take care to leave the surrounding area spotless.",
      "Before we leave, we conduct a comprehensive final walkthrough with you to ensure everything meets your expectations. If there's any incidental damage — no matter how minor — we document it and discuss resolution. We believe in accountability and want you to be 100% satisfied with every aspect of our service.",
      "You'll receive your final invoice with clear, itemized billing that matches your original quote. And our commitment doesn't end when we drive away — a member of our team will follow up with a phone call within 48 hours to make sure everything went smoothly and to address any questions that may come up after the pour.",
    ],
    tips: [
      "Walk through the site with our crew before we leave",
      "Any concerns should be raised immediately for quick resolution",
      "Final invoice matches your quote — no surprises",
      "Expect a follow-up call within 48 hours",
    ],
  },
];

const prepareItems = [
  {
    icon: ArrowRight,
    title: "Clear Access Path",
    description:
      "Remove vehicles, debris, and obstacles from the path our truck will take to reach the pump setup area.",
  },
  {
    icon: AlertTriangle,
    title: "Mark Underground Utilities",
    description:
      "Call 811 or have utilities marked before our arrival to ensure safety around underground lines.",
  },
  {
    icon: TreePine,
    title: "Protect Landscaping",
    description:
      "Cover sensitive plants, sprinkler heads, and landscaping features near the work zone.",
  },
  {
    icon: Bell,
    title: "Notify Neighbors",
    description:
      "Let nearby neighbors know about the scheduled work, especially if street parking will be affected.",
  },
  {
    icon: Droplet,
    title: "Have Water Available",
    description:
      "Provide access to a water spigot for our crew to use during cleanup operations.",
  },
];

const crewItems = [
  {
    icon: Truck,
    label: "Pump Truck",
    description: "Properly sized for your project",
  },
  {
    icon: Wrench,
    label: "Hoses & Lines",
    description: "Various lengths and configurations",
  },
  {
    icon: LayoutGrid,
    label: "Ground Protection Mats",
    description: "Protects your driveway and lawn",
  },
  {
    icon: HardHat,
    label: "Safety Equipment",
    description: "Full PPE for our crew",
  },
  {
    icon: Hammer,
    label: "Cleanup Supplies",
    description: "We leave your property spotless",
  },
];

export default function ProcessPage() {
  const navigate = useNavStore((state) => state.navigate);

  return (
    <main className="min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-jd-black overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1920&q=80"
          alt="Concrete pumping process"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Concrete pattern overlay */}
        <div className="absolute inset-0 opacity-20 concrete-pattern" />

        {/* Hero gradient */}
        <div className="absolute inset-0 hero-gradient" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40 text-center">
          <motion.span
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="inline-block text-jd-red font-semibold text-sm sm:text-base uppercase tracking-widest mb-6"
          >
            How It Works
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Our Process
          </motion.h1>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mx-auto mb-8 w-20 h-1 bg-jd-red rounded-full"
          />

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            A Simple 6-Step Process That Makes Concrete Pumping Easy for
            Homeowners
          </motion.p>
        </div>
      </section>

      {/* ===== DETAILED STEPS SECTION ===== */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-16 sm:space-y-24"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  variants={staggerItem}
                  className="relative"
                >
                  {/* Connector line between steps */}
                  {index < steps.length - 1 && (
                    <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-full w-0.5 h-16 sm:h-24 bg-jd-grey-light z-0" />
                  )}

                  <div
                    className={`relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start`}
                  >
                    {/* Step number + icon badge */}
                    <div
                      className={`lg:col-span-1 flex flex-col items-center ${
                        isEven ? "lg:order-1" : "lg:order-3"
                      }`}
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-jd-red flex items-center justify-center shadow-lg shadow-jd-red/20">
                        <span className="text-white text-2xl sm:text-3xl font-bold">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Content card */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                      className={`lg:col-span-5 bg-white border border-jd-grey-light rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 ${
                        isEven ? "lg:order-2 lg:mr-auto" : "lg:order-2 lg:ml-auto"
                      }`}
                    >
                      {/* Icon and title */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-jd-red/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-jd-red" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-jd-black">
                          Step {step.number}: {step.title}
                        </h3>
                      </div>

                      {/* Description paragraphs */}
                      <div className="space-y-4 mb-6">
                        {step.description.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-jd-grey text-base leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      {/* Tips */}
                      <div className="bg-jd-grey-lighter rounded-xl p-4 sm:p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <ShieldCheck className="w-5 h-5 text-jd-red" />
                          <span className="font-semibold text-jd-black text-sm uppercase tracking-wide">
                            Tips & What to Expect
                          </span>
                        </div>
                        <ul className="space-y-2">
                          {step.tips.map((tip, tIdx) => (
                            <li key={tIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-jd-red mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-jd-grey leading-relaxed">
                                {tip}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>

                    {/* Empty spacer for alignment on large screens */}
                    <div
                      className={`hidden lg:block lg:col-span-6 ${
                        isEven ? "lg:order-3" : "lg:order-1"
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ===== WHAT TO EXPECT SECTION ===== */}
      <section className="bg-jd-grey-lighter py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={0}
            className="text-center mb-16"
          >
            <span className="inline-block text-jd-red font-semibold text-sm uppercase tracking-widest mb-4">
              Homeowner Guide
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-jd-black mb-4">
              What to Expect
            </h2>
            <div className="mx-auto w-16 h-1 bg-jd-red rounded-full mb-6" />
            <p className="text-jd-grey text-lg max-w-2xl mx-auto">
              Everything you need to know to prepare for a smooth, stress-free
              concrete pumping experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {/* How to Prepare */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-jd-grey-light"
            >
              <div className="w-12 h-12 rounded-xl bg-jd-red/10 flex items-center justify-center mb-5">
                <ClipboardCheck className="w-6 h-6 text-jd-red" />
              </div>
              <h3 className="text-xl font-bold text-jd-black mb-2">
                How to Prepare for Concrete Pumping Day
              </h3>
              <p className="text-jd-grey text-sm mb-5">
                A little preparation goes a long way in ensuring everything runs
                smoothly on pour day.
              </p>
              <div className="space-y-4">
                {prepareItems.map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      variants={staggerItem}
                      className="flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-jd-red/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <ItemIcon className="w-4 h-4 text-jd-red" />
                      </div>
                      <div>
                        <p className="font-semibold text-jd-black text-sm">
                          {item.title}
                        </p>
                        <p className="text-jd-grey text-xs leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* What Our Crew Brings */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-jd-grey-light"
            >
              <div className="w-12 h-12 rounded-xl bg-jd-red/10 flex items-center justify-center mb-5">
                <Users className="w-6 h-6 text-jd-red" />
              </div>
              <h3 className="text-xl font-bold text-jd-black mb-2">
                What Our Crew Brings
              </h3>
              <p className="text-jd-grey text-sm mb-5">
                We come fully equipped so you don&apos;t have to worry about a thing.
              </p>
              <div className="space-y-4">
                {crewItems.map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <motion.div
                      key={idx}
                      variants={staggerItem}
                      className="flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-jd-red/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <ItemIcon className="w-4 h-4 text-jd-red" />
                      </div>
                      <div>
                        <p className="font-semibold text-jd-black text-sm">
                          {item.label}
                        </p>
                        <p className="text-jd-grey text-xs leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Timeline Expectations */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-jd-grey-light"
            >
              <div className="w-12 h-12 rounded-xl bg-jd-red/10 flex items-center justify-center mb-5">
                <Clock className="w-6 h-6 text-jd-red" />
              </div>
              <h3 className="text-xl font-bold text-jd-black mb-2">
                Timeline Expectations
              </h3>
              <p className="text-jd-grey text-sm mb-5">
                Here&apos;s a general timeline so you know what to expect on the
                day of your pour.
              </p>

              <div className="space-y-5">
                {/* Timeline bar */}
                <div className="relative pl-8">
                  {/* Vertical line */}
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-jd-red/20" />

                  {[
                    {
                      time: "Arrival & Setup",
                      duration: "45–60 min",
                      desc: "Crew arrives, sets up equipment, conducts safety briefing",
                    },
                    {
                      time: "Concrete Delivery & Pumping",
                      duration: "2–4 hours",
                      desc: "Concrete placed precisely where needed with real-time adjustments",
                    },
                    {
                      time: "Final Cleanup",
                      duration: "45–60 min",
                      desc: "All equipment removed, area cleaned, final walkthrough with you",
                    },
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      variants={staggerItem}
                      className="relative mb-6 last:mb-0"
                    >
                      <div className="absolute -left-5 top-1 w-4 h-4 rounded-full bg-jd-red border-4 border-white shadow-sm" />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-jd-black text-sm">
                            {item.time}
                          </span>
                          <span className="text-xs font-medium text-jd-red bg-jd-red/10 px-2 py-0.5 rounded-full">
                            {item.duration}
                          </span>
                        </div>
                        <p className="text-jd-grey text-xs leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-jd-red/5 rounded-xl p-4 border border-jd-red/10">
                  <div className="flex items-center gap-2 mb-1">
                    <CircleDollarSign className="w-4 h-4 text-jd-red" />
                    <span className="font-semibold text-jd-black text-sm">
                      Total Job Time
                    </span>
                  </div>
                  <p className="text-jd-grey text-sm">
                    Most residential jobs are completed in{" "}
                    <strong className="text-jd-black">4–8 hours</strong>{" "}
                    including setup and cleanup.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="relative bg-jd-black overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 opacity-15 concrete-pattern" />
        <div className="absolute left-0 top-0 h-1 w-full bg-jd-red" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={staggerItem}>
              <span className="inline-block text-jd-red font-semibold text-sm uppercase tracking-widest mb-4">
                Let&apos;s Get Started
              </span>
            </motion.div>

            <motion.h2
              variants={staggerItem}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            >
              Ready to Get Started?
            </motion.h2>

            <motion.div
              variants={staggerItem}
              className="mx-auto w-16 h-1 bg-jd-red rounded-full mb-6"
            />

            <motion.p
              variants={staggerItem}
              className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Whether you have a question or you&apos;re ready to schedule your
              free consultation, we&apos;re here to help. Call us today or
              request an estimate online.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                className="bg-jd-red hover:bg-jd-red/90 text-white font-semibold px-8 py-6 text-base rounded-xl shadow-lg shadow-jd-red/25 transition-all duration-300 hover:shadow-xl hover:shadow-jd-red/30 hover:scale-[1.02] active:scale-[0.98]"
                onClick={() => navigate("contact")}
              >
                <Calculator className="w-5 h-5 mr-2" />
                Request a Free Estimate
              </Button>

              <a href="tel:+16269267987">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 font-semibold px-8 py-6 text-base rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] bg-transparent"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call (626) 926-7987
                </Button>
              </a>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-500 text-sm"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-jd-red" />
                <span>Free consultations</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-jd-red" />
                <span>No hidden fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-jd-red" />
                <span>100% satisfaction guaranteed</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
