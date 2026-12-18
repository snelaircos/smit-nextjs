import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import styles from "@/components/Subpage.module.css";
import Breadcrumbs from "@/components/Breadcrumbs";
import { services, vakmanLabel } from "@/lib/data/services";
import { localBusiness, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Diensten: loodgieter, dakdekker, CV en gas | SMIT",
  description:
    "Alle diensten van SMIT Installatie Techniek in 't Gooi: dakwerk, zinkwerk, loodgieter en sanitair, CV-installatie, gasinstallatie en installatietechniek. Bel 06-29528454.",
  alternates: { canonical: "https://www.smit-installatie-techniek.nl/diensten" },
};

const perPlaats = [
  { href: "/sanitair/hilversum", label: "Loodgieter Hilversum" },
  { href: "/dakwerk/hilversum", label: "Dakdekker Hilversum" },
  { href: "/sanitair/huizen", label: "Loodgieter Huizen" },
  { href: "/sanitair/bussum", label: "Loodgieter Bussum" },
  { href: "/dakwerk/bussum", label: "Dakdekker Bussum" },
  { href: "/sanitair/baarn", label: "Loodgieter Baarn" },
  { href: "/sanitair/weesp", label: "Loodgieter Weesp" },
  { href: "/sanitair/naarden", label: "Loodgieter Naarden" },
  { href: "/cv-installatie/hilversum", label: "CV-monteur Hilversum" },
  { href: "/sanitair/kortenhoef", label: "Loodgieter Kortenhoef" },
  { href: "/dakwerk/kortenhoef", label: "Dakdekker Kortenhoef" },
  { href: "/zinkwerk/kortenhoef", label: "Zinkwerk Kortenhoef" },
];

export default function DienstenPage() {
  const jsonLd = [localBusiness, breadcrumbSchema([{ name: "Diensten", url: "/diensten" }])];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="text-navy wrap-anywhere">
        <PageHero>
          <Breadcrumbs items={[{ label: "Diensten" }]} />
          <h1>
            Onze diensten in &apos;t Gooi en omgeving
          </h1>
          <p>
            Loodgieter, dakdekker, zinkwerker, cv-monteur en gasinstallateur in één: Kevin Smit uit Kortenhoef
            voert al het werk zelf uit. Kies hieronder de dienst die u nodig heeft, of bel direct 06-29528454.
          </p>
        </PageHero>

        <section className="py-12 lg:py-[clamp(52px,5vw,76px)] bg-[#f3f7fc] text-navy">
          <div className="site-container">
            <div className="grid lg:grid-cols-2 gap-6">
              {services.map((s) => (
                <article key={s.slug} className="rounded-[20px] border border-[#dce5f0] bg-white p-5 sm:p-7 shadow-[0_8px_32px_#123c7209] flex flex-col hover:border-blue-300 motion-safe:transition-colors">
                  <div className="flex items-start gap-3 mb-5">
                    <div className="size-12 flex items-center justify-center text-2xl bg-blue-50 rounded-xl shrink-0">{s.icon}</div>
                    <div>
                      <h2 className="text-2xl font-bold tracking-tight">
                        <Link href={`/${s.slug}`} className="hover:text-[#1d6fe8] transition-colors">{s.name}</Link>
                      </h2>
                      <p className="text-slate-600 text-sm mt-1">{vakmanLabel(s.vakman)} · {s.tagline}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-5">{s.intro}</p>
                  <ul className="grid sm:grid-cols-2 gap-3 mb-7 border-t border-slate-200 pt-5">
                    {s.werkzaamheden.slice(0, 6).map((w) => (
                      <li key={w} className="flex items-start gap-2 text-sm text-gray-700">
                        <svg className="w-4 h-4 text-[#1d6fe8] mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {w}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto grid sm:flex sm:flex-wrap gap-3">
                    <Link href={`/${s.slug}`} className="inline-flex min-h-12 items-center justify-center rounded-[9px] bg-[#1966da] hover:bg-[#0c55bd] px-5 py-3 text-white font-semibold text-sm motion-safe:transition-colors">
                      Meer over {s.name.toLowerCase()} →
                    </Link>
                    <Link href={`/offerte/${s.slug}`} className="inline-flex min-h-12 items-center justify-center rounded-[9px] border border-slate-300 px-4 py-3 text-sm font-semibold hover:bg-blue-50">
                      Offerte aanvragen
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.more}>
          <div className="site-container">
            <h2 className="text-[clamp(1.7rem,2.7vw,2.5rem)] font-bold leading-[1.13] tracking-[-0.04em] text-balance mb-5">Loodgieter, dakdekker en cv-monteur per plaats</h2>
            <p className="text-slate-600 mb-6 max-w-[70ch]">
              Vanuit Kortenhoef is Kevin snel ter plaatse in heel &apos;t Gooi. Bekijk de pagina van uw woonplaats of het{" "}
              <Link href="/werkgebied" className="inline-flex items-center gap-2 font-semibold text-[#155dc4] hover:underline underline-offset-4">volledige werkgebied</Link>.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {perPlaats.map((l) => (
                <Link key={l.href} href={l.href} className="flex items-center justify-between gap-2 min-h-12 bg-white border border-[#dce5f0] rounded-[10px] px-3 sm:px-4 py-3 text-sm font-semibold text-[#243f63] hover:bg-navy hover:text-white motion-safe:transition-colors after:size-1.5 after:rotate-45 after:border-t-2 after:border-r-2 after:shrink-0">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
