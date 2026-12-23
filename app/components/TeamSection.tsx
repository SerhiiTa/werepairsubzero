import { TEAM, specialistForCity } from "../lib/team";

const CARD = "rounded-xl border border-slate-200 bg-white p-5";

// Full team on the home and About pages, or one specialist on a city page.
export default function TeamSection({ city, id }: { city?: string; id?: string }) {
  if (city) {
    const t = specialistForCity(city);
    if (!t) return null;
    return (
      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-[860px] mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1E293B] mb-4">Who repairs Sub-Zero in {city}</h2>
          <div className={CARD}>
            <p className="font-bold text-[#1E293B] text-lg">{t.name}, independent Sub-Zero repair specialist</p>
            <p className="text-slate-600 mt-2 leading-relaxed">
              {t.name} covers {t.areas.join(", ")}. When you request a visit in {city}, the specialist who works in your
              part of town takes the job, so he diagnoses your unit and does the repair himself. The $120 diagnostic is
              applied toward the work, and repairs carry a 90-day labor and 1-year parts warranty.
            </p>
            <p className="text-sm mt-3">
              <a href="/about/#team" className="text-[#1D4ED8] underline">Meet the whole team and see who covers your area</a>
            </p>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id={id ?? "team"} className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-[1000px] mx-auto">
        <p className="text-[#1D4ED8] font-bold tracking-widest text-xs uppercase mb-3">OUR SPECIALISTS</p>
        <h2 className="text-2xl sm:text-3xl font-black text-[#1E293B] mb-4">
          A team of independent Sub-Zero specialists, each working in your part of Houston
        </h2>
        <p className="text-slate-600 leading-relaxed mb-8 max-w-[760px]">
          We repair Sub-Zero refrigerators and nothing else. We are not a call center: we are a group of independent
          specialists, and each one covers his own part of the Houston area. Request a visit and the specialist who works
          near you takes the job, so he arrives sooner and knows the neighborhoods and the kitchens in them.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TEAM.map((t) => (
            <div key={t.id} className={CARD}>
              <p className="font-bold text-[#1E293B] text-lg">{t.name}</p>
              <p className="text-sm text-slate-400 mb-2">{t.region}</p>
              <p className="text-slate-600 text-sm leading-relaxed">Covers: {t.areas.join(", ")}.</p>
            </div>
          ))}
        </div>
        <p className="text-slate-600 text-sm mt-6">
          Every specialist is independent, individually insured and EPA 608 certified. To set up a visit,{" "}
          <a href="/book/" className="text-[#1D4ED8] underline">book online</a> or call{" "}
          <a href="tel:3464138813" className="text-[#1D4ED8] underline">(346) 413-8813</a>.
        </p>
      </div>
    </section>
  );
}
