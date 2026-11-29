"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import { useBookingModal } from "./BookingModal";

export default function CTATestimonial() {
  const shouldReduce = useReducedMotion();
  const { openModal } = useBookingModal();

  return (
    <section id="contact" className="py-20 bg-[#0F172A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex justify-center text-center">
          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduce ? 0 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" as const }}
          >
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">
              Get Fast, Reliable Service Today
            </h2>

            <a
              href="tel:3464138813"
              onClick={() => window.gtag?.("event", "phone_click", { event_category: "contact", event_label: "cta" })}
              className="flex items-center gap-3 text-white mb-8 group w-fit mx-auto"
            >
              <Phone size={28} className="text-[#1D4ED8]" />
              <span className="text-3xl font-black group-hover:text-[#60a5fa] transition-colors">
                (346) 413-8813
              </span>
            </a>

            <motion.button
              onClick={() => { openModal(); window.gtag?.("event", "booking_click", { event_category: "booking", event_label: "cta" }); }}
              className="inline-flex items-center gap-2 bg-[#1D4ED8] text-white px-8 py-4 rounded-lg font-bold text-lg mb-8"
              whileHover={shouldReduce ? {} : { scale: 1.03 }}
              whileTap={shouldReduce ? {} : { scale: 0.97 }}
            >
              Book Online Now
            </motion.button>

            <p className="text-slate-400 text-sm font-medium">
              Mon – Sat: 8:00 AM – 6:00 PM
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
