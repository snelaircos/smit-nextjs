import styles from "./Contact.module.css";

export default function CTA() {
  return (
    <section
      id="contact"
      className={styles.contact}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className={styles.title}>
          Klaar voor een vrijblijvende offerte?
        </h2>
        <p className="text-blue-50 text-lg leading-relaxed my-7">
          Neem direct contact op voor advies, een reparatie of een offerte op
          maat. Wij staan klaar om u te helpen met vakmanschap en snelle service.
        </p>

        <div className={styles.actions}>
          <a
            href="tel:0629528454"
            className="inline-flex items-center gap-2 bg-white text-[#0f1f3d] font-semibold px-6 py-3.5 rounded-lg hover:bg-gray-100 transition-colors text-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Bel direct
          </a>

          <a
            href="https://wa.me/31629528454"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-navy font-semibold px-6 py-3.5 rounded-lg hover:bg-[#1ebe5d] transition-colors text-sm"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp ons
          </a>

          <a
            href="mailto:k.smitinstallatietechniek@outlook.com"
            className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-6 py-3.5 rounded-lg hover:bg-white/20 transition-colors text-sm border border-white/30"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Offerte aanvragen
          </a>
        </div>
      </div>
      <svg className={styles.street} viewBox="0 0 1200 170" fill="none" stroke="currentColor"
        strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <defs>
          <g id="smit-house">
            <path d="M4 165V70L50 22l46 48v95M0 72l50-53 50 53M70 40V18h10v32M50 54v22M40 65h20" />
            <path d="M40 54h20v22H40zM18 98h20v22H18zm44 0h20v22H62zm-22 67v-30h20v30" />
            <path d="M18 109h20m24 0h20m-54-11v22m44-22v22M4 87h92" />
          </g>
          <g id="smit-street">
            <use href="#smit-house" />
            <use href="#smit-house" transform="translate(104 33) scale(.8)" />
            <path d="M184 165V96h116v69m-122-68 20-30h86l22 30zM214 66V51h10v15m-25 46h32v29h-32zm16 0v29m-16-15h32m12 39v-46h17v46m11-53h14v29h-14z" />
            <use href="#smit-house" x="306" />
          </g>
        </defs>
        <use href="#smit-street" x="4" />
        <use href="#smit-street" transform="translate(410 13.2) scale(.92)" />
        <use href="#smit-street" transform="translate(1196 0) scale(-1 1)" />
        <path d="M0 165h1200" />
      </svg>
    </section>
  );
}
