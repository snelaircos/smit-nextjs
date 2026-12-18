import Link from "next/link";
import HeroVisual from "./HeroVisual";
import styles from "./Hero.module.css";

const services = [
  ["Dakwerk", "M2 12 12 3l10 9M5 10v11h14V10M14 5V3h4v5"],
  ["Zinkwerk", "M2 4h20v5H2zM5 9v4l4 4v5m1-13v2l4 4v7M2 6h20"],
  ["Sanitair", "M2 12h20l-2 5q-1 2-4 2H8q-3 0-4-2ZM5 12V5q0-5 5-2l1 1m-2 2 4-4M7 19l-1 2m11-2 1 2"],
  ["Water", "M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13ZM8 15q0 3 3 4"],
  ["CV-installatie", "M4 5h16v15H4zM8 8v9m4-9v9m4-9v9M2 8h2m16 9h2M6 20v2m12-2v2"],
  ["Gas", "M10 2Q12 8 6 12C-2 24 26 27 19 10L16 6Q16 10 14 11Q16 6 10 2ZM12 14q-6 7 0 8 6-1 0-8Z"],
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`site-container ${styles.layout}`}>
        <div className={styles.intro}>
          <div className={styles.eyebrow}>
            Snelle Service | Binnen 24 uur ter plekke
          </div>
          <h1>
            Loodgieter, dakdekker{" "}
            <br />
            en cv-monteur{" "}
            <br />
            in <span>&apos;t Gooi</span>
          </h1>
        </div>

        <p className={styles.description}>
          SMIT Installatie Techniek uit Kortenhoef. Dakwerk, zinkwerk, sanitair,
          CV en gas voor woningen in Hilversum, Wijdemeren en de hele regio.
          Kevin Smit komt zelf langs en laat het netjes achter.
        </p>

        <div className={styles.trust}>
          {["Betrouwbaar", "Gecertificeerd", "Snel ter plaatse"].map((item) => (
            <div key={item} className="flex items-center gap-1.5">
              <svg width="16" height="16" className="text-green-400" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {item}
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          <Link href="/offerte">
            Offerte aanvragen
            <svg width="19" height="19" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path d="M3 12h17m-7-7 7 7-7 7" />
            </svg>
          </Link>
          <a href="tel:0629528454">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Direct bellen
          </a>
        </div>

        <p className={styles.area}>
          Snel ter plaatse in Kortenhoef, Hilversum, Loosdrecht, Bussum, Huizen en heel &apos;t Gooi
        </p>
        <HeroVisual />
      </div>

      <div className={styles.services}>
        {services.map(([name, path]) => (
          <a key={name} href="#diensten">
            <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d={path} />
            </svg>
            {name}
          </a>
        ))}
      </div>
    </section>
  );
}
