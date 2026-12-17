"use client";

import { useRef, useState, type PointerEvent } from "react";
import styles from "./Portfolio.module.css";
import Image from "next/image";

const projects = [
  {
    title: "Vloerverwarming Aanleg",
    category: "CV-installatie",
    image: "/project-vloerverwarming.png",
    ratio: 1383 / 1843,
  },
  {
    title: "CV-Ketel & Boiler Installatie",
    category: "CV-installatie",
    image: "/project-cv-ketel.png",
    ratio: 1469 / 1848,
  },
  {
    title: "Dakwerk & Lichtkoepels",
    category: "Dakwerk",
    image: "/project-dakwerk.png",
    ratio: 1468 / 1845,
  },
  {
    title: "Zink & Daklijsten",
    category: "Zinkwerk",
    image: "/project-zink-deklijsten.png",
    ratio: 1790 / 1386,
  },
  {
    title: "Dakdekking met Zijkant Zijpannen",
    category: "Zinkwerk & Dakwerk",
    image: "/project-dakkapel-zink.png",
    ratio: 1475 / 1843,
  },
  {
    title: "Dakgoot Reiniging",
    category: "Dakwerk & Onderhoud",
    image: "/project-goot-na.png",
    ratio: 1761 / 1388,
    before: "/project-goot-voor.png",
  },
];

function Comparison({ before, after, large = false }: { before: string; after: string; large?: boolean }) {
  const sizes = large ? "(min-width: 1200px) 1200px, 96vw" : "(min-width: 900px) 600px, 90vw";
  const [split, setSplit] = useState(46);
  return (
    <div className={styles.compare}>
      <Image src={after} fill sizes={sizes} alt="Dakgoot na de reiniging" />
      <Image src={before} fill sizes={sizes} alt="Dakgoot voor de reiniging"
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

type Project = (typeof projects)[number];

function Detail({ project, move }: { project: Project; move: (by: number) => void }) {
  const [zoom, setZoom] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const focus = useRef({ x: 50, y: 50 });
  const image = useRef<HTMLImageElement>(null);

  function aim(x: number, y: number) {
    const clamp = (value: number) => Math.max(0, Math.min(100, value));
    focus.current = { x: clamp(x), y: clamp(y) };
    if (image.current) image.current.style.transformOrigin = `${focus.current.x}% ${focus.current.y}%`;
  }

  function point(event: PointerEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    aim(100 * (event.clientX - box.left) / box.width, 100 * (event.clientY - box.top) / box.height);
  }

  return (
    <div className={styles.full}>
      <div className={styles.frame} style={{ aspectRatio: project.ratio, width: `min(100%, ${project.ratio * 100}cqh)` }}>
        {project.before ? <Comparison before={project.before} after={project.image} large /> : (
          <button type="button" className={styles.inspect}
            aria-label={zoom ? "Uitzoomen" : "Inzoomen op het werk"} aria-pressed={zoom}
            onPointerDown={(event) => {
              if (!event.isPrimary) return;
              start.current = { x: event.clientX, y: event.clientY };
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (zoom && event.isPrimary) point(event);
            }}
            onPointerCancel={() => { start.current = null; }}
            onPointerUp={(event) => {
              if (!event.isPrimary || !start.current) return;
              const dx = event.clientX - start.current.x;
              const dy = event.clientY - start.current.y;
              start.current = null;
              if (!zoom && Math.abs(dx) > Math.max(48, Math.abs(dy))) {
                move(dx < 0 ? 1 : -1);
              } else if (Math.hypot(dx, dy) < 10) {
                if (!zoom) point(event);
                setZoom(!zoom);
              }
            }}
            onClick={(event) => {
              if (event.detail === 0) {
                aim(50, 50);
                setZoom(!zoom);
              }
            }}
            onKeyDown={(event) => {
              if (!zoom || !event.key.startsWith("Arrow")) return;
              event.preventDefault();
              event.stopPropagation();
              const { x, y } = focus.current;
              if (event.key === "ArrowLeft") aim(x - 15, y);
              if (event.key === "ArrowRight") aim(x + 15, y);
              if (event.key === "ArrowUp") aim(x, y - 15);
              if (event.key === "ArrowDown") aim(x, y + 15);
            }}
          >
            <Image ref={image} src={project.image} alt={project.title} fill draggable={false}
              sizes={zoom ? "1600px" : "(min-width: 1200px) 1200px, 96vw"} />
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" aria-hidden="true">
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 6 6M6 10h8" />
              {!zoom && <path d="M10 6v8" />}
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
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
                setOpen(true);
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
        onClose={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.target instanceof HTMLInputElement) return;
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        {open && <Detail key={project.image} project={project} move={move} />}
        <button type="button" aria-label="Sluiten" onClick={() => dialog.current?.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14m0-14L5 19" /></svg>
        </button>
        {open && <div className={styles.legend} aria-live="polite">{project.title}</div>}
        <div className={styles.navigation}>
          <button type="button" aria-label="Vorig project" onClick={() => move(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" /></svg>
          </button>
          <div className={styles.film}>
            {open && projects.map((item, i) => (
              <button type="button" key={item.image} aria-label={item.title} aria-current={i === active}
                onClick={() => setActive(i)}>
                <Image src={item.image} fill sizes="64px" alt="" />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Volgend project" onClick={() => move(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
          </button>
        </div>
      </dialog>
    </section>
  );
}
