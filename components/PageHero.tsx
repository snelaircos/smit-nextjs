import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./Subpage.module.css";

const photos: Record<string, { src: string; alt: string; position?: string }> = {
  dakwerk: { src: "/project-dakwerk.png", alt: "Plat dak met lichtkoepels", position: "50% 42%" },
  zinkwerk: { src: "/project-dakkapel-zink.png", alt: "Zinkwerk aan een dakkapel" },
  sanitair: { src: "/kevin-profiel.png", alt: "Kevin Smit met zijn gereedschap", position: "50% 0%" },
  "cv-installatie": { src: "/project-vloerverwarming.png", alt: "Aanleg van vloerverwarming" },
  gasinstallatie: { src: "/project-cv-ketel.png", alt: "Cv-ketel met aansluitingen en boiler", position: "50% 40%" },
};

export default function PageHero({ dienst, children }: { dienst?: string; children: ReactNode }) {
  const photo = photos[dienst ?? ""] ?? {
    src: "/smit-bus.jpg",
    alt: "De bedrijfsbus van SMIT Installatie Techniek",
  };

  return (
    <section className={styles.hero}>
      <div className={`site-container ${styles.heroGrid}`}>
        <div className={styles.intro}>{children}</div>
        <div className={styles.photo} data-dienst={dienst}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="(min-width: 1360px) 515px, (min-width: 900px) 38vw, 90vw"
            style={{ objectPosition: photo.position }}
          />
          <svg viewBox="0 0 520 126" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 94Q334 127 520 7V126H0Z" fill="#1d6fe8" />
            <path d="M0 100Q355 133 520 50V126H0Z" fill="#65c7ff" />
            <path d="M0 105Q361 138 520 72V126H0Z" fill="#0f1f3d" />
          </svg>
        </div>
      </div>
    </section>
  );
}
