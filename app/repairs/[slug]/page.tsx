import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import CaseCTA from "../../components/CaseCTA";
import { CASES, CaseBlock, CasePhoto, casePath, casePhoto, casePhotos } from "../../lib/cases";
import { BUSINESS_ID, SITE_URL, pageMetadata } from "../../lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => CASES.map((c) => ({ slug: c.slug }));

const find = (slug: string) => CASES.find((c) => c.slug === slug);

export function generateMetadata({ params }: { params: { slug: string } }) {
  const c = find(params.slug);
  if (!c) return {};
  return pageMetadata(casePath(c.slug), c.metaTitle, c.description, {
    url: `${SITE_URL}${casePhoto(c.slug, c.cover.file)}`,
    alt: c.cover.alt,
  });
}

// Turns "[label](href)" inside a string into links.
function rich(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    const external = m[2].startsWith("http");
    return (
      <a key={i} href={m[2]} className="text-[#1D4ED8] underline" {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {m[1]}
      </a>
    );
  });
}

function Photo({ slug, photo, cover = false }: { slug: string; photo: CasePhoto; cover?: boolean }) {
  return (
    <figure className="my-6">
      <img
        src={casePhoto(slug, photo.file)}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={cover ? "eager" : "lazy"}
        className={`rounded-xl h-auto ${cover ? "w-full max-w-[380px] mx-auto" : photo.height > photo.width ? "w-full max-w-[440px] mx-auto" : "w-full"}`}
      />
      <figcaption className="text-sm text-slate-400 mt-2 text-center">{photo.caption}</figcaption>
    </figure>
  );
}

function Block({ slug, block }: { slug: string; block: CaseBlock }) {
  if ("p" in block) return <p>{rich(block.p)}</p>;
  if ("h3" in block) return <h3>{block.h3}</h3>;
  if ("list" in block) return <ul>{block.list.map((i) => <li key={i}>{rich(i)}</li>)}</ul>;
  if ("steps" in block) return <ol>{block.steps.map((i) => <li key={i}>{rich(i)}</li>)}</ol>;
  if ("photo" in block) return <Photo slug={slug} photo={block.photo} />;
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-[#1E293B]">
          <tr>{block.table.head.map((h) => <th key={h} className="px-3 py-2 font-bold align-top">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {block.table.rows.map((r) => (
            <tr key={r[0]}>{r.map((cell, i) => <td key={i} className="px-3 py-2 align-top">{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const longDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = find(params.slug);
  if (!c) notFound();
  const url = `${SITE_URL}${casePath(c.slug)}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: c.title,
      description: c.description,
      url,
      mainEntityOfPage: url,
      datePublished: c.published,
      dateModified: c.updated ?? c.published,
      image: casePhotos(c).map((p) => `${SITE_URL}${casePhoto(c.slug, p.file)}`),
      author: { "@id": BUSINESS_ID },
      publisher: { "@id": BUSINESS_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Repair Cases", item: `${SITE_URL}/repairs/` },
        { "@type": "ListItem", position: 3, name: c.metaTitle, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="bg-white px-4 sm:px-6 pt-32 pb-20">
        <article className="max-w-[760px] mx-auto text-slate-600 text-[16px] leading-relaxed [&_h2]:text-xl [&_h2]:font-black [&_h2]:text-[#1E293B] [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:scroll-mt-28 [&_h3]:font-bold [&_h3]:text-[#1E293B] [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-3 [&_li]:mb-1.5">
          <nav aria-label="Breadcrumb" className="text-sm mb-3">
            <a href="/" className="text-[#1D4ED8] underline">Home</a>
            <span className="mx-2">›</span>
            <a href="/repairs/" className="text-[#1D4ED8] underline">Repair Cases</a>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1E293B] mb-2">{c.title}</h1>
          <p className="text-sm text-slate-400">Published {longDate(c.published)}</p>

          <div className="mt-5">{c.intro.map((p) => <p key={p}>{rich(p)}</p>)}</div>

          <dl className="mt-6 rounded-2xl border border-slate-200 divide-y divide-slate-200 text-[15px]">
            {c.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-2.5">
                <dt className="font-bold text-[#1E293B]">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <Photo slug={c.slug} photo={c.cover} cover />

          <nav aria-label="Contents" className="rounded-2xl bg-slate-50 px-5 py-4 text-[15px]">
            <p className="font-bold text-[#1E293B]">In this article</p>
            <ol>
              {c.sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="text-[#1D4ED8] underline">{s.heading}</a></li>
              ))}
            </ol>
          </nav>

          {c.sections.map((s) => (
            <section key={s.id}>
              <h2 id={s.id}>{s.heading}</h2>
              {s.blocks.map((b, i) => <Block key={i} slug={c.slug} block={b} />)}
            </section>
          ))}

          <CaseCTA />
        </article>
      </main>
      <Footer />
    </>
  );
}
