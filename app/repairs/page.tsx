import Header from "../components/Header";
import Footer from "../components/Footer";
import CaseCTA from "../components/CaseCTA";
import { CASES, casePath, casePhoto } from "../lib/cases";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata(
  "/repairs/",
  "Sub-Zero Repair Cases in Houston | WeRepairSubZero",
  "Real Sub-Zero repairs in the Houston area: the complaint, what we tested, what we replaced and the result, with photos."
);

export default function RepairsPage() {
  return (
    <>
      <Header />
      <main className="bg-white px-4 sm:px-6 pt-32 pb-20">
        <div className="max-w-[760px] mx-auto text-slate-600 text-[15px] leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-black text-[#1E293B] mb-2">Sub-Zero Repair Cases</h1>
          <p className="mb-8">Real repairs in the Houston area: the complaint, what we tested, what we replaced and the result.</p>
          <ul className="space-y-4">
            {CASES.map((c) => (
              <li key={c.slug}>
                <a href={casePath(c.slug)} className="flex gap-4 rounded-2xl border border-slate-200 p-4 hover:border-[#1D4ED8] transition-colors">
                  <img src={casePhoto(c.slug, c.cover.file)} alt={c.cover.alt} width={96} height={128} className="w-24 h-32 object-cover rounded-lg flex-shrink-0" />
                  <span>
                    <span className="block font-black text-[#1E293B] mb-1">{c.title}</span>
                    <span className="block text-sm">{c.facts[0].value} · {c.facts[1].value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <CaseCTA />
        </div>
      </main>
      <Footer />
    </>
  );
}
