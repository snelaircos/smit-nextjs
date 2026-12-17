import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import styles from "@/components/Subpage.module.css";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import OfferteForm from "@/components/OfferteForm";
import { getService, servicesSlugs, services, vakmanLabel } from "@/lib/data/services";
import { getLocation, locationSlugs, locations } from "@/lib/data/locations";
import { getComboContent } from "@/lib/data/combo-content";
import { getNearby } from "@/lib/data/nearby";

const cap = vakmanLabel;
import { breadcrumbSchema, faqSchema, serviceSchema, localBusiness } from "@/lib/structured-data";

export async function generateStaticParams() {
  const params: { dienst: string; plaats: string }[] = [];
  for (const dienst of servicesSlugs) {
    for (const plaats of locationSlugs) {
      params.push({ dienst, plaats });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ dienst: string; plaats: string }>;
}): Promise<Metadata> {
  const { dienst, plaats } = await params;
  const service = getService(dienst);
  const location = getLocation(plaats);
  if (!service || !location) return {};

  const combo = getComboContent(dienst, plaats);

  const vakman = cap(service.vakman);
  // Zoekterm ("loodgieter huizen") altijd vooraan in titel en omschrijving
  const title = combo?.metaTitle ?? `${vakman} ${location.name} | SMIT Installatie Techniek`;
  const description =
    combo?.metaDescription ??
    `${vakman} in ${location.name} nodig? Kevin Smit uit Kortenhoef is snel ter plaatse voor ${service.name.toLowerCase()}. Vrijblijvende offerte vooraf. Bel 06-29528454.`;

  return {
    title,
    description,
    alternates: { canonical: `https://www.smit-installatie-techniek.nl/${dienst}/${plaats}` },
    openGraph: { title, description, locale: "nl_NL", type: "website" },
  };
}

