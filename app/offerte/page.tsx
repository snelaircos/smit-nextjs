import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import styles from "@/components/Subpage.module.css";
import Breadcrumbs from "@/components/Breadcrumbs";
import OfferteForm from "@/components/OfferteForm";
import { services } from "@/lib/data/services";
import { localBusiness, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Offerte aanvragen | SMIT Installatie Techniek",
  description: "Vraag vrijblijvend een offerte aan bij SMIT Installatie Techniek. Dakwerk, zinkwerk, sanitair, CV-installatie en gasinstallatie. Reactie binnen 1 werkdag.",
  alternates: { canonical: "https://www.smit-installatie-techniek.nl/offerte" },
};

const trustPoints = [
  "Vrijblijvend en kosteloos",
  "Reactie binnen 1 werkdag",
  "Vaste, transparante prijzen",
  "Geen verborgen kosten",
  "Gecertificeerde vakmannen",
  "Netjes achtergelaten",
];

export default function OffertePage() {
  const jsonLd = [localBusiness, breadcrumbSchema([{ name: "Offerte aanvragen", url: "/offerte" }])];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="text-navy wrap-anywhere">
        <PageHero>
          <Breadcrumbs items={[{ label: "Offerte aanvragen" }]} />
          <h1>
            Vrijblijvende offerte aanvragen
          </h1>
          <p>
            Vul het formulier in en Kevin neemt zo snel mogelijk contact op — meestal binnen één werkdag. Geen verplichtingen, geen verborgen kosten.
          </p>
        </PageHero>

        <section className="py-12 lg:py-[clamp(52px,5vw,76px)] bg-[#f3f7fc] text-navy">
          <div className="site-container">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-[6%] items-start">
              {/* Links: uitleg */}
              <div>
                <h2 className="text-[clamp(1.7rem,2.7vw,2.5rem)] font-bold leading-[1.13] tracking-[-0.04em] text-balance mb-5">Hoe werkt het?</h2>
                <ol className="grid gap-6 mb-10">
                  {[
                    { n: "1", title: "Vul het formulier in", body: "Beschrijf kort wat er gedaan moet worden en laat uw contactgegevens achter." },
                    { n: "2", title: "Kevin neemt contact op", body: "Binnen één werkdag belt Kevin u terug voor een eerste gesprek of om een afspraak te plannen." },
                    { n: "3", title: "Vrijblijvende offerte", body: "U ontvangt een heldere offerte met vaste prijs. Geen verrassingen achteraf." },
                    { n: "4", title: "Vakkundig uitgevoerd", body: "Na akkoord plannen we de werkzaamheden in en voeren we die netjes uit." },
                  ].map((step) => (
                    <li key={step.n} className="flex gap-4">
                      <div className="grid place-items-center shrink-0 size-9 bg-blue-100 rounded-full text-sm text-[#155dc4] font-bold">
                        {step.n}
                      </div>
                      <div>
                        <p className="font-semibold text-lg leading-tight">{step.title}</p>
                        <p className="text-slate-600 mt-1 leading-relaxed">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <h3 className="text-[clamp(1.4rem,2vw,1.875rem)] font-bold leading-tight tracking-tight text-navy mb-4 text-balance">Waarom kiezen voor SMIT?</h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {trustPoints.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-[15px] text-slate-700">
                      <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="bg-gradient-to-br from-[#1d4478] to-navy text-white p-6 sm:p-8 rounded-[20px] mt-8">
                  <p className="text-blue-100 mb-1">Liever direct bellen?</p>
                  <a href="tel:0629528454" className="text-2xl font-bold tracking-tight hover:underline underline-offset-4">
                    06 - 29528454
                  </a>
                </div>
              </div>

              {/* Rechts: formulier */}
              <div className="rounded-[20px] border border-[#dce5f0] bg-white p-5 sm:p-7 shadow-[0_8px_32px_#123c7209] max-lg:row-start-1">
                <h2 className="text-[clamp(1.4rem,2vw,1.875rem)] font-bold leading-tight tracking-tight text-navy mb-4 text-balance">Uw aanvraag</h2>
                <OfferteForm />
              </div>
            </div>
          </div>
        </section>

        {/* Offerte per dienst */}
        <section className={styles.more}>
          <div className="site-container">
            <h2>Offerte per vakgebied</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-7">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/offerte/${s.slug}`}
                  className="group flex items-start gap-4 rounded-2xl border border-[#dce5f0] p-5 hover:border-blue-300 hover:shadow-lg motion-safe:transition motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  <span className="size-12 flex items-center justify-center text-2xl bg-blue-50 rounded-xl shrink-0">{s.icon}</span>
                  <div>
                    <p className="font-bold group-hover:text-[#155dc4]">
                      Offerte {s.name.toLowerCase()}
                    </p>
                    <p className="text-sm text-slate-600 mt-1">{s.tagline}</p>
                  </div>
                  <svg className="w-4 h-4 text-gray-300 ml-auto group-hover:text-[#1d6fe8] transition-colors shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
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
