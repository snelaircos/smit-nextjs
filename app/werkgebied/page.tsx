import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import { locations } from "@/lib/data/locations";
import { services } from "@/lib/data/services";
import { localBusiness, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Werkgebied | SMIT Installatie Techniek – Installateur Het Gooi en omgeving",
  description:
    "SMIT Installatie Techniek is actief als installateur in Het Gooi en omgeving. Bekijk alle plaatsen waar wij actief zijn voor dakwerk, sanitair, CV en meer.",
  alternates: { canonical: "https://www.smit-installatie-techniek.nl/werkgebied" },
  openGraph: { title: "Werkgebied SMIT Installatie Techniek", description: "Actief in heel Het Gooi en omgeving.", locale: "nl_NL", type: "website" },
};

export default function WerkgebiedPage() {
  const jsonLd = [localBusiness, breadcrumbSchema([{ name: "Werkgebied", url: "/werkgebied" }])];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="text-navy wrap-anywhere">
        <PageHero>
          <Breadcrumbs items={[{ label: "Werkgebied" }]} />
          <h1>
            Werkgebied — Het Gooi en omgeving
          </h1>
          <p>
            Vanuit onze basis in Kortenhoef bedienen wij een ruime regio in Noord-Holland en Utrecht. We zijn actief in alle onderstaande plaatsen voor dakwerk, zinkwerk, sanitair, CV-installatie en gasinstallatie.
          </p>
        </PageHero>

        <section className="py-12 lg:py-[clamp(52px,5vw,76px)] bg-[#f3f7fc] text-navy">
          <div className="site-container">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {locations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/werkgebied/${loc.slug}`}
                  className="group flex flex-col rounded-[20px] border border-[#dce5f0] bg-white p-5 sm:p-7 shadow-[0_8px_32px_#123c7209] hover:border-blue-300 hover:shadow-lg motion-safe:transition motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-bold text-[1.35rem] leading-tight tracking-tight mb-3 group-hover:text-[#155dc4]">
                      {loc.name}
                      {loc.isHQ && (
                        <span className="inline-block ml-2 text-[10px] bg-[#155dc4] text-white px-2 py-1 rounded-full font-semibold uppercase tracking-wide align-middle">
                          Thuisbasis
                        </span>
                      )}
                    </h2>
                    <svg className="size-5 shrink-0 text-brand-blue mt-1 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-[15px]">{loc.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto pt-5">
                    {services.slice(0, 4).map((s) => (
                      <span
                        key={s.slug}
                        className="text-xs bg-[#f3f7fc] text-[#38506e] rounded-md py-1 px-2 font-medium"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-[#165ab9] to-navy text-center text-white py-14 sm:py-20">
          <div className="site-container max-w-[640px]">
            <h2 className="text-[clamp(1.7rem,2.7vw,2.5rem)] font-bold leading-[1.13] tracking-[-0.04em] text-balance mb-5">Staat uw woonplaats er niet bij?</h2>
            <p className="text-blue-100 mb-7">
              Neem gerust contact op. We kijken altijd of we u kunnen helpen, ook buiten ons standaard werkgebied.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[#1d6fe8] text-white font-semibold px-6 py-3.5 rounded-lg hover:bg-blue-600 transition-colors text-sm">
              Neem contact op →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
