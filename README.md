# Cozy Brew

**Team 5 – Cozy Crew**

- Debora Rodriguez Montaldo
- Mitchell van der Linden
- Matthieu Hoogesteger
- Cheyenne Trommelen
- Yannick Veldhuisen
- Koen van de Wouw

## Projectbeschrijving

Cozy Brew is een website voor (deeltijd)studenten en werkenden die in hun drukke leven een rustige koffiezaak zoeken. De site laat met een menu dat altijd actueel is zien wat Cozy Brew aanbiedt. De bezoeker kan via de site een tafel reserveren, een bestelling plaatsen en via een contactformulier contact opnemen.

## Belangrijkste functies

| Pagina | Wat de bezoeker er kan doen |
|---|---|
| [Home](code/index.html) | Een eerste indruk krijgen: zien of Cozy Brew nu open is, een welkomsttekst met wisselende foto's, waar Cozy Brew voor staat en een carrousel met foto's. |
| [Menu](code/menu.html) | Alle producten bekijken met foto, omschrijving en prijs, en producten in de winkelwagen zetten. |
| [Contact](code/contact.html) | Het adres en e-mailadres vinden en een vraag stellen via het contactformulier. |
| [Reservering](code/reservering.html) | Een tafel reserveren met een datum, tijd, aantal personen en eventueel een opmerking. Op een gesloten dag krijgt de bezoeker een melding en er zijn alleen tijden binnen de openingstijden te kiezen. |
| [Werken bij](code/werkenbij.html) | Lezen wie Cozy Brew zoekt en naar welk e-mailadres een cv en motivatiebrief kunnen. |
| [Bestellen](code/bestelling.html) | De bestelling uit de winkelwagen afronden, of hier zelf producten kiezen en bestellen. |

Op elke pagina staan in de header twee knoppen: **Dark-Mode** voor een donkere weergave en **Makkelijker lezen** voor grotere tekst met meer ruimte. De browser onthoudt beide keuzes, ook op andere pagina's.

In de footer van elke pagina staan het adres, het e-mailadres en het copyright.

## Technische keuzes

- HTML, CSS en JavaScript zonder frameworks; één stylesheet (`style.css`) en per pagina een eigen script waar nodig.
- Alle producten en prijzen staan in [`menu-groep.json`](code/json/menu-groep.json) en worden met `fetch()` opgehaald (TO hoofdstuk 4).
- De winkelwagen staat in `sessionStorage`, de voorkeuren voor darkmode en "Makkelijker lezen" in `localStorage` (TO 3.1).
- Tekst van bezoekers komt met `textContent` op de pagina, nooit met `innerHTML` (TO 5.3).

Meer uitleg staat in het [technisch ontwerp](docs/technisch/technisch-ontwerp.md).

## Bekende beperkingen

Er is nog geen back-end: bestellingen, reserveringen en contactberichten worden niet opgeslagen of verstuurd. De overige beperkingen en de issues waarin ze worden opgelost staan in [hoofdstuk 6.2 van het technisch ontwerp](docs/technisch/technisch-ontwerp.md).

## Aangeboden producten

Producten die we aanbieden met de bijbehorende prijzen zijn te vinden in onze [JSON](code/json/menu-groep.json). 
Wanneer in de JSON de data zoals een prijs wordt aangepast, past het [menu](code/menu.html) zich automatisch aan.

