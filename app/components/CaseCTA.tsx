"use client";
import { Phone } from "lucide-react";

export default function CaseCTA() {
  return (
    <div className="mt-12 rounded-2xl bg-slate-50 border border-slate-200 p-6">
      <p className="font-black text-[#1E293B] text-lg mb-1">Sub-Zero problem in the Houston area?</p>
      <p className="mb-5">Call us or send a request online. We will confirm the visit by phone.</p>
      <div className="flex flex-wrap gap-3">
        <a
          href="tel:3464138813"
          onClick={() => window.gtag?.("event", "phone_click", { event_category: "contact", event_label: "repair_case" })}
          className="flex items-center gap-2 bg-[#1D4ED8] text-white px-5 py-3 rounded-lg font-bold"
        >
          <Phone size={17} /> (346) 413-8813
        </a>
        <a href="/book/" className="border border-[#1D4ED8] text-[#1D4ED8] px-5 py-3 rounded-lg font-bold">
          Book online
        </a>
      </div>
    </div>
  );
}
