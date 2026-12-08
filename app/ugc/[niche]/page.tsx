import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { NICHE_PAGES, getNichePage } from "@/data/niche-pages";
import { BRAND_NAME } from "@/lib/config";
import { breadcrumbLd, faqLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return NICHE_PAGES.map((p) => ({ niche: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/ugc/[niche]">): Promise<Metadata> {
  const { niche } = await params;
  const page = getNichePage(niche);
  if (!page) return {};
  const path = `/ugc/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: { title: page.title, description: page.description, url: path },
  };
}

export default async function NichePageRoute({
  params,
}: PageProps<"/ugc/[niche]">) {
  const { niche } = await params;
  const page = getNichePage(niche);
  if (!page) notFound();

  return (
    <div className="min-h-screen bg-bone text-ink">
      <JsonLd data={faqLd(page.faqs)} />
      <JsonLd
        data={breadcrumbLd([
          { name: BRAND_NAME, path: "/" },
          { name: page.niche, path: `/ugc/${page.slug}` },
        ])}
      />
      <header className="border-b border-line bg-bone">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-display text-2xl">
            {BRAND_NAME}
          </Link>
          <Link
            href={`/?niche=${page.slug}#eslesme`}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent"
          >
            Brief Başlat
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <main id="icerik" className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-14">
        <section className="space-y-5 max-w-2xl">
          <p className="text-sm font-medium text-muted">{page.niche}</p>
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] tracking-[-0.02em]">
            {page.h1}
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">{page.intro}</p>
          <Link
            href={`/?niche=${page.slug}#eslesme`}
            className="min-h-[52px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent active:scale-[0.98] transition-all"
          >
            Uygun üreticileri gör
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        <section aria-label="Nasıl çalışır" className="space-y-4">
          <h2 className="font-display text-3xl">Nasıl eşleştiriyoruz?</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {page.points.map((point) => (
              <li key={point} className="rounded-2xl border border-line bg-paper p-5 text-sm text-muted leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Sık sorulanlar" className="space-y-4">
          <h2 className="font-display text-3xl">Sık sorulanlar</h2>
          <dl className="divide-y divide-line border-t border-b border-line">
            {page.faqs.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-1.5 text-sm text-muted leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-3xl bg-ink text-bone p-8 sm:p-12 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl">Brief&apos;inizi bırakın, üreticiyi bulalım.</h2>
          <Link
            href={`/?niche=${page.slug}#eslesme`}
            className="min-h-[52px] inline-flex items-center gap-2 px-7 py-3 rounded-full bg-bone text-ink text-sm font-semibold hover:bg-white"
          >
            Brief Başlat
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
    </div>
  );
}
