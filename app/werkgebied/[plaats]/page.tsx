import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import styles from "@/components/Subpage.module.css";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import { getLocation, locationSlugs } from "@/lib/data/locations";
import { services, vakmanLabel } from "@/lib/data/services";
import { localBusiness, breadcrumbSchema, faqSchema } from "@/lib/structured-data";

export async function generateStaticParams() {
  return locationSlugs.map((slug) => ({ plaats: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ plaats: string }> }): Promise<Metadata> {
  const { plaats } = await params;
  const location = getLocation(plaats);
  if (!location) return {};
  const title = `Loodgieter & dakdekker ${location.name} | SMIT Installatie Techniek`;
  const description = `Loodgieter, dakdekker of cv-monteur in ${location.name} nodig? Kevin Smit uit Kortenhoef is snel ter plaatse. Dakwerk, zinkwerk, sanitair, CV en gas. Bel 06-29528454.`;
  return {
    title,
    description,
    alternates: { canonical: `https://www.smit-installatie-techniek.nl/werkgebied/${plaats}` },
    openGraph: { title, description, locale: "nl_NL", type: "website" },
  };
}

export default async function PlaatsPage({ params }: { params: Promise<{ plaats: string }> }) {
  const { plaats } = await params;
  const location = getLocation(plaats);
  if (!location) notFound();

  const faq = [
    { q: `In welke plaatsen rond ${location.name} is SMIT actief?`, a: `Naast ${location.name} werken we in heel Het Gooi en omgeving, waaronder Kortenhoef, Hilversum, Huizen, Naarden, Bussum en meer.` },
    { q: `Hoe snel is SMIT ter plaatse in ${location.name}?`, a: `Vanuit onze basis in Kortenhoef zijn we doorgaans dezelfde of volgende werkdag in ${location.name}. Bij spoed proberen we altijd zo snel mogelijk te komen.` },
    { q: "Zijn jullie gecertificeerd?", a: "Ja. We werken gecertificeerd voor gas-, CV- en installatiewerk en voldoen aan alle geldende normen." },
    { q: "Geven jullie garantie op het werk?", a: "Ja, we geven garantie op onze werkzaamheden. De exacte termijn bespreken we bij de offerte." },
  ];

  const jsonLd = [
    localBusiness,
    breadcrumbSchema([
      { name: "Werkgebied", url: "/werkgebied" },
      { name: location.name, url: `/werkgebied/${plaats}` },
    ]),
    faqSchema(faq),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="text-navy wrap-anywhere">
        {/* Hero */}
        <PageHero>
          <Breadcrumbs items={[{ label: "Werkgebied", href: "/werkgebied" }, { label: location.name }]} />
          <h1>
            Loodgieter, dakdekker en installateur in {location.name}
          </h1>
          <p>
            {location.description} SMIT Installatie Techniek is uw betrouwbare vakman in {location.name} voor dakwerk, zinkwerk, sanitair, CV-installatie en gasinstallatie.
          </p>
          <div className={styles.actions}>
            <Link href="/offerte">
              Offerte aanvragen →
            </Link>
            <a href="tel:0629528454">
              Bel direct: 06-29528454
            </a>
          </div>
        </PageHero>

        {/* Diensten in deze plaats */}
        <section className="py-12 lg:py-[clamp(52px,5vw,76px)] bg-[#f3f7fc] text-navy">
          <div className="site-container">
            <h2 className="text-[clamp(1.7rem,2.7vw,2.5rem)] font-bold leading-[1.13] tracking-[-0.04em] text-balance mb-5">
              Onze diensten in {location.name}
            </h2>
            <p className="text-slate-600 mb-8 max-w-[70ch]">
              SMIT Installatie Techniek voert de volgende werkzaamheden uit in {location.name} en directe omgeving:
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${s.slug}/${plaats}`}
                  className="group flex flex-col rounded-[20px] border border-[#dce5f0] bg-white p-5 sm:p-7 shadow-[0_8px_32px_#123c7209] hover:border-blue-300 hover:shadow-lg motion-safe:transition motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  <div className="size-12 flex items-center justify-center text-2xl bg-blue-50 rounded-xl shrink-0 mb-5">
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-[1.35rem] leading-tight tracking-tight mb-3 group-hover:text-[#155dc4]">
                    {vakmanLabel(s.vakman)} in {location.name}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-[15px]">{s.intro}</p>
                  <span className="mt-auto pt-5 inline-flex items-center gap-2 text-sm text-[#155dc4] font-semibold">
                    Meer informatie
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Waarom SMIT */}
        <section className="bg-navy text-white py-14 sm:py-16">
          <div className="site-container">
            <h2 className="text-[clamp(1.7rem,2.7vw,2.5rem)] font-bold leading-[1.13] tracking-[-0.04em] text-balance mb-5 max-w-[32ch]">Waarom SMIT Installatie Techniek in {location.name}?</h2>
            <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {[
                { title: "Snel ter plaatse", body: `Vanuit Kortenhoef zijn we snel in ${location.name}.` },
                { title: "Eerlijke prijzen", body: "Vaste offerte vooraf. Geen verrassingen achteraf." },
                { title: "Gecertificeerd", body: "Gecertificeerd voor gas, CV en installatiewerk." },
                { title: "Netjes & betrouwbaar", body: "We laten de werkplek altijd netjes achter." },
              ].map((item) => (
                <div key={item.title} className="border-t-2 border-blue-400 pt-5">
                  <h3 className="font-bold mb-2 text-lg leading-tight">{item.title}</h3>
                  <p className="text-blue-100 leading-relaxed text-[15px]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQ items={faq} title={`Vragen over onze diensten in ${location.name}`} />

        {/* Andere plaatsen */}
        <section className={styles.more}>
          <div className="site-container">
            <h2>Ook actief in</h2>
            <div className={styles.links}>
              {[...services.map((s) => ({ href: `/${s.slug}/${plaats}`, label: `${vakmanLabel(s.vakman)} ${location.name}` })),
                { href: "/werkgebied", label: "← Alle werkgebieden" }].map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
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
