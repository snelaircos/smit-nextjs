"use client";

import { useRef, useState } from "react";
import styles from "./Portfolio.module.css";
import Image from "next/image";

const projects = [
  {
    title: "Vloerverwarming Aanleg",
    category: "CV-installatie",
    image: "/project-vloerverwarming.png",
  },
  {
    title: "CV-Ketel & Boiler Installatie",
    category: "CV-installatie",
    image: "/project-cv-ketel.png",
  },
  {
    title: "Dakwerk & Lichtkoepels",
    category: "Dakwerk",
    image: "/project-dakwerk.png",
  },
  {
    title: "Zink & Daklijsten",
    category: "Zinkwerk",
    image: "/project-zink-deklijsten.png",
  },
  {
    title: "Dakdekking met Zijkant Zijpannen",
    category: "Zinkwerk & Dakwerk",
    image: "/project-dakkapel-zink.png",
  },
  {
    title: "Dakgoot Reiniging",
    category: "Dakwerk & Onderhoud",
    image: "/project-goot-na.png",
    before: "/project-goot-voor.png",
  },
];

function Comparison({ before, after }: { before: string; after: string }) {
  const [split, setSplit] = useState(46);
  return (
    <div className={styles.compare}>
      <Image src={after} fill sizes="(min-width: 900px) 600px, 90vw" alt="Dakgoot na de reiniging" />
      <Image src={before} fill sizes="(min-width: 900px) 600px, 90vw" alt="Dakgoot voor de reiniging"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} />
      <div className={styles.divider} style={{ left: `${split}%` }} aria-hidden="true">
        <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
          <circle cx="21" cy="21" r="20" fill="white" />
          <path d="m17 16-5 5 5 5m8-10 5 5-5 5" stroke="#0f1f3d" strokeWidth="2" />
        </svg>
      </div>
      <input type="range" min="0" max="100" value={split} aria-label="Vergelijk de dakgoot voor en na reiniging"
        aria-valuetext={`${split}% voor, ${100 - split}% na`}
        onChange={(event) => setSplit(event.target.valueAsNumber)} />
    </div>
  );
}

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const project = projects[active];

  function move(by: number) {
    setActive((i) => (i + by + projects.length) % projects.length);
  }

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className={styles.heading}>
        <div>
          <p>Portfolio</p>
          <h2>Recent Uitgevoerd Werk</h2>
        </div>
        <a href="#contact">
          Zelf een project? Neem contact op
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M5 19 19 5M6 5h13v13" />
          </svg>
        </a>
      </div>

      <div className={styles.grid}>
        {projects.map((item, index) => (
          <article key={item.image} className={styles.tile}>
            {item.before ? <Comparison before={item.before} after={item.image} /> : (
              <Image src={item.image} alt={item.title} fill sizes="(min-width: 900px) 400px, 90vw" />
            )}
            <div className={styles.caption}>
              <span>{item.category}</span>
              <h3>{item.title}</h3>
            </div>
            <button type="button" aria-haspopup="dialog" aria-label={`Vergroot ${item.title}`}
              onClick={() => {
                setActive(index);
                dialog.current?.showModal();
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
                <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
              </svg>
            </button>
          </article>
        ))}
      </div>

      <dialog ref={dialog} className={styles.viewer} aria-label="Recent Uitgevoerd Werk"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <div className={styles.full}>
          <Image key={project.image} src={project.image} alt={project.title} fill sizes="(min-width: 960px) 960px, 96vw" />
        </div>
        <button type="button" aria-label="Sluiten" onClick={() => dialog.current?.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14m0-14L5 19" /></svg>
        </button>
        <div className={styles.navigation}>
          <button type="button" aria-label="Vorig project" onClick={() => move(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" /></svg>
          </button>
          <span aria-live="polite" aria-label={project.title}>
            {projects.map((item, i) => <i key={item.image} aria-current={i === active} />)}
          </span>
          <button type="button" aria-label="Volgend project" onClick={() => move(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
          </button>
        </div>
      </dialog>
    </section>
  );
}
