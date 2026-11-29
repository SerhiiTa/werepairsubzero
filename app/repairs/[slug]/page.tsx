import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import CaseCTA from "../../components/CaseCTA";
import { CASES, CasePhoto, casePath, casePhoto } from "../../lib/cases";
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

function Photo({ slug, photo, cover = false }: { slug: string; photo: CasePhoto; cover?: boolean }) {
  return (
    <figure className="my-6">
      <img
        src={casePhoto(slug, photo.file)}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={cover ? "eager" : "lazy"}
        className={`rounded-xl h-auto ${cover ? "w-full max-w-[380px] mx-auto" : "w-full"}`}
      />
      <figcaption className="text-sm text-slate-400 mt-2 text-center">{photo.caption}</figcaption>
    </figure>
  );
}

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = find(params.slug);
  if (!c) notFound();
  const url = `${SITE_URL}${casePath(c.slug)}`;
  const photos = [c.cover, ...c.sections.flatMap((s) => s.photos ?? [])];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: c.metaTitle,
      description: c.description,
      url,
      mainEntityOfPage: url,
      datePublished: c.published,
      image: photos.map((p) => `${SITE_URL}${casePhoto(c.slug, p.file)}`),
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
  const published = new Date(`${c.published}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="bg-white px-4 sm:px-6 pt-32 pb-20">
        <article className="max-w-[760px] mx-auto text-slate-600 text-[15px] leading-relaxed [&_h2]:text-lg [&_h2]:font-black [&_h2]:text-[#1E293B] [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_li]:mb-1.5">
          <p className="text-sm"><a href="/repairs/" className="text-[#1D4ED8] underline">Repair Cases</a></p>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1E293B] mb-2">{c.title}</h1>
          <p className="text-sm text-slate-400">Published {published}</p>

          <dl className="mt-6 rounded-2xl border border-slate-200 divide-y divide-slate-200">
            {c.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-2.5">
                <dt className="font-bold text-[#1E293B]">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <Photo slug={c.slug} photo={c.cover} cover />

          {c.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.list && <ul>{s.list.map((i) => <li key={i}>{i}</li>)}</ul>}
              {s.photos?.map((p) => <Photo key={p.file} slug={c.slug} photo={p} />)}
            </section>
          ))}

          <CaseCTA />
        </article>
      </main>
      <Footer />
    </>
  );
}
