import styles from "./FAQ.module.css";

type FaqItem = { q: string; a: string };

export default function FAQ({ items, title = "Veelgestelde vragen" }: { items: FaqItem[]; title?: string }) {
  return (
    <section className={styles.faq}>
      <div className={`site-container ${styles.layout}`}>
        <h2>{title}</h2>
        <div className={styles.questions}>
          {items.map((item, i) => (
            <details key={i} name="smit-faq">
              <summary>
                {item.q}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <div className={styles.answer}>{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