export default async function DienstPlaatsPage({
  params,
}: {
  params: Promise<{ dienst: string; plaats: string }>;
}) {
  const { dienst, plaats } = await params;
  const service = getService(dienst);
  const location = getLocation(plaats);
  if (!service || !location) notFound();

  const combo = getComboContent(dienst, plaats);
  const vakman = cap(service.vakman);
  const nearby = getNearby(plaats);

  const faqItems = combo
    ? combo.faq
    : [
        {
          q: `Werkt SMIT Installatie Techniek ook in ${location.name}?`,
          a: `Ja, we zijn actief in ${location.name} en directe omgeving. Vanuit onze basis in Kortenhoef zijn we snel ter plaatse.`,
        },
        {
          q: `Hoe snel kan een ${service.vakman} in ${location.name} langskomen?`,
          a: `Kevin Smit rijdt vanuit Kortenhoef en is meestal dezelfde of de volgende werkdag in ${location.name}. Bij een lekkage of storing belt u 06-29528454, dan hoort u direct wanneer hij er kan zijn.`,
        },
        ...service.faq.slice(0, 3),
      ];

  const jsonLd = [
    localBusiness,
    breadcrumbSchema([
      { name: service.name, url: `/${dienst}` },
      { name: location.name, url: `/${dienst}/${plaats}` },
    ]),
    faqSchema(faqItems),
    serviceSchema(
      combo?.h1 ?? `${service.name} ${location.name}`,
      combo?.lead ?? `Professioneel ${service.name.toLowerCase()} in ${location.name} door SMIT Installatie Techniek.`,
      `/${dienst}/${plaats}`,
      location.name
    ),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        {/* Hero */}
        <PageHero dienst={dienst}>
          <Breadcrumbs
            items={[
              { label: service.name, href: `/${dienst}` },
              { label: location.name },
            ]}
          />
          <h1>
            {combo?.h1 ?? `${vakman} in ${location.name}`}
          </h1>
          <p>
            {combo?.lead ?? `Op zoek naar een vakkundige ${service.vakman} in ${location.name}? SMIT Installatie Techniek levert professioneel ${service.name.toLowerCase()} in ${location.name} en de omliggende regio. ${location.extraContext ?? location.description}`}
          </p>
          <div className={styles.actions}>
            <a href={`/offerte/${dienst}`}>
              Offerte aanvragen →
            </a>
            <a href="tel:0629528454">
              Bel direct: 06-29528454
            </a>
          </div>
        </PageHero>

        {/* Main content + sidebar */}
        <section className={styles.content}>
          <div className="site-container">
            <div className={styles.columns}>
              <div className={styles.article}>

                {/* Intro */}
                <div>
                  {combo ? (
                    <>
                      <h2>
                        {combo.sections[0]?.h2 ?? `${service.name} in ${location.name} — vakkundig en betrouwbaar`}
                      </h2>
                      <p>{combo.intro}</p>
                    </>
                  ) : (
                    <>
                      <h2>
                        {vakman} in {location.name}: vakkundig en betrouwbaar
                      </h2>
                      <p>
                        {location.description} Bij SMIT Installatie Techniek kunt u rekenen op een ervaren {service.vakman} die het werk netjes uitvoert en u eerlijk adviseert. Geen gedoe, geen verborgen kosten — gewoon vakwerk.
                      </p>
                    </>
                  )}
                </div>

                {/* Content sections */}
                {combo
                  ? combo.sections.map((s, i) => (
                      i === 0 ? null : (
                        <div key={s.h2}>
                          <h2>{s.h2}</h2>
                          <p>{s.body}</p>
                        </div>
                      )
                    ))
                  : service.sections.slice(0, 4).map((s) => (
                      <div key={s.h2}>
                        <h2>{s.h2}</h2>
                        <p>{s.body}</p>
                      </div>
                    ))}

                {/* Situaties */}
                {combo && combo.situaties.length > 0 && (
                  <div>
                    <h2>
                      Wanneer belt u ons?
                    </h2>
                    <ul className={styles.checklist}>
                      {combo.situaties.map((s) => (
                        <li key={s}>
                          <svg className="w-4 h-4 text-[#1d6fe8] mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Werkzaamheden (always shown) */}
                <div>
                  <h2>
                    Werkzaamheden van uw {service.vakman} in {location.name}
                  </h2>
                  <ul className={styles.tasks}>
                    {service.werkzaamheden.map((w) => (
                      <li key={w}>
                        <svg className="w-4 h-4 text-[#1d6fe8] mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Werkwijze + waarom SMIT (alleen zonder maatwerkcontent) */}
                {!combo && (
                  <div>
                    <h2>
                      Zo werkt het: een {service.vakman} inschakelen in {location.name}
                    </h2>
                    <ol className={styles.steps}>
                      {service.werkwijze.map((w, i) => (
                        <li key={w.stap}>
                          <span>
                            {i + 1}
                          </span>
                          <div>
                            <p className="font-semibold text-[#0f1f3d]">{w.stap}</p>
                            <p className="text-gray-600">{w.body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
                {!combo && (
                  <div>
                    <h2>
                      Waarom SMIT als {service.vakman} in {location.name}
                    </h2>
                    <p>
                      {location.extraContext ?? location.description} Kevin Smit woont en werkt in Kortenhoef en rijdt zelf naar {location.name}: u spreekt met de vakman die het werk ook uitvoert, niet met een planner of callcenter.
                    </p>
                    <ul className={styles.tasks}>
                      {service.trustReasons.map((r) => (
                        <li key={r}>
                          <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA block (combo only) */}
                {combo && (
                  <div className={styles.cta}>
                    <h2>{combo.ctaHeading}</h2>
                    <p>{combo.ctaBody}</p>
                    <div className={styles.actions}>
                      <a href={`/offerte/${dienst}`}>
                        Offerte aanvragen →
                      </a>
                      <a href="tel:0629528454">
                        Bel 06-29528454
                      </a>
                    </div>
                  </div>
                )}

                {/* Internal links (combo only) */}
                {combo && combo.internalLinks.length > 0 && (
                  <div>
                    <h2>Gerelateerde pagina&apos;s</h2>
                    <div className={styles.links}>
                      {combo.internalLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <aside className={styles.sidebar}>
                <div className={styles.formCard}>
                  <h3>
                    Offerte aanvragen
                  </h3>
                  <OfferteForm dienst={dienst} />
                </div>

                <div className={styles.callCard}>
                  <h3>Direct bellen</h3>
                  <p className="text-gray-300 text-sm mb-3">Snel antwoord nodig?</p>
                  <a href="tel:0629528454" className="font-bold text-lg hover:text-blue-300 transition-colors">
                    06 - 29528454
                  </a>
                </div>

                {/* Links naar andere plaatsen */}
                <div className={styles.towns}>
                  <h3>
                    {vakman} in andere plaatsen
                  </h3>
                  <div className={styles.links}>
                    {[...nearby, ...locations.filter((l) => l.slug !== plaats && !nearby.some((n) => n.slug === l.slug))]
                      .slice(0, 8)
                      .map((loc) => (
                        <Link
                          key={loc.slug}
                          href={`/${dienst}/${loc.slug}`}
                        >
                          {vakman} {loc.name}
                        </Link>
                      ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <FAQ
          items={faqItems}
          title={combo ? `Veelgestelde vragen over ${combo.h1.replace(/^\S+/, (w) => w.toLowerCase())}` : `Veelgestelde vragen over een ${service.vakman} in ${location.name}`}
        />

        {/* Andere diensten in deze plaats */}
        <section className={styles.more}>
          <div className="site-container">
            <h2>
              Meer diensten in {location.name}
            </h2>
            <div className={styles.links}>
              {services
                .filter((s) => s.slug !== dienst)
                .map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}/${plaats}`}
                  >
                    {cap(s.vakman)} {location.name}
                  </Link>
                ))}
              <Link
                href={`/werkgebied/${plaats}`}
                className={styles.all}
              >
                Alle diensten in {location.name}
              </Link>
            </div>

            {nearby.length > 0 && (
              <div className="mt-10">
                <h2>
                  {vakman} in de buurt van {location.name}
                </h2>
                <div className={styles.links}>
                  {nearby.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/${dienst}/${loc.slug}`}
                    >
                      {vakman} {loc.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
