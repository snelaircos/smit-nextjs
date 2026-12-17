"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import styles from "./Expertise.module.css";
import Link from "next/link";

const services = [
  {
    slug: "dakwerk",
    x: 995, y: 290,
    highlight: "M632 18 1156 491 1327 522 947 191 632 18",
    title: "Dakwerk",
    description:
      "Van kleine dakreparatie tot volledige herbestrating. We lossen lekkages snel op en zorgen voor een dak dat jarenlang meegaat. Vakkundig en netjes.",
    path: "M3 20h34M5 18 20 5l15 13M9 19v14h22V19M15 33V23h10v10M26 10V6h5v9",
  },
  {
    slug: "zinkwerk",
    x: 1182, y: 541,
    highlight: "M1340 541 1190 520V538Q1190 554 1173 564T1157 589V1034",
    title: "Zinkwerk",
    description:
      "Dakgoten, zinken dakranden, hemelwaterafvoer en kilgoten op maat. Strak afgewerkt, duurzaam en bestand tegen de elementen.",
    path: "M4 8h32v7H4zM7 15v4l8 7v9h7V23l-8-7v-1M15 31h7M28 34a4 4 0 1 0 8 0c0-2-4-7-4-7s-4 5-4 7Z",
  },
  {
    slug: "sanitair",
    x: 421, y: 515,
    highlight: "M644 467V310Q644 289 624 293L605 301M605 310l-13 100m17-100v100m4-100 13 100",
    title: "Sanitair",
    description:
      "Lekkage opsporen, badkamer renoveren of leidingwerk aanleggen. Als loodgieter in de regio lossen we elk sanitairprobleem vakkundig op.",
    path: "M3 21h34l-3 8a6 6 0 0 1-5 3H11a6 6 0 0 1-5-3ZM8 20V9a5 5 0 0 1 9-3l1 1m-4 4 7-7m-2 9 2 2m2-6 2 2M11 32l-2 3m20-3 2 3",
  },
  {
    slug: "cv-installatie",
    x: 837, y: 402,
    highlight: "M768 542H818Q827 542 827 532V462M878 462V580M878 624V935Q878 941 890 941H1058V888",
    title: "CV-installatie",
    description:
      "CV-ketel installeren, vervangen of repareren. Ook vloerverwarming en jaarlijks onderhoud. Gecertificeerde cv-monteur, snel ter plaatse.",
    path: "M7 12h26v20H7zM12 16v12m5-12v12m6-12v12m5-12v12M3 16h4m26 12h4M10 32v3m20-3v3M14 8l2-4m4 4 2-4m4 4 2-4",
  },
  {
    slug: "gasinstallatie",
    x: 433, y: 789,
    highlight: "M398 787q14-16 28 0m20 0q14-16 28 0",
    title: "Gasinstallatie",
    description:
      "Gasleidingen aanleggen, gastoestellen aansluiten en veiligheidscontroles uitvoeren. Gecertificeerde gasinstallateur — veiligheid staat voorop.",
    path: "M18 4c2 10-10 10-10 20a12 12 0 0 0 24 0q0-6-5-12l-2 6Q25 9 18 4ZM20 21q-5 6-5 10a5 5 0 0 0 10 0q0-4-5-10Z",
  },
  {
    slug: "installatietechniek",
    x: 826, y: 981,
    highlight: "M614 1002 1018 1010Q1045 1010 1056 991L1068 970M1051 958 1020 986Q1003 1000 986 987L1014 957M961 957 922 989Q899 998 889 988L918 956M865 955 826 988Q810 998 797 986L832 955M775 955 737 987Q716 998 705 985L754 955M706 955 658 987Q624 997 619 982L666 955",
    title: "Installatietechniek",
    description:
      "Naast de vaste vakgebieden helpen we ook met uiteenlopende installatieklussen in en om de woning. Neem contact op voor uw specifieke situatie.",
    path: "M24 5a10 10 0 0 0-9 13L4 29a4 4 0 0 0 6 6l11-11a10 10 0 0 0 13-10l-6 6-7-2-2-7 6-6ZM7 32l1-1",
  },
];

function SymbolIcon({ path }: { path: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 40 40" fill="none" stroke="currentColor"
      strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const selection = services[active];
  const explorer = useRef<HTMLDivElement>(null);

  function choose(index: number) {
    setActive(index);
    if (window.matchMedia("(width < 900px)").matches) {
      requestAnimationFrame(() => {
        explorer.current?.scrollIntoView({
          block: "nearest",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      });
    }
  }
  return (
    <section id="diensten" className={styles.expertise}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.label}>
            Onze Expertise
          </p>
          <h2 className={styles.title}>
            Complete Installatie Techniek
          </h2>
          <p className={styles.intro}>
            Van kleine reparaties tot grote renovaties — SMIT Installatie Techniek is uw vakman voor dak, sanitair en installaties in het Gooi en omgeving.
          </p>
        </div>

        <div ref={explorer} className={styles.explorer}>
          <div className={styles.house} role="group" aria-label="Kies een plek in de woning">
            <Image src="/woning.webp" alt="Illustratie van een woning met zicht op het dak, de kamers en installaties"
              width={1402} height={1122} sizes="(min-width: 1280px) 700px, (min-width: 900px) 53vw, 94vw" />
            <svg className={styles.trace} viewBox="0 0 1402 1122" fill="none" aria-hidden="true">
              <path key={selection.slug} d={selection.highlight} pathLength="1" strokeWidth="8" strokeLinecap="round" />
            </svg>
            {services.map((service, i) => (
              <button type="button" key={service.slug} className={styles.pin}
                style={{ left: `${100 * service.x / 1402}%`, top: `${100 * service.y / 1122}%` }}
                aria-label={service.title} title={service.title} aria-pressed={i === active}
                aria-controls={`werk-${service.slug}`} onClick={() => choose(i)}>
                <SymbolIcon path={service.path} />
              </button>
            ))}
          </div>

          <div className={styles.trades} role="group" aria-label="Kies een dienst">
            {services.map((service, i) => (
              <div key={service.slug} className={styles.trade}>
                <h3>
                  <button type="button" aria-expanded={active === i} aria-controls={`werk-${service.slug}`}
                    onClick={() => choose(i)}>
                    <SymbolIcon path={service.path} />
                    {service.title}
                  </button>
                </h3>
                <div id={`werk-${service.slug}`} className={styles.details} data-collapsed={i !== active}>
                  <p>{service.description}</p>
                  <Link href={`/${service.slug}`} aria-label={`Meer informatie over ${service.title}`}>
                    Meer informatie
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path d="M3 12h17m-7-7 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
