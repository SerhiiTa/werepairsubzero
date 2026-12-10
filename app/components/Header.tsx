"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ChevronDown, MapPin } from "lucide-react";
import { AREA_GROUPS } from "../lib/areas";

const links = [
  { href: "/#home", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#why-us", label: "Why Us" },
  { href: "/#contact", label: "Contact" },
];


export default function Header() {
  const [open, setOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  // Swipe up to close the mobile menu. Only counts when the touch began with the
  // menu scrolled to its end, so scrolling a long list never closes it by accident.
  const swipe = useRef<{ x: number; y: number; atEnd: boolean } | null>(null);
  const onMenuTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const t = e.touches[0];
    swipe.current = { x: t.clientX, y: t.clientY, atEnd: el.scrollTop + el.clientHeight >= el.scrollHeight - 2 };
  };
  const onMenuTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start || !start.atEnd) return;
    const t = e.changedTouches[0];
    const dy = t.clientY - start.y;
    const dx = t.clientX - start.x;
    if (dy < -60 && Math.abs(dx) < Math.abs(dy)) setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#ffffff] border-b border-slate-100 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="/" className="shrink-0">
          <img src="/logo.png" alt="WeRepairSubZero" className="h-16 md:h-36 w-auto" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#1E293B]">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#1D4ED8] transition-colors">
              {l.label}
            </a>
          ))}

          {/* Service Areas dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setAreasOpen(true)}
            onMouseLeave={() => setAreasOpen(false)}
          >
            <button className="flex items-center gap-1 hover:text-[#1D4ED8] transition-colors">
              Service Areas
              <ChevronDown size={13} className={`transition-transform duration-200 ${areasOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {areasOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="bg-white rounded-xl shadow-lg border border-slate-100 p-4 w-[370px] lg:w-[640px] max-w-[94vw] grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4"
                >
                  {AREA_GROUPS.map((g) => (
                    <div key={g.title}>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-2">{g.title}</p>
                      {g.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          className="flex items-center gap-2 py-1.5 text-sm text-[#1E293B] hover:text-[#1D4ED8] transition-colors"
                        >
                          <MapPin size={12} className="text-[#1D4ED8] shrink-0" />
                          {l.label}
                        </a>
                      ))}
                    </div>
                  ))}
                </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <motion.a
            href="tel:3464138813"
            onClick={() => window.gtag?.("event", "phone_click", { event_category: "contact", event_label: "header" })}
            className="hidden sm:flex items-center gap-2 bg-[#1D4ED8] text-white px-4 py-2 rounded-lg text-sm font-bold shrink-0"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Phone size={15} />
            (346) 413-8813
          </motion.a>

          <button
            className="md:hidden p-2 text-[#1E293B]"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-slate-100 bg-white max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain"
            onTouchStart={onMenuTouchStart}
            onTouchEnd={onMenuTouchEnd}
          >
            <nav className="flex flex-col px-4 py-4 gap-4 text-sm font-medium">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-[#1E293B] hover:text-[#1D4ED8] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}

              {/* Mobile Service Areas toggle */}
              <div>
                <button
                  onClick={() => setAreasOpen(!areasOpen)}
                  className="flex items-center gap-1 text-[#1E293B] hover:text-[#1D4ED8] transition-colors w-full"
                >
                  Service Areas
                  <ChevronDown size={13} className={`transition-transform duration-200 ml-1 ${areasOpen ? "rotate-180" : ""}`} />
                </button>
                {areasOpen && (
                  <div className="mt-2 ml-2 flex flex-col gap-4">
                    {AREA_GROUPS.map((g) => (
                      <div key={g.title} className="flex flex-col gap-2">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{g.title}</p>
                        {g.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            className="flex items-center gap-2 text-slate-600 hover:text-[#1D4ED8] transition-colors"
                            onClick={() => setOpen(false)}
                          >
                            <MapPin size={12} className="text-[#1D4ED8]" />
                            {l.label}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="tel:3464138813"
                onClick={() => window.gtag?.("event", "phone_click", { event_category: "contact", event_label: "header" })}
                className="flex items-center gap-2 bg-[#1D4ED8] text-white px-4 py-2.5 rounded-lg font-bold w-fit"
              >
                <Phone size={15} />
                (346) 413-8813
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex flex-col items-center gap-1 pt-1 pb-2 text-xs text-slate-400"
              >
                <span className="block h-1 w-10 rounded-full bg-slate-300" />
                Swipe up or tap to close
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
