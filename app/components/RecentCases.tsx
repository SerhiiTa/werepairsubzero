import { CASES, casePath } from "../lib/cases";

// Links real repair articles from other pages so visitors and search engines find them.
export default function RecentCases() {
  if (!CASES.length) return null;
  return (
    <section className="bg-white py-16 px-4 sm:px-6">
      <div className="max-w-[860px] mx-auto">
        <h2 className="text-2xl sm:text-3xl font-black text-[#1E293B] mb-6">Recent Sub-Zero repair cases</h2>
        <ul className="space-y-4">
          {CASES.slice(0, 3).map((c) => (
            <li key={c.slug} className="rounded-xl border border-slate-200 p-5">
              <a href={casePath(c.slug)} className="font-bold text-[#1D4ED8] underline">{c.title}</a>
              <p className="text-slate-600 text-sm mt-1">{c.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm">
          <a href="/repairs/" className="text-[#1D4ED8] underline">All repair cases</a>
        </p>
      </div>
    </section>
  );
}
