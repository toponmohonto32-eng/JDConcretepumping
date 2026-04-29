"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageSquare } from "lucide-react";
import { useNavStore } from "@/lib/store";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const navigate = useNavStore((s) => s.navigate);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Desktop: floating circular button */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-50 hidden lg:flex"
          >
            <a
              href="tel:+16269267987"
              className="animate-pulse-red flex size-16 items-center justify-center rounded-full bg-jd-red shadow-xl shadow-jd-red/30 transition-transform hover:scale-110"
              aria-label="Call us"
            >
              <Phone className="size-7 text-white" />
            </a>
          </motion.div>

          {/* Mobile: full-width bottom bar */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-0 left-0 right-0 z-50 flex lg:hidden"
          >
            <a
              href="tel:+16269267987"
              className="flex flex-1 items-center justify-center gap-2 bg-jd-red py-3.5 text-sm font-semibold text-white shadow-lg"
            >
              <Phone className="size-4" />
              Call (626) 926-7987
            </a>
            <button
              onClick={() => navigate("contact")}
              className="flex flex-1 items-center justify-center gap-2 bg-jd-black py-3.5 text-sm font-semibold text-white shadow-lg"
            >
              <MessageSquare className="size-4" />
              Free Estimate
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
