import styles from "./Expertise.module.css";
import Link from "next/link";

const services = [
  {
    slug: "dakwerk",
    title: "Dakwerk",
    description:
      "Van kleine dakreparatie tot volledige herbestrating. We lossen lekkages snel op en zorgen voor een dak dat jarenlang meegaat. Vakkundig en netjes.",
    path: "M3 20h34M5 18 20 5l15 13M9 19v14h22V19M15 33V23h10v10M26 10V6h5v9",
  },
  {
    slug: "zinkwerk",
    title: "Zinkwerk",
    description:
      "Dakgoten, zinken dakranden, hemelwaterafvoer en kilgoten op maat. Strak afgewerkt, duurzaam en bestand tegen de elementen.",
    path: "M4 8h32v7H4zM7 15v4l8 7v9h7V23l-8-7v-1M15 31h7M28 34a4 4 0 1 0 8 0c0-2-4-7-4-7s-4 5-4 7Z",
  },
  {
    slug: "sanitair",
    title: "Sanitair",
    description:
      "Lekkage opsporen, badkamer renoveren of leidingwerk aanleggen. Als loodgieter in de regio lossen we elk sanitairprobleem vakkundig op.",
    path: "M3 21h34l-3 8a6 6 0 0 1-5 3H11a6 6 0 0 1-5-3ZM8 20V9a5 5 0 0 1 9-3l1 1m-4 4 7-7m-2 9 2 2m2-6 2 2M11 32l-2 3m20-3 2 3",
  },
  {
    slug: "cv-installatie",
    title: "CV-installatie",
    description:
      "CV-ketel installeren, vervangen of repareren. Ook vloerverwarming en jaarlijks onderhoud. Gecertificeerde cv-monteur, snel ter plaatse.",
    path: "M7 12h26v20H7zM12 16v12m5-12v12m6-12v12m5-12v12M3 16h4m26 12h4M10 32v3m20-3v3M14 8l2-4m4 4 2-4m4 4 2-4",
  },
  {
    slug: "gasinstallatie",
    title: "Gasinstallatie",
    description:
      "Gasleidingen aanleggen, gastoestellen aansluiten en veiligheidscontroles uitvoeren. Gecertificeerde gasinstallateur — veiligheid staat voorop.",
    path: "M18 4c2 10-10 10-10 20a12 12 0 0 0 24 0q0-6-5-12l-2 6Q25 9 18 4ZM20 21q-5 6-5 10a5 5 0 0 0 10 0q0-4-5-10Z",
  },
  {
    slug: "installatietechniek",
    title: "Installatietechniek",
    description:
      "Naast de vaste vakgebieden helpen we ook met uiteenlopende installatieklussen in en om de woning. Neem contact op voor uw specifieke situatie.",
    path: "M24 5a10 10 0 0 0-9 13L4 29a4 4 0 0 0 6 6l11-11a10 10 0 0 0 13-10l-6 6-7-2-2-7 6-6ZM7 32l1-1",
  },
];

export default function Services() {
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

        <div className={styles.trades}>
          {services.map((service, i) => (
            <Link
              key={`${service.slug}-${i}`}
              href={`/${service.slug}`}
              className={styles.trade}
            >
              <svg width="48" height="48" viewBox="0 0 40 40" fill="none" stroke="currentColor"
                strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={service.path} />
              </svg>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span>
                Meer informatie
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path d="M3 12h17m-7-7 7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
