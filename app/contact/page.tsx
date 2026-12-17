import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import OfferteForm from "@/components/OfferteForm";
import { localBusiness, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact | SMIT Installatie Techniek – Bel of mail ons",
  description: "Neem contact op met SMIT Installatie Techniek. Bel 06-29528454, stuur een WhatsApp of vul het formulier in. Snel antwoord gegarandeerd.",
  alternates: { canonical: "https://www.smit-installatie-techniek.nl/contact" },
};

export default function ContactPage() {
  const jsonLd = [localBusiness, breadcrumbSchema([{ name: "Contact", url: "/contact" }])];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="text-navy wrap-anywhere">
        <PageHero>
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <h1>Neem contact op</h1>
          <p>
            Heeft u een vraag, wilt u een afspraak inplannen of een offerte aanvragen? We helpen u graag.
          </p>
        </PageHero>

        <section className="py-12 lg:py-[clamp(52px,5vw,76px)] bg-[#f3f7fc] text-navy">
          <div className="site-container">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-[6%] items-start">
              {/* Contactinfo */}
              <div className="space-y-7">
                <div>
                  <h2 className="text-[clamp(1.7rem,2.7vw,2.5rem)] font-bold leading-[1.13] tracking-[-0.04em] text-balance mb-5">Contactgegevens</h2>
                  <ul className="grid gap-6">
                    <li className="flex items-start gap-4">
                      <div className="size-12 flex items-center justify-center text-2xl bg-blue-50 rounded-xl shrink-0 bg-white shadow-sm">
                        <svg className="w-5 h-5 text-[#1d6fe8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 mb-1">Telefoon / WhatsApp</p>
                        <a href="tel:0629528454" className="text-2xl font-bold tracking-tight hover:underline underline-offset-4 text-[#155dc4]">
                          06 - 29528454
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="size-12 flex items-center justify-center text-2xl bg-blue-50 rounded-xl shrink-0 bg-white shadow-sm">
                        <svg className="w-5 h-5 text-[#1d6fe8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 mb-1">E-mail</p>
                        <a href="mailto:k.smitinstallatietechniek@outlook.com" className="font-semibold hover:underline underline-offset-4">
                          k.smitinstallatietechniek@<wbr />outlook.com
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="size-12 flex items-center justify-center text-2xl bg-blue-50 rounded-xl shrink-0 bg-white shadow-sm">
                        <svg className="w-5 h-5 text-[#1d6fe8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 mb-1">Vestigingsplaats</p>
                        <p className="font-semibold">Kortenhoef, Noord-Holland</p>
                        <p className="text-sm text-slate-600 mt-1">Werkgebied: Het Gooi en omgeving</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-[#1d4478] to-navy text-white p-6 sm:p-8 rounded-[20px]">
                  <h3 className="text-xl tracking-tight font-bold mb-3">Bereikbaarheid</h3>
                  <p className="text-blue-100 leading-relaxed">
                    Maandag t/m zaterdag: 07:00 – 17:00<br />
                    Voor spoedgevallen zijn we ook buiten kantooruren bereikbaar via telefoon of WhatsApp.
                  </p>
                </div>
              </div>

              {/* Formulier */}
              <div className="rounded-[20px] border border-[#dce5f0] bg-white p-5 sm:p-7 shadow-[0_8px_32px_#123c7209]">
                <h2 className="text-[clamp(1.4rem,2vw,1.875rem)] font-bold leading-tight tracking-tight text-navy mb-4 text-balance">Stuur een bericht</h2>
                <OfferteForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
