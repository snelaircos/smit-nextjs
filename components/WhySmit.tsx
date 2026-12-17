import Image from "next/image";
import styles from "./Expertise.module.css";

const reasons = [
  {
    title: "Snel ter plaatse",
    description:
      "Vanuit Kortenhoef zijn we snel in de hele regio. Bij spoed proberen we dezelfde dag ter plaatse te zijn.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Netjes en betrouwbaar",
    description:
      "Elke klus wordt strak afgewerkt. We behandelen uw woning met respect en laten de werkplek altijd schoon achter.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Brede expertise",
    description:
      "Dakwerk, zinkwerk, sanitair, CV en gas — één vakman die alles kent. Geen wildvreemden die eenmalig langskomen.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    title: "Eerlijke, heldere prijzen",
    description:
      "U ontvangt altijd een vaste offerte vooraf. Geen vage richtprijzen, geen verrassingen achteraf. U weet precies waar u aan toe bent.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
  },
];

export default function WhySmit() {
  return (
    <section id="waarom-smit" className={styles.why}>
      <div className={styles.inner}>
        <div className={styles.story}>
          {/* Left: Text */}
          <div>
            <p className={styles.label}>
              Waarom SMIT
            </p>
            <h2 className={styles.title}>
              Een vakman die gewoon zijn werk goed doet
            </h2>
            <p className="text-slate-100 mt-6 text-lg leading-relaxed">
              Geen callcenter, geen onderaannemers die u niet kent. Kevin Smit is de vakman die opneemt, langskomt en het werk uitvoert. Persoonlijk, betrouwbaar en met oog voor kwaliteit.
            </p>
            <p className="text-slate-300 mt-4 mb-7 leading-relaxed">
              Als gevestigd installatiebedrijf in Kortenhoef werken we al jaren voor woningeigenaren en bedrijven in Het Gooi en omgeving. We kennen de regio, we kennen de woningen en we weten wat er speelt. Dat maakt een verschil.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-[#0f1f3d] font-semibold px-6 py-3.5 rounded-lg hover:bg-gray-100 transition-colors text-sm"
            >
              Maak een afspraak
            </a>
          </div>

          <div className={styles.portrait}>
            <Image src="/kevin-profiel.png" alt="Kevin Smit van SMIT Installatie Techniek" fill
              sizes="(min-width: 900px) 510px, (min-width: 560px) 500px, 90vw" />
            <svg viewBox="0 0 520 126" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 5Q154 138 520 92V126H0Z" fill="#1d6fe8" />
              <path d="M0 46Q160 145 520 99V126H0Z" fill="#65c7ff" />
              <path d="M0 68Q145 145 520 104V126H0Z" fill="#0f1f3d" />
            </svg>
          </div>
        </div>
        <div className={styles.reasons}>
          {reasons.map((reason) => (
            <div key={reason.title}>
              {reason.icon}
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
