# Redesign-brief: nieuwe opmaak SMIT Installatie Techniek

Lees dit volledig voordat je iets aanpast. Het geldt voor elke AI-assistent (ChatGPT/Codex, Claude) en voor mensen die aan het redesign werken.

## Doel

De site krijgt een nieuwe, modernere **visuele opmaak**. De inhoud, de URL's en de SEO-opbouw blijven precies zoals ze zijn. Het resultaat komt eerst op een afgeschermde demo te staan, zodat eigenaar Kevin Smit het kan beoordelen. Pas na zijn akkoord gaat het live.

## Werkwijze met branches (belangrijk)

| Branch | Wat | Waar te zien |
|---|---|---|
| `master` | **Live site.** Elke push gaat direct live. | www.smit-installatie-techniek.nl |
| `demo` | Redesign in uitvoering. Elke push gaat naar de demo. | demo.smit-installatie-techniek.nl (met wachtwoord) |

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

## Controle vóór elke PR

```bash
npm ci
npm run lint
npm run build   # moet slagen zonder fouten
```

Bij elke PR naar `demo` controleert Claude het volgende:

1. De build en lint slagen.
2. `git diff demo...<jouw-branch> --stat -- lib app/api app/sitemap.ts app/robots.ts next.config.ts package.json scripts .github` is leeg.
3. Er zijn geen metadata, JSON-LD, H1's, teksten of links gewijzigd.
4. Visuele check op desktop en mobiel.

Pas als alle vier de punten goed zijn, gaat de PR naar de demo.
