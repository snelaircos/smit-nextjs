# Redesign-brief: nieuwe opmaak SMIT Installatie Techniek

Lees dit volledig voordat je iets aanpast. Het geldt voor elke AI-assistent (ChatGPT/Codex, Claude) en voor mensen die aan het redesign werken.

## Doel

De site krijgt een nieuwe, modernere **visuele opmaak**. De inhoud, de URL's en de SEO-opbouw blijven precies zoals ze zijn. Het resultaat komt eerst op een demo te staan, zodat eigenaar Kevin Smit het kan beoordelen. Pas na zijn akkoord gaat het live.

## Werkwijze met branches (belangrijk)

| Branch | Wat | Waar te zien |
|---|---|---|
| `master` | **Live site.** Elke push gaat direct live. | www.smit-installatie-techniek.nl |
| `demo` | Redesign in uitvoering. Elke push gaat naar de demo. | demo.smit-installatie-techniek.nl (geen wachtwoord; `noindex`, dus niet in Google) |

- Begin altijd vanaf `demo`, nooit vanaf `master`.
- Werk op een eigen branch, bijvoorbeeld `gpt/hero`, `gpt/header` of `gpt/diensten-kaarten`.
- Open de pull request **naar `demo`** en nooit naar `master`. Controleer de base branch voordat je de PR aanmaakt.
- Merge niets zelf. Claude beoordeelt elke PR, test de build en merget naar `demo`.
- Houd PR's klein, met één onderdeel per PR. Een korte beschrijving van wat er visueel verandert is genoeg.

## Techniek

- **Next.js 16.2.3** met Turbopack. Deze versie wijkt af van wat je kent. Lees bij twijfel `node_modules/next/dist/docs/` en volg meldingen over verouderde API's op.
- React 19 en TypeScript. Componenten zijn standaard server components. Gebruik `"use client"` alleen waar je interactie nodig hebt.
- **Tailwind CSS v4.** Er is geen `tailwind.config.js`: thema-variabelen staan in `app/globals.css` onder `@theme`.
- Het lettertype komt nu van `next/font/google` (Inter) in `app/layout.tsx`. Een ander lettertype mag, maar wel via `next/font`.
- Installeer geen nieuwe npm-pakketten zonder overleg. Als een animatiebibliotheek echt nodig is, vraag het eerst en noem het pakket met de reden.
- Afbeeldingen staan in `public/`. Gebruik `next/image` met een beschrijvende Nederlandse `alt`-tekst. Nieuwe afbeeldingen mogen maximaal ongeveer 300 KB zijn.

## Wat je WEL mag aanpassen

- `components/*`: alle visuele componenten zoals Header, Hero, Footer, Services, Portfolio en CTA.
- `app/globals.css`: kleuren, typografie en thema-variabelen.
- In `app/**/page.tsx` **alleen de JSX-opmaak**: `className`, de volgorde en het groeperen van secties, wrappers en visuele elementen.
- Nieuwe componenten in `components/`.
- Nieuwe afbeeldingen in `public/`.

## Wat je NIET mag aanpassen

Dit is het SEO-fundament. De site leeft van lokale vindbaarheid met ruim 115 pagina's per dienst en plaats.

- **URL's en mappenstructuur.** Je mag geen routes toevoegen, hernoemen of verwijderen. Denk aan `app/[dienst]/[plaats]`, `app/werkgebied/...` en `app/offerte/...`.
- **`lib/**`.** Dat geldt voor alle content in `lib/data/*` en voor de structured data in `lib/structured-data.ts`.
- **`export const metadata` en `generateMetadata`** in alle pagina's en in `app/layout.tsx`. Daar staan titels, descriptions, canonicals, Open Graph en de Google Search Console-verificatie.
- **JSON-LD.** Laat alle `<script type="application/ld+json">`-blokken en hun inhoud staan.
- **Teksten.** H1's, kopteksten, broodtekst en FAQ-inhoud blijven gelijk. De koppenhiërarchie blijft ook gelijk: één H1 per pagina en geen kop die van niveau verandert.
- **Interne links (`href`).** Je mag een link anders vormgeven, maar niet weghalen of laten verwijzen naar een andere pagina.
- **Contactgegevens.** Telefoon 06-29528454, e-mail, adres en openingstijden.
- **`app/api/**`.** De werking van het offerteformulier blijft gelijk: dezelfde velden, `name`-attributen en API-aanroep. De vormgeving van het formulier mag wel veranderen.
- **Bestanden voor build en deploy.** Het gaat om `app/sitemap.ts`, `app/robots.ts`, `next.config.ts`, `package.json`, `package-lock.json`, `scripts/*`, `.github/*`, `ecosystem*.cjs`, `public/llms.txt` en het verificatiebestand in `public/`.
- **De footer-credit** "Website door Snellio Webdesign" met de bijbehorende link.

