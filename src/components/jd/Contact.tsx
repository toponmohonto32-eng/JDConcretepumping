"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "01708 123 456",
    href: "tel:01708123456",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@jdconcretepumping.co.uk",
    href: "mailto:info@jdconcretepumping.co.uk",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Unit 12, Industrial Estate,\nRainham, Essex RM13 9XX",
    href: null,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon-Fri: 7am-6pm\nSat: 8am-2pm\nSun: Emergency Only",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-jd-black py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Get In Touch
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-jd-red" />
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/60 sm:text-lg">
            Ready to discuss your project? Contact us today for a free
            consultation and quote.
          </p>
        </motion.div>

        {/* Content grid */}
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <div className="flex size-11 items-center justify-center rounded-lg bg-jd-red/15">
                  <item.icon className="size-5 text-jd-red" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white">
                  {item.label}
                </h3>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-1.5 block text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1.5 whitespace-pre-line text-sm text-white/60">
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
          >
            <MapPin className="size-16 text-jd-red/40" />
            <p className="mt-4 text-lg font-semibold text-white">
              Find Us on the Map
            </p>
            <p className="mt-1 text-center text-sm text-white/50">
              Unit 12, Industrial Estate
              <br />
              Rainham, Essex RM13 9XX
            </p>
            <a
              href="https://maps.google.com/?q=RM13+9XX"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-white/20"
            >
              View on Google Maps
              <ExternalLink className="size-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