Ook de [bestelpagina](code/bestelling.html) haalt de producten en prijzen uit dezelfde JSON ([#52](https://github.com/Deb-Summer-Beam/Koffiezaak/issues/52)). Een beheerder hoeft daardoor nooit iets in de HTML aan te passen: alles staat centraal in de JSON.

## Controle week 1

- **Datum controle:** 16-11-2026
- **Wat gecontroleerd:** `index.html` en `menu.html` via de [W3C HTML Validator](https://validator.w3.org/#validate_by_upload)
- **Resultaat:** `index.html`: 1 error, 1 warning (lege `<h1>`); `menu.html`: 1 error. De error is een `alt` op de link in plaats van op de afbeelding. Dezelfde code staat op alle 7 pagina's.
  ```html
  <a href="index.html" alt="terug naar homepage">
  <img src="../images/cozybrew_logo.png" alt="Logo van CozyBrew" class="logo">
  </a>
  ```
- **Links en afbeeldingen:** eerder getest, zie [testoverzicht week 3](docs/testing/deel1-testoverzicht.md): alle links werken en de homepagina is vanaf iedere pagina bereikbaar.
- **Vervolg:** issue [#72](https://github.com/Deb-Summer-Beam/Koffiezaak/issues/72) aangemaakt.

## Controle week 2

- **Datum controle:** 16-11-2026
- **Wat gecontroleerd:** `code/css/style.css` via de [W3C CSS Validator](https://jigsaw.w3.org/css-validator/#validate_by_upload); de HTML-bestanden zie Controle week 1.
- **Resultaat:** `style.css`: 0 errors, 0 warnings.
- **Verbetering:** de `alt` gaat van de logolink naar de afbeelding en beschrijft het doel van de link ("Cozy Brew, naar de homepagina"). Een schermlezer leest dan voor waar de link naartoe gaat, in plaats van alleen "Logo van CozyBrew".
- **Status:** opgelost in [#72](https://github.com/Deb-Summer-Beam/Koffiezaak/issues/72). De link heeft nu `aria-label="Terug naar homepage"` en de afbeelding houdt haar eigen `alt`.

## Ontwerp week 3

- **Voor wie:** (deeltijd)studenten en werkenden met een druk leven, zie [Projectbeschrijving](#projectbeschrijving) en de persona's in [hoofdstuk 2 van het ondernemingsplan](docs/project/ondernemingsplan-en-informatieplan.md).
- **Pagina's:** Home (`index.html`), Menu, Contact, Reservering, Werken bij en Bestellen. Een pagina "Over ons" staat nog in de sitemap maar is er niet, zie [#21](https://github.com/Deb-Summer-Beam/Koffiezaak/issues/21).
- **Navigatie:** iedere pagina heeft dezelfde `<nav>` in de header; het logo linkt terug naar de homepagina. Zie de [sitemap](docs/ontwerp/sitemap.png).
- In de lichte modus staan donkerbruine letters op Vanilla Latte. De knoppen en footer zijn Almond Milk.
- In de donkere modus (Soft Mocha) staan crèmekleurige letters op een donkerbruine achtergrond.
- De koppen en navigatie gebruiken Optima, met Candara als alternatief. De overige tekst gebruikt Avenir Next, met Avenir als alternatief. Als die ontbreken, kiest de browser Segoe UI of het standaard schreefloze lettertype.
- De onderstaande contrastwaarden gelden voor effen achtergronden. Voor normale tekst is de grens 4,5 op 1 (WCAG AA).

  | Onderdeel | Tekst | Achtergrond | Contrast |
  |---|---|---|---|
  | Licht · Pagina | `#503529` | `#B5A391` | 4,58 op 1 |
  | Licht · Header | `#503529` | `#B5A391` | 4,58 op 1 |
  | Licht · Navigatie | `#503529` | `#E5D2B7` | 7,56 op 1 |
  | Licht · Navigatie bij hover | `#E5D2B7` | `#6F4E37` | 5,05 op 1 |
  | Licht · Tekstvak | `#503529` | `#E5D2B7` | 7,56 op 1 |
  | Donker · Pagina | `#FFF1DF` | `#392B28` | 12,19 op 1 |
  | Donker · Header | `#FFF1DF` | `#503B35` | 9,37 op 1 |
  | Donker · Navigatie | `#FFF1DF` | `#76594C` | 5,72 op 1 |
  | Donker · Navigatie bij hover | `#392B28` | `#E5D2B7` | 9,18 op 1 |
  | Donker · Tekstvak | `#FFF1DF` | `#60483F` | 7,57 op 1 |

## Ontwerp week 4

- **Layoutkeuze:** de header en navigatie gebruiken **Flexbox** met `flex-wrap: wrap` en `gap`, zodat de knoppen op een smaller scherm doorlopen naar een volgende regel. Het menu gebruikt **Grid** met `repeat(auto-fill, minmax(220px, 1fr))`: er passen zoveel kaarten naast elkaar als het scherm toelaat, minimaal 220px breed. De formulieren voor bestellen en reserveren gebruiken Grid met vaste kolommen.
- **Breakpoints:** `max-width: 1024px` (tablet liggend / kleine laptop), `768px` (tablet staand) en `480px` (mobiel). Op mobiel is de header niet meer sticky, omdat die anders te veel schermruimte inneemt, en staan de formuliervelden onder elkaar.
- **Gecontroleerd op:** ongeveer 375, 768 en 1280 pixels breed, zie het [testoverzicht week 4](docs/testing/deel1-testoverzicht.md).

## API week 7

- **Databron:** het eigen bestand [`code/json/menu-groep.json`](code/json/menu-groep.json), opgehaald met `fetch()` in `laadProducten()` in [`script.js`](code/javascript/script.js).
- **Welke gegevens:** per product de naam, categorie, omschrijving, prijs en afbeelding. Dit past bij het project omdat het menu op één plek wordt bijgehouden (zie [Aangeboden producten](#aangeboden-producten)).
- **Sleutel of limiet:** geen; het is een lokaal bestand in de repository. Er staan geen wachtwoorden of geheime sleutels in de code.
- **Statussen:** tijdens het laden "Menu laden...", na succes het aantal geladen producten, bij een fout (`response.ok` is `false` of een netwerkfout) "Het menu kon niet worden geladen."
- **Sequentiediagram:** [verzoek, antwoord en foutafhandeling](docs/uml/week07-sequence.png).
- **Let op:** open `menu.html` via Live Server. Via `file://` (dubbelklikken in de Verkenner) blokkeert de browser de `fetch`.

## UML Week 9

Het componentdiagram laat zien uit welke onderdelen de website bestaat, hoe deze met elkaar verbonden zijn en welke onderdelen afhankelijk zijn van andere onderdelen.

- **Componentdiagram:** [Bekijk het componentdiagram](docs/uml/week09-component.png).
- **Bewerkbaar bestand:** [Open het draw.io-bestand](docs/uml/week09-component.drawio).

## Projectdocumenten

| Document | Link |
|---|---|
| Ondernemingsplan en informatieplan | [docs/project/ondernemingsplan-en-informatieplan.md](docs/project/ondernemingsplan-en-informatieplan.md) |
| Functioneel ontwerp | [docs/ontwerp/functioneel-ontwerp.md](docs/ontwerp/functioneel-ontwerp.md) |
| Technisch ontwerp | [docs/technisch/technisch-ontwerp.md](docs/technisch/technisch-ontwerp.md) |
| Moodboard | [docs/ontwerp/moodboard.png](docs/ontwerp/moodboard.png) |
| Sitemap | [docs/ontwerp/sitemap.png](docs/ontwerp/sitemap.png) |
| Wireframes | [home](design/wireframes/wireframe-home.png) en [menu](design/wireframes/wireframe-menu.png) |
| Use-case-diagram (week 3) | [docs/uml/week03-usecase-start.png](docs/uml/week03-usecase-start.png) |
| Activiteitendiagram (week 5) | [docs/uml/week05-activity.png](docs/uml/week05-activity.png) |
| Sequentiediagram (week 7) | [docs/uml/week07-sequence.png](docs/uml/week07-sequence.png) |
| Componentdiagram (week 9) | [docs/uml/week09-component.png](docs/uml/week09-component.png) |
| Testoverzicht deel 1 | [docs/testing/deel1-testoverzicht.md](docs/testing/deel1-testoverzicht.md) |
| Activiteitendiagram bestelproces | [docs/uml/activity-bestelproces-volledig.png](docs/uml/activity-bestelproces-volledig.png) |
| Plan van aanpak | [docs/project/Plan van aanpak - CozyBrew.docx](docs/project/Plan%20van%20aanpak%20-%20CozyBrew.docx) |
| Testoverzicht deel 2 | [docs/testing/deel2-testoverzicht.md](docs/testing/deel2-testoverzicht.md) |
| Securitycheck en tests week 13 | [docs/testing/week13-securitycheck.md](docs/testing/week13-securitycheck.md) |
| Testverslagen per issue | [#52](docs/testing/issue-52-centrale-productgegevens/issue-52-testverslag.md), [#56](docs/testing/issue-56-menukaart/issue-56-testverslag.md), [#60](docs/testing/issue-60-winkelwagen-menukaart/issue-60-testverslag.md) |

## Projectstructuur

```text
Koffiezaak/
├── README.md
├── code/                 de website
│   ├── *.html            de pagina's (index, menu, contact, reservering, bestelling, werkenbij)
│   ├── css/style.css     opmaak voor alle pagina's
│   ├── javascript/
│   │   ├── script.js         alle pagina's: menu, openingstijden, darkmode en makkelijker lezen
│   │   ├── bestellen.js      bestelpagina
│   │   ├── reserveren.js     reserveringspagina
│   │   ├── contact.js        contactpagina
│   │   ├── validatie.js      module: controle van formuliervelden
│   │   └── tafel.js          module: controle van tafels
│   └── json/
│       ├── menu-groep.json       alle producten en prijzen
│       └── openingstijden.json   openingstijden en sluitingsdagen
├── images/               logo, foto's en productfoto's (images/Producten)
├── design/wireframes/    wireframes van de home- en menupagina
└── docs/
    ├── project/          ondernemingsplan, informatieplan en plan van aanpak
    ├── ontwerp/          functioneel ontwerp, moodboard en sitemap
    ├── technisch/        technisch ontwerp
    ├── uml/              use-case-, activiteiten- en sequentiediagram
    ├── testing/          testoverzichten, securitycheck en testverslagen per issue
    ├── ai-terugblik/     terugblik op AI-gebruik per teamlid
    └── tools/            hulpmiddelen: md-naar-pdf en planningsoverzicht
```

## Installatie en gebruik

1. Clone de repository:
   ```bash
   git clone https://github.com/Deb-Summer-Beam/Koffiezaak.git
   ```
2. Open de map `Koffiezaak` in Visual Studio Code.
3. Installeer de extensie **Live Server** als je die nog niet hebt.
4. Klik met de rechtermuisknop op `code/index.html` en kies **Open with Live Server**.

Open de pagina's niet door te dubbelklikken in de Verkenner. Via `file://` blokkeert de browser het ophalen van `menu-groep.json`, en dan laadt het menu niet.

## Geplande uitbreidingen

- Een AI-chatbot die vragen beantwoordt op basis van het actuele menu, zie [hoofdstuk 1 van het ondernemingsplan](docs/project/ondernemingsplan-en-informatieplan.md)
- Bestellingen, reserveringen en contactberichten echt opslaan of versturen (back-end); dit valt nu buiten het project