Wil je een van deze dingen toch veranderen? Zet dat dan als voorstel in de PR-beschrijving en pas het niet zelf aan.

## Ontwerp-eisen

- **Mobiel eerst.** De meeste bezoekers komen via de telefoon en Google Maps. Test op 375 px breed.
- **Bellen, WhatsApp en "Offerte aanvragen" blijven direct zichtbaar.** Op mobiel staan ze boven de vouw en de zwevende WhatsApp-knop blijft. Dit zijn de conversiepunten.
- **De uitstraling past bij een vakman.** Kies voor betrouwbaar, lokaal en vakkundig. Echte projectfoto's (`public/project-*.png`) en de bus en Kevin zelf (`smit-bus.jpg`, `kevin-profiel.png`) zijn sterker dan stockbeelden of abstracte illustraties.
- **Snel.** Core Web Vitals mogen niet achteruitgaan. Gebruik geen grote video's of zware libraries, en laat de hero-afbeelding met `priority` laden.
- **Toegankelijk.** Zorg voor voldoende kleurcontrast, zichtbare focus-states en betekenisvolle `alt`-teksten. Respecteer `prefers-reduced-motion` bij animaties.
- **Huidige kleuren als vertrekpunt.** Navy `#0f1f3d`, blauw `#1d6fe8` en groen `#22c55e` voor WhatsApp. Een nieuw palet mag, maar licht dat dan toe in de PR.

## Wens van de opdrachtgever: de bus rijdt in beeld

De bedrijfsbus is het herkenningspunt van SMIT en moet een hoofdrol krijgen in de hero van de homepage. De bus komt het beeld binnenrijden.

- **Afbeelding:** gebruik `public/bus-smit.png`. Dat is een uitsnede van 2000×2000 px met een transparante achtergrond, waarin de neus van de bus naar links wijst. Laad hem via `next/image` met `priority` en passende `sizes`. Laat het origineel staan, want het is 1,9 MB.
- **Richting:** de bus rijdt van rechts naar links, de kant op waar de neus wijst, en komt in de hero tot stilstand. **Spiegel de afbeelding nooit**: dan staan de belettering, het telefoonnummer en het kenteken in spiegelschrift.
- **Gevoel van rijden:** de wielen kunnen niet draaien, want het is één foto. Teken ook geen losse wielen eroverheen. Laat het rijden voelen door:
  - lichte vering: een kleine op-en-neerbeweging tijdens het rijden en een korte "inzak" bij het stoppen
  - een zachte schaduw onder de bus die meebeweegt
  - eventueel subtiele snelheidslijnen of een wegdek
- **Eén keer inrijden bij het laden.** Daarna mag de bus hooguit heel subtiel stationair bewegen. Laat hem niet eindeloos heen en weer rijden.
- **`prefers-reduced-motion`:** bij deze instelling staat de bus meteen stil op zijn plek, zonder animatie.
- **Mobiel:** de bus is ook daar zichtbaar, maar mag de knoppen voor bellen, WhatsApp en offerte niet bedekken of naar beneden duwen.
- **Techniek:** gebruik CSS-animaties of de Web Animations API. Een animatiebibliotheek mag alleen na overleg. De animatie mag geen layout shift (CLS) veroorzaken: reserveer de ruimte voor de bus vooraf.

## Fase 2: de subpagina's (vanaf 17 december 2026)

