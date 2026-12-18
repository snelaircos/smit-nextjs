import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "@/components/Subpage.module.css";
import Breadcrumbs from "@/components/Breadcrumbs";
import { services } from "@/lib/data/services";
import { locations } from "@/lib/data/locations";
import { localBusiness, personSchema, breadcrumbSchema, GOOGLE_MAPS_URL, GOOGLE_REVIEW_URL } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Over Kevin Smit | SMIT Installatie Techniek Kortenhoef",
  description:
    "Kevin Smit is de loodgieter, dakdekker en cv-monteur achter SMIT Installatie Techniek in Kortenhoef. Zo werkt hij, en hier is hij actief in 't Gooi.",
  alternates: { canonical: "https://www.smit-installatie-techniek.nl/over-ons" },
};

const werkwijze = [
  { stap: "U belt of mailt", body: "U krijgt Kevin zelf aan de lijn, geen callcenter. Beschrijf kort wat er speelt." },
  { stap: "Kevin komt kijken", body: "Bij grotere klussen komt hij eerst langs om de situatie te bekijken en mee te denken." },
  { stap: "Heldere offerte", body: "U ontvangt een vrijblijvende offerte met een vaste prijs. Geen verrassingen achteraf." },
  { stap: "Uitvoering door Kevin", body: "Dezelfde vakman die u sprak, voert het werk uit en laat de werkplek netjes achter." },
];

export default function OverOnsPage() {
  const jsonLd = [localBusiness, personSchema, breadcrumbSchema([{ name: "Over Kevin Smit", url: "/over-ons" }])];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="text-navy wrap-anywhere">
        <section className={styles.hero}>
          <div className={`site-container ${styles.heroGrid}`}>
            <div className={styles.intro}>
              <Breadcrumbs items={[{ label: "Over Kevin Smit" }]} />
              <h1>
                Kevin Smit: loodgieter, dakdekker en cv-monteur uit Kortenhoef
              </h1>
              <p>
                SMIT Installatie Techniek is het installatiebedrijf van Kevin Smit. Hij woont en werkt in Kortenhoef
                (gemeente Wijdemeren) en is actief in heel &apos;t Gooi en omgeving voor dakwerk, zinkwerk, sanitair,
                CV-installatie en gasinstallatie. Geen onderaannemers die u niet kent: Kevin neemt op, komt langs en
                voert het werk zelf uit.
              </p>
            </div>
            <div className={styles.photo} style={{ aspectRatio: "1.1" }}>
              <Image
                src="/kevin-profiel.png"
                alt="Kevin Smit, eigenaar van SMIT Installatie Techniek in Kortenhoef"
                fill
                priority
                sizes="(min-width: 1360px) 515px, (min-width: 900px) 38vw, 90vw"
                className="object-top"
              />
            </div>
          </div>
        </section>

        <section className={styles.content}>
          <div className={`site-container ${styles.columns}`}>
            <div className={styles.article}>
              <div>
                <h2>Eén vakman voor dak, zink, water, CV en gas</h2>
                <p className="mb-6">
                  Veel klussen in en om het huis hangen met elkaar samen. Een lekkende dakgoot, een nieuwe badkamer, een
                  cv-ketel die aan vervanging toe is: Kevin pakt het in één hand op. Zo hoeft u niet drie bedrijven te bellen
                  en op elkaar af te stemmen. Hij is gecertificeerd voor gas-, CV- en installatiewerk en werkt met oog voor
                  detail en duurzame oplossingen.
                </p>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/${s.slug}`} className="flex h-full w-full items-center gap-2 flex-wrap bg-[#f3f7fc] p-4 rounded-xl font-semibold text-sm hover:bg-blue-100 motion-safe:transition-colors">
                        <span className="text-lg">{s.icon}</span>
                        {s.name}
                        <span className="text-slate-600 font-normal">· {s.vakman}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2>Zo werkt Kevin</h2>
                <ol className={styles.steps}>
                  {werkwijze.map((w, i) => (
                    <li key={w.stap}>
                      <span>
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold">{w.stap}</p>
                        <p className="text-slate-600">{w.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h2>Werkgebied: &apos;t Gooi en omgeving</h2>
                <p className="mb-5">
                  Vanuit Kortenhoef is Kevin snel ter plaatse in de gemeente Wijdemeren en de rest van &apos;t Gooi, en
                  rijdt hij ook naar de Vechtstreek en Eemland.
                </p>
                <div className={styles.links}>
                  {locations.map((l) => (
                    <Link
                      key={l.slug}
                      href={`/werkgebied/${l.slug}`}
                    >
                      {l.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <aside className={styles.sidebar}>
              <div className={styles.towns}>
                <h2 className="text-[clamp(1.4rem,2vw,1.875rem)] font-bold leading-tight tracking-tight text-navy mb-4 text-balance">Bedrijfsgegevens</h2>
                <dl className="space-y-4 text-[15px]">
                  <div><dt className="text-slate-600 text-sm mb-0.5">Bedrijf</dt><dd className="font-medium">SMIT Installatie Techniek</dd></div>
                  <div><dt className="text-slate-600 text-sm mb-0.5">Eigenaar</dt><dd className="font-medium">Kevin Smit</dd></div>
                  <div><dt className="text-slate-600 text-sm mb-0.5">Vestigingsplaats</dt><dd className="font-medium">Kortenhoef, gemeente Wijdemeren (Noord-Holland)</dd></div>
                  <div><dt className="text-slate-600 text-sm mb-0.5">Telefoon / WhatsApp</dt><dd><a href="tel:0629528454" className="font-medium hover:text-[#1d6fe8]">06 - 29528454</a></dd></div>
                  <div><dt className="text-slate-600 text-sm mb-0.5">E-mail</dt><dd><a href="mailto:k.smitinstallatietechniek@outlook.com" className="font-medium hover:text-[#1d6fe8] break-words">k.smitinstallatietechniek@<wbr />outlook.com</a></dd></div>
                  <div><dt className="text-slate-600 text-sm mb-0.5">Bereikbaar</dt><dd className="font-medium">Maandag t/m zaterdag 07:00 – 17:00</dd></div>
                </dl>
                <div className="mt-6 flex flex-col gap-3 text-sm">
                  <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#155dc4] hover:underline underline-offset-4">Bekijk op Google Maps →</a>
                  <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#155dc4] hover:underline underline-offset-4">Schrijf een Google-review →</a>
                </div>
              </div>
              <div className={styles.cta}>
                <h2 className="font-bold text-[1.4rem] mb-3 tracking-tight">Vrijblijvende offerte</h2>
                <p className="text-blue-100 mb-5 leading-relaxed">Beschrijf kort de klus, Kevin neemt binnen één werkdag contact op.</p>
                <Link href="/offerte" className="inline-flex min-h-12 items-center justify-center rounded-[9px] bg-[#1966da] hover:bg-[#0c55bd] px-5 py-3 text-white font-semibold text-sm motion-safe:transition-colors w-full">
                  Offerte aanvragen →
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
