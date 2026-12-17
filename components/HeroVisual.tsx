"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./Hero.module.css";

const slides = [
  { src: "/project-dakwerk.png", label: "Dakwerk & Lichtkoepels", cat: "Dakwerk" },
  { src: "/project-cv-ketel.png", label: "CV-Ketel Installatie", cat: "CV-installatie" },
  { src: "/project-vloerverwarming.png", label: "Vloerverwarming Aanleg", cat: "CV-installatie" },
  { src: "/project-zink-deklijsten.png", label: "Zink & Daklijsten", cat: "Zinkwerk" },
  { src: "/project-dakkapel-zink.png", label: "Dakkapel & Zinkwerk", cat: "Zinkwerk" },
];

const van = {
  src: "/bus-smit.png",
  width: 2000,
  height: 2000,
  sizes: "(min-width: 1360px) 700px, (min-width: 900px) 51vw, 95vw",
};

export default function HeroVisual() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [drive, setDrive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const gallery = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (stage.current) observer.observe(stage.current);
    const syncMotion = () => {
      setReduceMotion(reduced.matches);
      if (reduced.matches) setPaused(true);
    };
    reduced.addEventListener("change", syncMotion);
    syncMotion();
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCurrent((i) => (i + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, visible]);

  function select(index: number) {
    setPaused(true);
    setCurrent((index + slides.length) % slides.length);
  }

  return (
    <div
      ref={stage}
      className={styles.stage}
      role="group"
      aria-label="Projecten van SMIT"
      onTouchStart={(event) => { touch.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        const distance = touch.current - event.changedTouches[0].clientX;
        if (Math.abs(distance) > 50) select(current + Math.sign(distance));
      }}
    >
      <button
        type="button"
        className={styles.photos}
        aria-label={`Vergroot projectfoto: ${slides[current].label}`}
        aria-haspopup="dialog"
        data-paused={paused || !visible}
        onClick={() => {
          setPaused(true);
          setExpanded(true);
          gallery.current?.showModal();
        }}
      >
        {slides.map((slide, i) => (
          <span key={slide.src} aria-hidden={i !== current} className={styles.photo}>
            <Image
              src={slide.src}
              alt={slide.label}
              fill
              sizes="(min-width: 1360px) 650px, (min-width: 900px) 50vw, 100vw"
              priority={i === 0}
            />
          </span>
        ))}
      </button>

      <div className={styles.caption} aria-live={paused ? "polite" : "off"}>
        <span>{slides[current].cat}</span>
        <strong>
          {slides[current].label}
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
          </svg>
        </strong>
      </div>
      <div className={styles.badge}>
        <div><span>Snelle</span><span>Service</span></div>
        <strong>24u</strong>
        <div><span>Binnen 24u</span><span>aanwezig</span></div>
      </div>

      <svg className={styles.trails} viewBox="0 0 700 150" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#1d6fe8" d="M0 130 Q380 170 700 0V64Q355 171 0 130" />
        <path fill="#61caff" d="M50 140 Q340 170 700 73V95Q360 167 50 140" />
      </svg>

      <button
        type="button"
        className={styles.van}
        disabled={reduceMotion}
        onClick={() => setDrive((value) => value + 1)}
        aria-label="Bedrijfsbus opnieuw laten aanrijden"
        title={reduceMotion ? undefined : "Bedrijfsbus opnieuw laten aanrijden"}
      >
        <span key={drive} className={styles.vehicle} data-ready={ready}>
          <Image {...van} className={styles.body} alt="SMIT Installatie Techniek bedrijfsbus" priority onLoad={() => setReady(true)} />
          <Image {...van} className={styles.front} alt="" />
          <Image {...van} className={styles.back} alt="" />
        </span>
      </button>

      <div className={styles.controls}>
        <button type="button" aria-label="Vorig project" onClick={() => select(current - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" /></svg>
        </button>
        <div className={styles.markers}>
          {slides.map(({ label }, i) => (
            <button type="button" key={label} aria-label={label} aria-current={current === i} onClick={() => select(i)} />
          ))}
        </div>
        <button type="button" aria-label="Volgend project" onClick={() => select(current + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
        </button>
        <button type="button" aria-label={paused ? "Diavoorstelling starten" : "Diavoorstelling pauzeren"} onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={paused ? "M7 5v14l11-7z" : "M9 6v12m6-12v12"} />
          </svg>
        </button>
      </div>

      <dialog
        className={styles.gallery}
        ref={gallery}
        aria-label="Projectfoto’s"
        onClose={() => setExpanded(false)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") select(current - 1);
          if (event.key === "ArrowRight") select(current + 1);
        }}
      >
        <div className={styles.enlarged}>
          {expanded && (
            <Image src={slides[current].src} alt={slides[current].label} fill sizes="(max-width: 760px) 96vw, 760px" />
          )}
        </div>
        <button type="button" aria-label="Sluiten" onClick={() => gallery.current?.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14m0-14L5 19" /></svg>
        </button>
        <div className={styles.controls}>
          <button type="button" aria-label="Vorig project" onClick={() => select(current - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" /></svg>
          </button>
          <strong aria-live="polite">{expanded && slides[current].label}</strong>
          <button type="button" aria-label="Volgend project" onClick={() => select(current + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
          </button>
        </div>
      </dialog>
    </div>
  );
}