De homepage is klaar (PR #1 t/m #8). Nu krijgen de subpagina's dezelfde stijl. Dat zijn 166 van de 167 pagina's in de sitemap. Hier zit de vindbaarheid: wie zoekt op "dakdekker Hilversum", komt op een subpagina binnen en niet op de homepage. Wees hier dus extra precies.

### Volgorde: één PR per stap

| PR | Branch | Bestanden | Pagina's | Test in elk geval |
|---|---|---|---|---|
| 1 | `gpt/sub-basis` | Gedeelde bouwstenen: `components/Breadcrumbs.tsx`, `components/FAQ.tsx`, de vormgeving van `components/OfferteForm.tsx`, eventueel nieuwe componenten (container, paginakop, kaart, knop) **plus** `app/[dienst]/[plaats]/page.tsx` | 126 (dienst × plaats) | `/dakwerk/kortenhoef`, `/sanitair/weesp`, `/installatietechniek/hilversum` |
| 2 | `gpt/sub-diensten` | `app/[dienst]/page.tsx`, `app/diensten/page.tsx` | 7 | `/dakwerk`, `/cv-installatie`, `/diensten` |
| 3 | `gpt/sub-werkgebied` | `app/werkgebied/page.tsx`, `app/werkgebied/[plaats]/page.tsx`, `app/werkgebied/kortenhoef/page.tsx` | 22 | `/werkgebied`, `/werkgebied/kortenhoef`, `/werkgebied/hilversum` |
| 4 | `gpt/sub-contact` | `app/contact/page.tsx`, `app/over-ons/page.tsx`, `app/offerte/page.tsx`, `app/offerte/[dienst]/page.tsx` | 9 | `/contact`, `/over-ons`, `/offerte`, `/offerte/dakwerk` |
| 5 | `gpt/sub-juridisch` | `app/privacy/page.tsx`, `app/algemene-voorwaarden/page.tsx` | 2 | alleen goed leesbare typografie |

Begin met PR 1. Dat is het grootste deel van de site, en de andere PR's bouwen op die bouwstenen voort. Zodra PR 1 op `demo` staat, mogen PR 2 t/m 5 tegelijk: ze raken elk andere bestanden. Begin elke branch vanaf de nieuwste `demo`.

### Ontwerpregels voor de subpagina's

- **Dezelfde huisstijl als de nieuwe homepage.** Gebruik dezelfde kleuren, letters, knoppen, kaarten, randen en schaduwen. Hergebruik wat er al is, zoals de variabelen in `app/globals.css` en de stijlen uit `Home.module.css` en `Hero.module.css`. Verzin geen tweede stijl.
- **Eén containerbreedte.** De header is nu maximaal 1360 px breed met `px-[5%]`, de subpagina's maximaal 1120 px. Daardoor staan het logo en de inhoud niet op één lijn. Maak één container (een component of klasse) die header, homepage, subpagina's en footer allemaal gebruiken. Lopende tekst mag smaller blijven, rond de 70 tekens per regel, zodat hij goed leest.
- **De paginakop blijft het begin van elke subpagina.** Daarin staan de breadcrumbs, de H1, de intro en de knoppen "Offerte aanvragen" en "Bel direct". Je mag hem mooier maken, bijvoorbeeld met een echte projectfoto of een kleine, stilstaande bus. De inrij-animatie van de bus hoort alleen op de homepage.
- **Mobiel (375 px).** De H1 en beide knoppen staan boven de vouw. Het offerteformulier en het belblok uit de zijbalk moeten op mobiel goed te vinden blijven.
- **Inhoud die per pagina verschilt.** Op `/[dienst]/[plaats]` hebben 22 pagina's eigen teksten uit `lib/data/combo-content*.ts`, bijvoorbeeld `/dakwerk/kortenhoef` en `/sanitair/weesp`. De andere 104 pagina's gebruiken standaardteksten, zoals `/installatietechniek/hilversum`. Sommige blokken verschijnen alleen als er inhoud voor is (`combo?.…`). **Laat elke voorwaarde (`&&`, `? :`, `??`) en elke `.map` staan.** Anders verdwijnt er op een deel van de pagina's tekst zonder dat je het merkt. Test pagina's van beide soorten.
- **Interne links zijn heilig.** De blokken met andere plaatsen, andere diensten en "Gerelateerde pagina's" zijn de links waarmee Google de site doorzoekt. Ze blijven allemaal staan, met hetzelfde aantal links en dezelfde `href`. Alleen de vormgeving mag anders.
- **Koppen.** Elke kop houdt zijn niveau, ook in de zijbalk (`h3`). Moet een kop er groter of kleiner uitzien? Verander dan de class en niet de tag.
- **FAQ: de antwoorden altijd in de HTML.** `components/FAQ.tsx` toont een antwoord nu pas na een klik (`{open === i && …}`). Daardoor staat het antwoord niet in de HTML die Google en AI-zoekmachines lezen. Zet de antwoorden er altijd in, met `<details>`/`<summary>` of door ze met CSS te verbergen, maar niet door ze pas na een klik te renderen. Dit is de enige toegestane wijziging in de tekst die op de pagina staat. De tekst van de vragen en antwoorden blijft gelijk.
- **Offerteformulier.** Alleen de vormgeving mag veranderen. De velden, `name`-attributen, verplichte velden, validatie en de aanroep naar `/api/offerte` blijven gelijk. Claude test het verzenden op de demo; testaanvragen komen niet bij Kevin terecht.
- **Geen nieuwe zichtbare tekst.** Een korte `aria-label` op een knop of icoon mag wel. Noem die in de PR-beschrijving.

## Controle vóór elke PR

```bash
npm ci
npm run lint
npm run build   # moet slagen zonder fouten
```

Bij elke PR naar `demo` controleert Claude het volgende:

1. De build en lint slagen.
2. `git diff demo...<jouw-branch> --stat -- lib app/api app/sitemap.ts app/robots.ts next.config.ts package.json scripts .github` is leeg.
3. Er zijn geen metadata, JSON-LD, H1's, teksten of links gewijzigd. Claude vergelijkt daarvoor alle 167 pagina's uit de sitemap met de huidige demo: titel, description, canonical, koppen, JSON-LD, links en zichtbare tekst.
4. Visuele check op desktop en mobiel.

Pas als alle vier de punten goed zijn, gaat de PR naar de demo.
