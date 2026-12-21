import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { questionBySlug, questions } from "@/data/questions";
import { fitTitle, pageMeta, webPageLd } from "@/lib/seo";
import { Breadcrumbs, Byline, JsonLd } from "@/components/Boxes";
import { SITE } from "@/lib/links";

export const dynamicParams = false;
export function generateStaticParams() {
  return questions.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const q = questionBySlug.get(slug);
  if (!q) return {};
  return pageMeta({ title: fitTitle(q.title, q.h1), description: q.description, path: `/${slug}` });
}

/** "text [label](/path) text" to text and links */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <Link key={i} href={m[2]}>
            {m[1]}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}

export default async function Question({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = questionBySlug.get(slug);
  if (!q) notFound();
  const path = `/${q.slug}`;
  const title = fitTitle(q.title, q.h1);
  const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

  return (
    <>
      <JsonLd
        data={webPageLd({
          type: ["WebPage", "FAQPage"],
          path,
          name: title,
          description: q.description,
          published: q.published,
          modified: q.updated,
          authored: true,
          extra: {
            mainEntity: q.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        })}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${SITE.url}${path}#article`,
          headline: q.h1,
          description: q.description,
          inLanguage: "en",
          datePublished: `${q.published}T00:00:00+00:00`,
          dateModified: `${q.updated}T00:00:00+00:00`,
          mainEntityOfPage: { "@id": `${SITE.url}${path}#webpage` },
          author: { "@id": `${SITE.url}/authors#kylian-dev` },
          publisher: { "@id": `${SITE.url}/#organization` },
        }}
      />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path={path} items={[{ name: q.h1 }]} />
          <header className="page-head">
            <h1>{q.h1}</h1>
            <p>{q.intro}</p>
            <Byline updated={q.updated} />
          </header>
        </div>
      </div>
      <div className="wrap page prose">
        <aside className="dest-around" aria-label="The answer">
          <p>
            <b>{plain(q.answer)}</b>
          </p>
          <ul>
            {q.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </aside>

        {q.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </section>
        ))}

        <section>
          <h2>Getting there</h2>
          <ul className="ticks">
            {q.go.map((g) => (
              <li key={g.href}>
                <Link href={g.href}>{g.label}</Link>: {g.text}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Questions</h2>
          {q.faq.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
