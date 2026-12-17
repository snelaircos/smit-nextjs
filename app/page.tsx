import Image from "next/image";
import styles from "@/components/Home.module.css";
import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhySmit from "@/components/WhySmit";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import { localBusiness, faqSchema } from "@/lib/structured-data";
import { locations } from "@/lib/data/locations";

const homeFaq = [
  {
    q: "In welke plaatsen werkt SMIT Installatie Techniek?",
    a: "Kevin Smit werkt vanuit Kortenhoef in heel 't Gooi en omgeving: Hilversum, Loosdrecht, 's-Graveland, Ankeveen, Nederhorst den Berg, Bussum, Naarden, Huizen, Laren, Blaricum, Baarn, Eemnes, Weesp, Muiden en de Vechtstreek tot Breukelen en Maarssen.",
  },
  {
    q: "Welke werkzaamheden doet SMIT als loodgieter?",
    a: "Lekkages opsporen en verhelpen, verstoppingen, leidingwerk vervangen, kranen en warm water, en complete badkamer-, toilet- en keukeninstallaties. Ook de cv-ketel, vloerverwarming en gasleidingen kunnen in één hand bij dezelfde vakman.",
  },
  {
    q: "Doet SMIT ook dakwerk en zinkwerk?",
    a: "Ja. Kevin repareert en vervangt platte daken en pannendaken, spoort daklekkages op, plaatst lichtkoepels en verzorgt dakgoten, zinken daklijsten en hemelwaterafvoer. Dak, zink en loodgieterswerk komen zo van dezelfde vakman.",
  },
  {
    q: "Hoe snel kan Kevin langskomen?",
    a: "Bij lekkage of storing belt u 06-29528454 en hoort u direct wanneer hij er kan zijn, vaak dezelfde of de volgende werkdag. Voor grotere klussen komt hij eerst kijken en ontvangt u een vrijblijvende offerte met vaste prijs.",
  },
  {
    q: "Wat kost een offerte?",
    a: "Niets. U vraagt vrijblijvend een offerte aan via het formulier of telefonisch. Kevin komt kijken, bespreekt de mogelijkheden en u ontvangt een heldere prijs vooraf, zonder verrassingen achteraf.",
  },
];

export default function Home() {
  const jsonLd = [localBusiness, faqSchema(homeFaq)];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Hero />
        <Services />
        <WhySmit />
        <Portfolio />

        {/* Werkgebied sectie voor SEO */}
        <section className={styles.area}>
          <div className={styles.region}>
            <div className={styles.intro}>
              <p className={styles.label}>Werkgebied</p>
              <h2>Actief in heel Het Gooi en omgeving</h2>
              <p>
                Vanuit Kortenhoef zijn we snel ter plaatse in de hele regio. Selecteer uw woonplaats voor meer informatie.
              </p>
              <div className={styles.photo}>
                <Image src="/smit-bus.jpg" fill sizes="(min-width: 960px) 460px, 90vw"
                  alt="De bedrijfsbus van SMIT Installatie Techniek uit Kortenhoef" />
              </div>
            </div>
            <div className={styles.places}>
              {locations.slice(0, 16).map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/werkgebied/${loc.slug}`}
                  className={styles.location}
                >
                  {loc.name}
                  {loc.isHQ && <span className="block text-[10px] text-[#1d6fe8] font-semibold">Thuisbasis</span>}
                </Link>
              ))}
            </div>
            <div className={styles.all}>
              <Link href="/werkgebied">
                Bekijk alle werkgebieden →
              </Link>
            </div>
          </div>
        </section>

        {/* Interne links voor SEO — populaire combinaties */}
        <section className={styles.directory}>
          <div className={styles.inner}>
            <h2 className={styles.subtitle}>Loodgieter, dakdekker en cv-monteur per plaats</h2>
            <div className={styles.links}>
              {[
                { href: "/sanitair/hilversum", label: "Loodgieter Hilversum" },
                { href: "/dakwerk/hilversum", label: "Dakdekker Hilversum" },
                { href: "/sanitair/huizen", label: "Loodgieter Huizen" },
                { href: "/sanitair/bussum", label: "Loodgieter Bussum" },
                { href: "/sanitair/baarn", label: "Loodgieter Baarn" },
                { href: "/sanitair/weesp", label: "Loodgieter Weesp" },
                { href: "/dakwerk/bussum", label: "Dakdekker Bussum" },
                { href: "/dakwerk/huizen", label: "Dakdekker Huizen" },
                { href: "/sanitair/naarden", label: "Loodgieter Naarden" },
                { href: "/cv-installatie/hilversum", label: "CV-monteur Hilversum" },
                { href: "/sanitair/kortenhoef", label: "Loodgieter Kortenhoef" },
                { href: "/dakwerk/kortenhoef", label: "Dakdekker Kortenhoef" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                >
                  {link.label}
                  <svg className="w-3 h-3 text-gray-300 group-hover:text-[#1d6fe8] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Testimonials />
        <div className={styles.faq}>
          <FAQ items={homeFaq} title="Veelgestelde vragen" />
        </div>
        <CTA />
      </main>
      <div className={styles.footer}>
        <Footer />
      </div>
    </>
  );
}
