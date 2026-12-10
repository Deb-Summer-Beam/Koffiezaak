
# COZYBREW — VOORTGANG UPGRADE 1.0

## Projectgegevens
- Project: CozyBrew Upgrade 1.0
- Repositorymap: Koffiezaak-upgrade-1.0
- Huidige branch: debora/cozy-brew-upgrade-1.0
- Werkomgeving: VS Code
- Werkwijze: stap voor stap aanpassen, testen en controleren.
- Belangrijk: niet committen, pushen of mergen voordat alles gecontroleerd is.

## 1. Homepage — uitgevoerd
- Header en knoppen verbeterd.
- Openingstijden compacter gemaakt.
- Dark-Mode en Makkelijker lezen getest.
- Wisselende koffiebanner hersteld en getest.
- Onderste fotocarrousel hersteld.
- Zes ontbrekende afbeeldingen teruggehaald.
- Introductietekst en koppen kleiner en netter gemaakt.
- Typewriter-opmaak verbeterd.
- Homepage en navigatie gecontroleerd.

## 2. Home-knoppen
- Home-links teruggevonden in de securitycheck-branch.
- Een zichtbare Home-knop toegevoegd aan de overige pagina's.
- Alle vijf Home-knoppen getest in de browser: GESLAAGD.
- Bestelling, Contact, Menu, Reservering en Werken bij navigeren correct naar index.html.

## 3. Pagina Over ons
- Besloten dat de pagina niet wordt gebruikt.
- Geen verwijzingen naar about_us.html gevonden in gevolgde projectbestanden.
- code/about_us.html verwijderd met git rm.
- Verwijdering staat klaar voor commit.

## 4. Git-controles
- git diff --check: GESLAAGD.
- Animatie koffieSchuiven gevonden in code/css/style.css.
- Functie wisselKoffieFoto gevonden in code/javascript/script.js.
- Geen verwijzingen naar tijdelijke Issue #55-bestandsnamen gevonden.

## 5. Tijdelijke bestanden
Nog aanwezig:
- code/css/style-backup-before-issue55.css
- homepage-issue55.css
- homepage-issue55.js

Deze bestanden niet meenemen in de uiteindelijke commit.
Eerst veilig controleren en daarna opruimen.

## 6. Afbeeldingen
Zes herstelde afbeeldingen staan nog als untracked in Git.
Deze moeten bij de uiteindelijke commit worden meegenomen.

## 7. Openstaande werkzaamheden
- Home-knoppen definitief controleren.
- Tijdelijke bestanden veilig opruimen.
- Git-status opnieuw controleren.
- Gewenste bestanden selecteren voor commit.
- Laatste functionele controle uitvoeren.
- Pas daarna committen en eventueel pushen.

## 8. Laatste hervatpunt
De controle op verwijzingen naar tijdelijke bestandsnamen is uitgevoerd.
Er zijn geen overeenkomsten gevonden.

HUIDIGE STAP:
Voortgangsbestand VOORTGANG-COZYBREW.md aanmaken en opslaan.

VOLGENDE STAP:
Tijdelijke bestanden veilig opruimen, zonder projectcode of afbeeldingen te verliezen.

## 9. Mijn vaste afspraken
- Eén stap tegelijk.
- Eerst controleren, dan wijzigen.
- Na wijzigingen testen.
- Geen ongevraagde Git-acties.
- Bestaande werkende code beschermen.
- Belangrijke beslissingen en testresultaten in dit bestand bijwerken.

MOOI + WERKEND = HANDEN THUIS!
VS CODE = WERKPLAATS, GITHUB 


## 10. Opmaakverbeteringen en uniforme footer — uitgevoerd

### 10.1 Algemene huisstijl
- De warme bruine en crèmekleurige huisstijl verder doorgevoerd.
- Achtergrondkleuren van de pagina's op elkaar afgestemd.
- Tekstgroottes, witruimte, randen en knoppen verbeterd.
- De bestaande navigatie en werkende functionaliteit behouden.

### 10.2 Contactpagina
- Achtergrond en twee contactkaders aangepast.
- Invoervelden voorzien van lichte achtergrond en bruine randen.
- Verstuurknop aangepast aan de navigatieknoppen.
- E-mailadres bruin, onderstreept en vet weergegeven.

### 10.3 Reserveringspagina
- Formulier en invoervelden visueel verbeterd.
- Ruimte en uitlijning gecontroleerd.
- Focus-visible toegevoegd voor toetsenbordnavigatie.
- Reserveringsknop in de huisstijl gebracht.

### 10.4 Werken bij
- Achtergrondkleur aangepast.
- Te grote koppen en overmatige witruimte verminderd.
- Tekstbreedte en uitlijning verbeterd.
- Teksten compacter en professioneler gemaakt.
- Onderdelen 'Wat zoeken wij?' en 'Zo solliciteer je' verbeterd.
- E-mailadres aangepast aan de bruine huisstijl.

### 10.5 Bestelpagina
- Achtergrondkleur en formulierkader aangepast.
- Formulierrand afgestemd op de navigatieknoppen.
- Sterrenrand dezelfde bruine kleur gegeven.
- Overbodige emoji's verwijderd.
- Invoervelden en knoppen visueel gecontroleerd.
- Bestaande bestelfunctionaliteit behouden voor latere tests.

### 10.6 Uniforme footer
- Footer toegevoegd aan alle zes pagina's.
- Crèmekleurige achtergrond gebruikt.
- E-mailadres links geplaatst: info@cozybrew.nl.
- Copyright gecentreerd: © 2026 CozyBrew.
- Fictief telefoonnummer rechts geplaatst: 06 1234 1234.
- Uitlijning en vormgeving in de browser gecontroleerd.

### 10.7 Git en GitHub
- Zeven gewijzigde bestanden gecontroleerd en gestaged.
- Commit aangemaakt:
  9aa6db8 — CozyBrew Upgrade 1.0: opmaak en footer verbeterd
- Push naar debora/cozy-brew-upgrade-1.0: GESLAAGD.
- GitHub-branchbeveiliging is actief.
- Push is toegestaan via de ingestelde uitzondering.

### 10.8 Nog te doen
- Functionaliteit van de pagina's uitgebreid testen.
- Responsive weergave op verschillende schermformaten controleren.
- Dark-Mode en Makkelijker lezen opnieuw controleren na de opmaakwijzigingen.
- Toegankelijkheid en formuliergedrag controleren.
- Eventuele verbeteringen afzonderlijk uitvoeren en testen.

STATUS: Opmaakverbeteringen en uniforme footer afgerond.
VOLGENDE FASE: Testen en kwaliteitscontrole.


## 11. Testen en kwaliteitscontrole — CozyBrew Upgrade 1.0

### 11.1 Dark-Mode
- Dark-Mode gecontroleerd op alle zes pagina's:
  - Homepage
  - Menu
  - Contact
  - Reservering
  - Werken bij
  - Bestelling plaatsen
- Achtergrondkleuren en contrasten verbeterd.
- Invoervelden op de reserverings- en bestelpagina beter leesbaar gemaakt.
- Tekstkleur van het berichtveld op de contactpagina gecorrigeerd.

STATUS: Geslaagd.

### 11.2 Makkelijker lezen
- De functie Makkelijker lezen op alle zes pagina's getest.
- De functie werkt op alle gecontroleerde pagina's.

STATUS: Geslaagd.

### 11.3 Bestelformulier — JavaScript
- Producten toevoegen aan de winkelwagen getest.
- Aantallen rechtstreeks wijzigen in de winkelwagen toegevoegd.
- Productprijzen en totaalbedrag worden automatisch herberekend.
- Ongeldige aantallen worden afgewezen.
- Product verwijderen na een aantalwijziging getest.
- Controleoverzicht wordt gewist wanneer de bestelling verandert.
- Controleoverzicht kan opnieuw worden opgebouwd met de actuele bestelling.
- Test met meerdere verschillende producten uitgevoerd.
- Emoji's uit de koppen van het controleoverzicht verwijderd.

STATUS: Uitgevoerde tests geslaagd.

### 11.4 Bestelformulier — Vormgeving
- Aantalveld toegevoegd aan iedere winkelwagenregel.
- Aantalvelden compacter gemaakt.
- Winkelwagenregels ingedeeld met CSS Grid.
- Productnamen, aantalvelden en verwijderknoppen uitgelijnd.
- Bestaande vormgeving en kleuren behouden.

STATUS: Desktopweergave gecontroleerd en goedgekeurd.

### 11.5 Knopanimaties
- Zwevende hoverbeweging toegevoegd.
- Gouden Pulse-animatie toegevoegd.
- Klikanimatie toegevoegd.
- Hoverkleur verfijnd met Koninklijk Goud (#D4AF37).
- Animaties toegepast op:
  - Toevoegen aan bestelling
  - Bestelling plaatsen
  - Reservering plaatsen
  - Verstuur op de contactpagina
- Afwijkende hoverkleur van de contactknop gecorrigeerd.

STATUS: Animaties getest en voorlopig goedgekeurd.
VERBETERPUNT: Definitieve kleur- en animatieafwerking kan later plaatsvinden.

### 11.6 Testdocumentatie
- Aantal wijzigen van 1 naar 3 cappuccino's: € 10,50.
- Aantal wijzigen van 3 naar 2 cappuccino's: € 7,00.
- Product verwijderen na aantalwijziging: totaal € 0,00.
- Meerdere producten: 3 cappuccino's en 1 espresso, totaal € 13,00.
- Na verwijderen espresso: totaal € 10,50.
- Screenshots vastgelegd:
  - [Test_Aantal_Wijzigen_Voor.png](docs/testing/functionele-tests/Test_Aantal_Wijzigen_Voor.png)
  - [Test_Aantal_Wijzigen_Na.png](docs/testing/functionele-tests/Test_Aantal_Wijzigen_Na.png)

STATUS: Uitgevoerde tests geslaagd en screenshots vastgelegd.

### 11.7 Nog te doen
- Responsive weergave op mobiele schermen controleren.
- Winkelwagen met CSS Grid op kleinere schermformaten testen.
- Overige functionele eindtests uitvoeren.
- Formuliergedrag en toegankelijkheid verder controleren.
- Eventuele laatste visuele verbeteringen uitvoeren.
- Git-wijzigingen controleren, committen en pushen naar de eigen branch.

STATUS: Functionele verbeteringen en uitgevoerde controles geslaagd.
VOLGENDE FASE: Responsive eindcontrole en GitHub-update.

---

## 12. Functionele en responsive eindcontrole

### 12.1 Homepage

#### 12.1.1 Doel van de eindcontrole

Het controleren van de functionaliteit, vormgeving,
responsive weergave en toegankelijkheid van de homepage
van CozyBrew Upgrade 1.0.

De controles zijn lokaal uitgevoerd met Live Server,
Chrome DevTools en handmatige gebruikersinteracties.

#### 12.1.2 Visuele desktopcontrole (12.1A)

De volgende onderdelen zijn gecontroleerd:

- Openingstijden.
- Positionering van het CozyBrew-logo.
- Dark-Mode en Makkelijker lezen.
- Wisselende bannerafbeeldingen.
- Uitlijning van de zes navigatieknoppen.
- Typewriter-effect.
- Welkomsttekst.
- Fotocarrousel.
- Contactgegevens en footer.

RESULTAAT: Geslaagd.

**Testbewijs:**

- [Header en banner](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1A-homepage-desktop-header.png)
- [Navigatie en welkomstgedeelte](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1A-homepage-desktop-content.png)
- [Fotocarrousel en footer](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1A-homepage-desktop-footer.png)

#### 12.1.3 Animaties (12.1B)

Handmatig gecontroleerd:

- Bannerafbeeldingen wisselen automatisch.
- Overgangen tussen afbeeldingen verlopen vloeiend.
- Het typewriter-effect schrijft en verwijdert teksten.
- De fotocarrousel beweegt automatisch van rechts
  naar links.

RESULTAAT: Geslaagd.

De bewegingen zijn handmatig beoordeeld, omdat
statische screenshots geen volledige animatie
kunnen aantonen.

#### 12.1.4 Navigatie (12.1C)

Alle zes navigatieknoppen zijn getest:

- Home.
- Menu.
- Contact us.
- Reservering.
- Werken bij.
- Bestelling plaatsen.

Alle knoppen openen de bijbehorende pagina.
Terugkeren naar de homepage werkt correct.

RESULTAAT: Geslaagd.

#### 12.1.5 Dark-Mode (12.1D)

Gecontroleerd op alle zes pagina's.

- Dark-Mode kan worden geactiveerd en gedeactiveerd.
- Achtergrondkleuren worden aangepast.
- Navigatieknoppen blijven leesbaar.
- Afbeeldingen blijven zichtbaar.
- Welkomsttekst en footer blijven leesbaar.

RESULTAAT: Functioneel geslaagd.

VERBETERPUNT VP-01:

De bruine letters van het CozyBrew-logo hebben
weinig contrast met de donkere achtergrond.
Dit wordt tijdens de visuele verbeterfase onderzocht.

**Testbewijs:**

- [Dark-Mode bovenkant](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1D-homepage-dark-mode.png)
- [Dark-Mode onderkant](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1D-homepage-dark-mode-footer.png)

#### 12.1.6 Makkelijker lezen (12.1E)

Gecontroleerd op alle zes pagina's.

- Tekstgrootte wordt aangepast.
- Letterafstand wordt vergroot.
- Navigatieknoppen passen zich aan de tekst aan.
- Teksten blijven binnen de zichtbare elementen.

RESULTAAT: Functioneel geslaagd.

**Testbewijs:**

- [Makkelijker lezen](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1E-homepage-makkelijker-lezen.png)

#### 12.1.7 Toetsenbordbediening (12.1F)

De toetsenbordbediening is handmatig gecontroleerd
op alle pagina's en invoervelden.

- Navigeren met Tab.
- Terugnavigeren met Shift + Tab.
- Activeren van navigatieknoppen met Enter.
- Zichtbare focusindicatie.
- Logische focusvolgorde.

RESULTAAT: Geslaagd.

**Testbewijs:**

- [Zichtbare toetsenbordfocus](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1F-homepage-tabfocus.png)

#### 12.1.8 Responsive weergave (12.1G)

De homepage is gecontroleerd met de
Responsive Device Toolbar van Chrome DevTools.

| Schermformaat | Apparaat | Resultaat |
|---|---|---|
| 1440 x 900 px | Desktop | Geslaagd |
| 1024 x 768 px | Kleine laptop | Geslaagd |
| 768 x 1024 px | Tablet | Geslaagd |
| 375 x 812 px | Smartphone | Geslaagd |
| 320 x 568 px | Kleine smartphone | Geslaagd |

**Bevindingen:**

- De header past zich aan de schermbreedte aan.
- Het logo blijft gecentreerd.
- De navigatie verandert van zes naar twee
  en vervolgens naar één kolom.
- Op 320 px worden de toegankelijkheidsknoppen
  onder elkaar geplaatst.
- De bannerafbeeldingen passen zich aan.
- De welkomsttekst blijft leesbaar.
- De fotocarrousel blijft zichtbaar.
- De footer blijft binnen de mobiele schermweergave.

RESULTAAT: Geslaagd voor de homepage.

**Testbewijs:**

- [Desktop 1440 px](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1G-homepage-1440px.png)
- [Laptop 1024 px](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1G-homepage-1024px.png)
- [Tablet 768 px](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1G-homepage-768px.png)
- [Smartphone 375 px](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1G-homepage-375px.png)
- [Smartphone 320 px](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1G-homepage-320px.png)
- [Mobiele footer 320 px](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1G-homepage-320px-footer.png)

#### 12.1.9 Consolecontrole en debugging (12.1H)

Tijdens de consolecontrole zijn twee externe
foutmeldingen aangetroffen.

**Foutmelding 1:**

- Melding: Permissions policy violation:
  unload is not allowed in this document.
- Bestand: NSSS_CS.js.
- Herkomst: Norton Safe Search.

**Foutmelding 2:**

- Melding: CS WAX not initialized.
- Bestand: ContentIsolatedWorld.js.
- Herkomst: Norton AntiTrack.

**Uitgevoerd debuggingonderzoek:**

1. Foutmeldingen in de Console onderzocht.
2. Call Stack van de eerste melding bekeken.
3. Bijbehorende JavaScript-bestanden geopend
   in het tabblad Sources.
4. De herkomst gecontroleerd via Content scripts.
5. Vastgesteld dat beide bestanden afkomstig
   zijn van externe browserextensies.

De precieze interne oorzaak van de tweede
foutmelding is niet vastgesteld.

In de eigen CozyBrew-code zijn tijdens deze
consolecontrole geen foutmeldingen waargenomen.

Er zijn geen wijzigingen aangebracht aan de
websitecode of de beveiligingssoftware.

RESULTAAT: Geslaagd voor de eigen applicatie.

**Testbewijs:**

- [Consoleoverzicht](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1H-homepage-console.png)
- [Onderzoek Norton Safe Search](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1H-homepage-console-norton-safe-search.png)
- [Onderzoek Norton AntiTrack](docs/testing/upgrade-1.0-eindcontrole/12.1-homepage/12.1H-homepage-console-norton-antitrack.png)

#### 12.1.10 Samenvatting testresultaten

| Test | Onderdeel | Resultaat |
|---|---|---|
| 12.1A | Visuele desktopcontrole | Geslaagd |
| 12.1B | Animaties | Geslaagd |
| 12.1C | Navigatie | Geslaagd |
| 12.1D | Dark-Mode | Geslaagd met verbeterpunt |
| 12.1E | Makkelijker lezen | Geslaagd |
| 12.1F | Toetsenbordbediening | Geslaagd |
| 12.1G | Responsive weergave | Geslaagd |
| 12.1H | Consolecontrole | Geslaagd voor eigen applicatie |

#### 12.1.11 Openstaande verbeterpunten

| Code | Onderdeel | Bevinding | Status |
|---|---|---|---|
| VP-01 | Dark-Mode | Laag contrast van het logo | Open |
| VP-02 | Menukaart | Productkaarten te smal op mobiele schermen | Open |

Tijdens de aanvullende mobiele controle is
vastgesteld dat de productkaarten op de menukaart
bij 320 px te smal worden, waardoor teksten
en prijzen worden afgesneden.

Dit probleem wordt behandeld in hoofdstuk 12.2.

**Foutbewijs VP-02:**

- [Menukaart 320 px vóór verbetering](docs/testing/upgrade-1.0-eindcontrole/12.2-menukaart/12.2G-menukaart-320px-voor.png)

#### 12.1.12 Conclusie

De functionele en responsive eindcontrole van
de homepage is uitgevoerd.

Alle acht testonderdelen zijn beoordeeld.
Er zijn zestien screenshots vastgelegd.

De eigen applicatie vertoonde tijdens de
consolecontrole geen foutmeldingen.

Het logocontrast in Dark-Mode blijft een
openstaand visueel verbeterpunt.

Een responsive probleem op de menukaart is
vastgesteld en afzonderlijk gedocumenteerd.

De websitecode is tijdens deze testfase
niet gewijzigd.

STATUS: Homepage getest en gedocumenteerd.

VOLGENDE FASE: 12.2 Menukaart.

---

### 12.2 Menukaart

#### 12.2.1 Vastgestelde responsive fout (VP-02)

Tijdens de responsive eindcontrole is vastgesteld
dat de productkaarten op kleine schermen te smal
werden weergegeven.

Op een schermbreedte van 320 px bleven vier
productkaarten naast elkaar staan.

Hierdoor waren productnamen, omschrijvingen,
afbeeldingen en prijzen onvoldoende zichtbaar.

**Foutbewijs:**

- [Menukaart 320 px vóór verbetering](docs/testing/upgrade-1.0-eindcontrole/12.2-menukaart/12.2G-menukaart-320px-voor.png)

#### 12.2.2 Oorzaak

De CSS-selector `.producten-grid` gebruikte
een vaste indeling van vier kolommen.

De bestaande responsive CSS paste deze
kolomindeling onvoldoende aan op kleinere
schermformaten.

#### 12.2.3 Uitgevoerde verbetering

Bestand: `code/css/style.css`.

Aan het einde van de stylesheet zijn media
queries toegevoegd voor `.producten-grid`.

De productkaarten worden nu als volgt weergegeven:

- Boven 1024 px: vier kolommen.
- Vanaf 769 tot en met 1024 px: drie kolommen.
- Vanaf 481 tot en met 768 px: twee kolommen.
- Tot en met 480 px: één kolom.

Daarnaast is de padding van `.menu-categorie`
op kleine schermen aangepast naar 15 px.

De bestaande desktopindeling is behouden.

#### 12.2.4 Responsive hertest (12.2G)

| Schermformaat | Verwachte kolommen | Werkelijke kolommen | Resultaat |
|---|---|---|---|
| 1440 x 900 px | 4 | 4 | Geslaagd |
| 1024 x 768 px | 3 | 3 | Geslaagd |
| 768 x 1024 px | 2 | 2 | Geslaagd |
| 375 x 812 px | 1 | 1 | Geslaagd |
| 320 x 568 px | 1 | 1 | Geslaagd |

De kolomindeling is op alle vijf schermformaten
visueel gecontroleerd.

**Testbewijs:**

- [Desktop 1440 px](docs/testing/upgrade-1.0-eindcontrole/12.2-menukaart/12.2G-menukaart-1440px-na.png)
- [Laptop 1024 px](docs/testing/upgrade-1.0-eindcontrole/12.2-menukaart/12.2G-menukaart-1024px-na.png)
- [Tablet 768 px](docs/testing/upgrade-1.0-eindcontrole/12.2-menukaart/12.2G-menukaart-768px-na.png)
- [Smartphone 375 px](docs/testing/upgrade-1.0-eindcontrole/12.2-menukaart/12.2G-menukaart-375px-na.png)
- [Smartphone 320 px](docs/testing/upgrade-1.0-eindcontrole/12.2-menukaart/12.2G-menukaart-320px-na.png)

#### 12.2.5 Hertest oorspronkelijke fout

De categorie Frisdrank & andere dranken is
opnieuw gecontroleerd op 320 x 568 px.

| Controlepunt | Vóór verbetering | Na verbetering |
|---|---|---|
| Kolomindeling | Vier kolommen | Eén kolom |
| Productafbeelding | Te smal | Goed zichtbaar |
| Productnaam | Afgesneden | Volledig leesbaar |
| Omschrijving | Afgesneden | Volledig leesbaar |
| Prijs | Onvoldoende zichtbaar | Volledig zichtbaar |
| Winkelwagenknop | Onvoldoende ruimte | Volledig zichtbaar |

RESULTAAT: Geslaagd.

**Vergelijkend testbewijs:**

- [Vóór verbetering](docs/testing/upgrade-1.0-eindcontrole/12.2-menukaart/12.2G-menukaart-320px-voor.png)
- [Na verbetering](docs/testing/upgrade-1.0-eindcontrole/12.2-menukaart/12.2G-menukaart-320px-frisdrank-na.png)

VP-02: Responsive weergavefout opgelost.

De functionele werking van de winkelwagenknoppen
wordt afzonderlijk getest.

#### 12.2.6 Toekomstige CSS-refactoring (VP-03)

Tijdens het onderzoeken van de stylesheet is
besloten om op een later moment een afzonderlijke
CSS-refactoring uit te voeren.

Doel: de stylesheet overzichtelijker,
onderhoudbaarder en eenvoudiger maken.

Geplande werkzaamheden:

- Dubbele CSS-regels opsporen en samenvoegen.
- Overbodige CSS-regels identificeren en verwijderen.
- Media queries logisch organiseren.
- Terugkerende kleuren en waarden centraliseren
  met CSS-variabelen.
- CSS structureren per pagina en component.
- Bestaande functionaliteit en vormgeving behouden.
- Na iedere wijziging regressietests uitvoeren.
- Alle vijf schermformaten opnieuw controleren.

Deze werkzaamheden worden uitgevoerd tijdens
een afzonderlijke verbeterfase.

#### 12.2.7 Overzicht verbeterpunten

| Code | Verbeterpunt | Status |
|---|---|---|
| VP-01 | Logocontrast in Dark-Mode | Open |
| VP-02 | Responsive productkaarten | Opgelost |
| VP-03 | CSS-refactoring en vereenvoudiging | Gepland |

STATUS: Responsive verbetering menukaart
uitgevoerd en gedocumenteerd.

Zeven screenshots vastgelegd.

VOLGENDE STAP: Functionele controle menukaart
en winkelwagenintegratie.

### 12.3 Bestelpagina — Centrale productgegevens

#### 12.3.1 Doel

Het doel van deze verbetering is om de bestelpagina
gebruik te laten maken van één centrale gegevensbron
voor alle producten, categorieën en prijzen.

Hierdoor hoeven productgegevens niet langer op
meerdere plaatsen handmatig te worden onderhouden.

#### 12.3.2 Beginsituatie

De bestelpagina bevatte oorspronkelijk:

- 19 handmatig vastgelegde producten in bestelling.html.
- Drie handmatig aangemaakte productcategorieën.
- Een afzonderlijk prijsobject in bestellen.js.
- Dubbele opslag van productgegevens.
- Een beperkt productaanbod ten opzichte van de menukaart.

Deze situatie vergrootte de kans op verschillen tussen
productnamen, prijzen en het beschikbare assortiment.

#### 12.3.3 Uitgevoerde verbeteringen

- Productgegevens ophalen vanuit json/menu-groep.json.
- Het assortiment uitbreiden van 19 naar 40 producten.
- Vijf productcategorieën dynamisch aanmaken.
- Unieke categorieën verzamelen met map(), new Set()
  en de spread-operator.
- Producten per categorie selecteren met filter().
- Productopties aanmaken met geneste for...of-loops.
- HTML-elementen veilig aanmaken met createElement()
  en textContent.
- Productgegevens en prijzen ophalen met find().
- Controleren of het gekozen product bestaat.
- Foutmeldingen weergeven wanneer de JSON niet geladen
  kan worden.
- De toegankelijkheid van de productkeuzelijst behouden.
- De 19 oude productopties uit de HTML verwijderen.
- Het oude prijsobject uit JavaScript verwijderen.

De bestelpagina maakt hierdoor gebruik van één centrale
gegevensbron (Single Source of Truth).

#### 12.3.4 Overzicht productcategorieën

| Categorie | Aantal producten |
|---|---:|
| Koffie | 8 |
| Thee | 8 |
| Dranken | 7 |
| Gebak | 12 |
| Andere dranken | 5 |
| **Totaal** | **40** |

#### 12.3.5 Functionele tests en regressietests

Na de implementatie van de centrale productgegevens
is gecontroleerd of de bestaande functionaliteiten
van de bestelpagina correct blijven werken.

##### Test A — Productgegevens ophalen

- De centrale JSON wordt succesvol geladen.
- Alle 40 producten zijn beschikbaar.
- De producten worden verdeeld over vijf categorieën.

Resultaat: Geslaagd.

[Screenshot test A](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3A-bestelling-json-40-producten.png)

##### Test B — Bestaand product bestellen

- Drie cappuccino's toegevoegd.
- Stukprijs: €3,50.
- Verwacht totaal: €10,50.
- Werkelijk totaal: €10,50.

Resultaat: Geslaagd.

[Screenshot test B](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3B-bestelling-bestaand-product.png)

##### Test C — Nieuw JSON-product bestellen

- Twee Verse Jus d'Orange toegevoegd.
- Stukprijs: €3,00.
- Subtotaal: €6,00.
- Totaal inclusief de drie cappuccino's: €16,50.

Resultaat: Geslaagd.

[Screenshot test C](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3C-bestelling-nieuw-json-product.png)

##### Test D1 — Hetzelfde product opnieuw toevoegen

- Eén extra cappuccino toegevoegd via de productkeuzelijst.
- Het product verschijnt als afzonderlijke bestelregel.
- Het totaalbedrag wordt aangepast naar €20,00.

Resultaat: Geslaagd.

[Screenshot test D1](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3D1-bestelling-product-opnieuw-toevoegen.png)

##### Test D2 — Aantal wijzigen in het winkelmandje

- De afzonderlijke extra cappuccino-regel verwijderd.
- Het oorspronkelijke aantal cappuccino's gewijzigd
  van drie naar vier.
- Subtotaal cappuccino's: €14,00.
- Subtotaal Verse Jus d'Orange: €6,00.
- Totaal bestelling: €20,00.

Resultaat: Geslaagd.

[Screenshot test D2](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3D2-bestelling-aantal-wijzigen.png)

##### Test E — Product verwijderen

- De twee Verse Jus d'Orange verwijderd.
- De vier cappuccino's blijven behouden.
- Het totaalbedrag wordt aangepast naar €14,00.

Resultaat: Geslaagd.

[Screenshot test E](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3E-bestelling-product-verwijderen.png)

##### Test F — Winkelmandje volledig leegmaken

- De laatste bestelregel verwijderd.
- Het winkelmandje bevat geen bestelregels meer.
- Het totaalbedrag wordt teruggezet naar €0,00.

Resultaat: Geslaagd.

[Screenshot test F](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3F-bestelling-winkelmandje-leeg.png)

#### 12.3.6 Hertests na het opruimen

Na het verwijderen van de 19 handmatig vastgelegde
producten uit bestelling.html en het oude prijsobject
uit bestellen.js zijn aanvullende hertests uitgevoerd.

Het doel hiervan is om te controleren of de bestelpagina
volledig zelfstandig werkt vanuit de centrale JSON-bron.

##### Test G1 — Productkeuzelijst na het opruimen

- De bestelpagina opnieuw geladen.
- De vijf productcategorieën zijn beschikbaar.
- Alle 40 producten zijn aanwezig.
- Productnamen en prijzen worden correct weergegeven.
- De keuzelijst werkt zonder handmatig vastgelegde
  productopties in de HTML.

Resultaat: Geslaagd.

[Screenshot test G1](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3G1-bestelling-keuzelijst-na-opruimen.png)

Opmerking: vanwege de lengte van de productkeuzelijst
kunnen niet alle 40 producten tegelijkertijd op één
screenshot worden weergegeven. De volledige lijst
is handmatig gecontroleerd.

##### Test G2 — Prijsberekening na het opruimen

Twee producten geselecteerd die niet in de oorspronkelijke
handmatig vastgelegde prijslijst aanwezig waren.

| Product | Aantal | Stukprijs | Subtotaal |
|---|---:|---:|---:|
| Cinnamon roll | 2 | €3,75 | €7,50 |
| Matcha Latte | 3 | €3,50 | €10,50 |
| **Totaal** | **5** | | **€18,00** |

- Verwacht totaalbedrag: €18,00.
- Werkelijk totaalbedrag: €18,00.
- De prijsberekening werkt zonder het oude prijsobject.

Resultaat: Geslaagd.

[Screenshot test G2](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3G2-bestelling-prijsberekening-na-opruimen.png)

Beide hertests bevestigen dat de productkeuzelijst
en de prijsberekening functioneren vanuit één centrale
gegevensbron (Single Source of Truth).

#### 12.3.7 Negatieve test en foutafhandeling

Om de betrouwbaarheid van de centrale JSON-koppeling
te controleren, is bewust een fout veroorzaakt.

Het oorspronkelijke bestandspad in de fetch-aanroep
is tijdelijk gewijzigd van json/menu-groep.json
naar json/menu-test.json.

Het oorspronkelijke JSON-bestand is hierbij niet
gewijzigd of verwijderd.

##### Test H1 — Zichtbare foutmelding

Verwacht resultaat:

- De productgegevens worden niet geladen.
- De standaardoptie blijft beschikbaar.
- Het formulier blijft zichtbaar.
- De gebruiker ontvangt een begrijpelijke foutmelding.

Werkelijk resultaat:

De productkeuzelijst bevat uitsluitend de standaardoptie.
Onder de keuzelijst verschijnt de volgende foutmelding:

"De producten konden niet worden geladen."

De foutmelding wordt veilig weergegeven met textContent.
Het foutmeldingselement beschikt over role="alert"
en is via aria-describedby gekoppeld aan de keuzelijst.

Resultaat: Geslaagd.

[Screenshot test H1](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3H1-bestelling-json-foutmelding.png)

##### Test H2 — Consolecontrole bij JSON-fout

De ontwikkelaarstools zijn geopend om te controleren
of de technische fout correct wordt afgehandeld.

De volgende verwachte foutmeldingen zijn vastgesteld:

- HTTP 404 (Not Found).
- Error: Productgegevens konden niet worden geladen.

De HTTP 404-fout wordt veroorzaakt door het tijdelijk
gebruikte, niet-bestaande JSON-bestand.

De eigen JavaScript-foutmelding bevestigt dat de
foutafhandeling via try...catch wordt uitgevoerd.

Daarnaast zijn enkele meldingen zichtbaar die
vermoedelijk afkomstig zijn van browserextensies.
Deze zijn niet opnieuw afzonderlijk onderzocht.

Resultaat: Geslaagd.

[Screenshot test H2](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3H2-bestelling-json-console-fout.png)

De negatieve test bevestigt dat een ontbrekend
JSON-bestand wordt opgevangen en dat de gebruiker
een begrijpelijke foutmelding ontvangt.

Na afloop van de negatieve test is het oorspronkelijke
bestandspad onmiddellijk hersteld.

#### 12.3.8 Hersteltest en consolecontrole

Na het uitvoeren van de negatieve test is het
oorspronkelijke bestandspad in de fetch-aanroep
hersteld naar json/menu-groep.json.

Vervolgens is de bestelpagina opnieuw geladen
om te controleren of de applicatie correct herstelt.

##### Test H3 — Herstel van de productgegevens

Verwacht resultaat:

- De centrale JSON wordt opnieuw geladen.
- Alle 40 producten zijn weer beschikbaar.
- De vijf productcategorieën worden opnieuw weergegeven.
- Productnamen en prijzen zijn zichtbaar.
- De eerdere JSON-foutmelding is verdwenen.

Werkelijk resultaat:

De productkeuzelijst wordt opnieuw dynamisch gevuld
met de productgegevens uit de centrale JSON-bron.

Resultaat: Geslaagd.

[Screenshot test H3](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3H3-bestelling-json-herstel.png)

##### Test H4 — Consolecontrole na herstel

Na het herstellen van het oorspronkelijke bestandspad
is de console opnieuw gecontroleerd.

De volgende foutmeldingen zijn niet meer zichtbaar:

- HTTP 404 (Not Found) voor het tijdelijke JSON-bestand.
- Error: Productgegevens konden niet worden geladen.

De twee eerder onderzochte meldingen van
Norton-browserextensies zijn nog wel zichtbaar:

- NSSS_CS.js:33 - Permissions policy violation.
- ContentIsolatedWorld.js:2 - CS WAX not initialized.

Deze meldingen zijn eerder onderzocht en beschreven
bij de consolecontrole van de homepage in hoofdstuk 12.1.

In de getoonde console zijn geen nieuwe fouten
van de eigen JavaScript-code vastgesteld.

Resultaat: Geslaagd.

[Screenshot test H4](docs/testing/upgrade-1.0-eindcontrole/12.3-bestelling/12.3H4-bestelling-json-console-herstel.png)

De hersteltest bevestigt dat de productgegevens
opnieuw beschikbaar zijn nadat de oorzaak van
de laadfout is weggenomen en de pagina opnieuw
is geladen.

#### 12.3.9 Samenvatting testresultaten

| Test | Onderdeel | Resultaat |
|---|---|---|
| A | 40 producten ophalen uit JSON | Geslaagd |
| B | Bestaand product bestellen | Geslaagd |
| C | Nieuw JSON-product bestellen | Geslaagd |
| D1 | Hetzelfde product opnieuw toevoegen | Geslaagd |
| D2 | Aantal wijzigen in het winkelmandje | Geslaagd |
| E | Product verwijderen | Geslaagd |
| F | Winkelmandje volledig leegmaken | Geslaagd |
| G1 | Productkeuzelijst na het opruimen | Geslaagd |
| G2 | Prijsberekening na het opruimen | Geslaagd |
| H1 | Zichtbare JSON-foutmelding | Geslaagd |
| H2 | Consolecontrole bij JSON-fout | Geslaagd |
| H3 | Herstel van de productgegevens | Geslaagd |
| H4 | Consolecontrole na herstel | Geslaagd |

Totaal uitgevoerde testcontroles: 13.

- Geslaagd: 13.
- Mislukt: 0.
- Vastgelegde screenshots: 13.

Alle screenshotverwijzingen zijn gecontroleerd
en functioneren correct in Markdown Preview.

#### 12.3.10 Conclusie en resterende werkzaamheden

De centrale productgegevens zijn succesvol
geïmplementeerd op de bestelpagina.

De bestelpagina maakt gebruik van dezelfde centrale
JSON-bron als de menukaart. Hierdoor worden
productnamen, categorieën en prijzen vanuit één
gegevensbron onderhouden.

Het productaanbod is uitgebreid van 19 naar 40
producten, verdeeld over vijf categorieën.

De dubbele productgegevens in HTML en JavaScript
zijn verwijderd.

De uitgevoerde functionele tests, regressietests,
negatieve tests en hersteltests bevestigen dat de
geteste functionaliteiten correct werken.

De foutafhandeling zorgt ervoor dat de gebruiker
een begrijpelijke melding ontvangt wanneer de
productgegevens niet geladen kunnen worden.

De verbetering draagt bij aan:

- Onderhoudbaarheid.
- Schaalbaarheid.
- Consistentie van productgegevens.
- Betrouwbaarheid.
- Veilige verwerking van gegevens in de DOM.
- Toegankelijkheid van foutmeldingen.

Resterende werkzaamheden:

- Functionele koppeling tussen menukaart en bestelling.
- Overdracht van geselecteerde producten.
- Controle op dubbele producten bij de overdracht.
- Aanvullende integratie- en regressietests.
- Verdere functionele eindcontrole van de bestelpagina.

STATUS: Centrale productgegevens geïmplementeerd,
getest en gedocumenteerd.

Dertien testcontroles geslaagd en dertien
screenshots vastgelegd.

VOLGENDE STAP: Integratie tussen menukaart
en bestelling.

#### 12.3.11 Doel van de menukaart-bestellingintegratie

Het doel van deze verbetering is het realiseren van een
functionele koppeling tussen de menukaart en de bestelpagina.

Wanneer een bezoeker op de menukaart bij een product op
"In winkelwagen" klikt, wordt het geselecteerde product
automatisch overgedragen naar de bestelpagina en toegevoegd
aan het winkelmandje.

Hierbij wordt gebruikgemaakt van de centrale productgegevens
uit het JSON-bestand, zodat de productnaam en prijs vanuit
dezelfde gegevensbron worden verwerkt.

Daarnaast moet de bestaande functionaliteit van de
bestelpagina behouden blijven.

#### 12.3.12 Beginsituatie

Voorafgaand aan deze verbetering:

- Werden de productkaarten dynamisch opgebouwd vanuit JSON.
- Was bij iedere productkaart een knop "In winkelwagen"
  aanwezig.
- Had deze knop nog geen functionele koppeling met de
  bestelpagina.
- Moesten bezoekers producten handmatig selecteren op de
  bestelpagina.
- Was de toevoeglogica rechtstreeks opgenomen in de
  click-eventlistener van de bestelknop.
- Was er nog geen overdracht van geselecteerde producten
  tussen de menukaart en de bestelpagina.

#### 12.3.13 Uitgevoerde verbeteringen

De volgende verbeteringen zijn uitgevoerd:

- Toevoegen van een click-eventlistener aan de knop
  "In winkelwagen" op iedere productkaart.
- Tijdelijk opslaan van de geselecteerde productnaam
  in sessionStorage.
- Automatische doorverwijzing naar de bestelpagina.
- Ophalen van de opgeslagen productnaam met getItem().
- Refactoring van de bestaande toevoeglogica naar een
  herbruikbare functie: voegProductToe().
- Hergebruik van deze functie voor zowel automatische
  als handmatige producttoevoeging.
- Automatisch toevoegen van het geselecteerde product
  met een standaardaantal van 1.
- Ophalen van de bijbehorende prijs uit de centrale
  JSON-productgegevens.
- Toevoegen van boolean-returnwaarden (true en false)
  om het resultaat van de toevoeging vast te stellen.
- Verwijderen van de opgeslagen productnaam uit
  sessionStorage na succesvolle toevoeging.
- Voorkomen van herhaalde automatische toevoeging
  bij het vernieuwen van de bestelpagina.
- Behoud van de bestaande validatiecontroles.
- Behoud van de veilige DOM-opbouw met createElement(),
  textContent en appendChild().
- Behoud van de functionaliteit voor het wijzigen
  van aantallen en het verwijderen van producten.
- Behoud van het controleoverzicht, de bestelbevestiging
  en het resetten van het bestelformulier.

#### 12.3.14 Technische werking en sessionStorage

De integratie tussen de menukaart en de bestelpagina
is gerealiseerd in de volgende JavaScript-bestanden:

- code/javascript/script.js
- code/javascript/bestellen.js

**1. Product selecteren op de menukaart**

Wanneer de bezoeker op "In winkelwagen" klikt,
wordt de naam van het geselecteerde product tijdelijk
opgeslagen in sessionStorage met setItem().

Hiervoor wordt de sleutel gekozenProduct gebruikt.

Vervolgens wordt de bezoeker automatisch
doorverwezen naar bestelling.html.

**2. Productgegevens laden en ophalen**

Op de bestelpagina worden eerst de centrale
productgegevens uit menu-groep.json geladen.

Nadat de productkeuzelijst is opgebouwd, wordt
de opgeslagen productnaam opgehaald met getItem().

Hierdoor zijn de centrale productgegevens beschikbaar
voordat het geselecteerde product wordt verwerkt.

**3. Herbruikbare toevoegfunctie**

De bestaande toevoeglogica is ondergebracht in
de functie voegProductToe(gekozenProduct, gekozenAantal).

Deze functie wordt vanuit twee routes aangeroepen:

- Handmatig via de knop "Toevoegen aan bestelling".
- Automatisch na overdracht vanuit de menukaart.

Hierdoor hoeft de toevoeglogica niet dubbel te
worden geschreven en gebruiken beide routes
dezelfde validaties en prijsberekeningen.

**4. Boolean-returnwaarden**

De functie voegProductToe() geeft een boolean
terug om het resultaat van de toevoeging aan te geven:

- return false: de producttoevoeging is niet geslaagd.
- return true: het product is succesvol toegevoegd.

Bij een ontbrekend product, een ongeldig aantal
of een onbekende productnaam wordt false teruggegeven.

Na succesvolle toevoeging en verwerking van het
totaalbedrag wordt true teruggegeven.

**5. Opruimen van sessionStorage**

De opgeslagen productnaam wordt uitsluitend met
removeItem() verwijderd wanneer voegProductToe()
de waarde true teruggeeft.

Bij een mislukte toevoeging blijft de opgeslagen
productnaam behouden.

Hierdoor wordt voorkomen dat een reeds succesvol
overgedragen product bij het vernieuwen van de
bestelpagina opnieuw automatisch wordt toegevoegd.

**6. Behoud van bestaande functionaliteit**

De automatisch toegevoegde producten maken gebruik
van dezelfde functionaliteit als handmatig
toegevoegde producten:

- Prijsberekening.
- Wijzigen van aantallen.
- Verwijderen van producten.
- Herberekenen van het totaalbedrag.
- Weergave in het controleoverzicht.
- Plaatsen van de bestelling.
- Resetten van het bestelformulier.

**7. Huidige beperking**

SessionStorage wordt momenteel uitsluitend gebruikt
voor de tijdelijke overdracht van de geselecteerde
productnaam.

Het volledige winkelmandje wordt nog niet opgeslagen.
Bij het vernieuwen van de bestelpagina of het
opnieuw navigeren tussen pagina's kunnen bestaande
bestelregels daardoor verloren gaan.

Dit wordt als afzonderlijk verbeterpunt opgenomen.

#### 12.3.15 Functionele tests en regressietests

Tijdens de ontwikkeling van de menukaart-bestellingintegratie
zijn technische controles, functionele tests en
regressietests uitgevoerd.

Hierbij is gecontroleerd of de nieuwe koppeling correct
functioneert en of de bestaande bestelfunctionaliteit
behouden blijft.

**Test I1 — Click-event op de menukaart**

Gecontroleerd of de knop "In winkelwagen" reageert
op een klik en de juiste productnaam doorgeeft.

Resultaat: geslaagd.

[Testbewijs I1](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I1-integratie-click-event.png)

**Test I2 — Productnaam opslaan in sessionStorage**

Het product Americano is geselecteerd op de menukaart.

In de ontwikkelaarstools is gecontroleerd of de
productnaam correct wordt opgeslagen onder de
sleutel gekozenProduct.

Resultaat: geslaagd.

[Testbewijs I2](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I2-integratie-sessionstorage-americano.png)

**Test I3 — Opgeslagen productnaam wijzigen**

Vervolgens is het product IJskoffie geselecteerd.

Gecontroleerd of de eerder opgeslagen productnaam
Americano wordt vervangen door IJskoffie.

Resultaat: geslaagd.

[Testbewijs I3](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I3-integratie-sessionstorage-ijskoffie.png)

**Test I4 — Automatische doorverwijzing**

Gecontroleerd of de bezoeker na het selecteren van
een product op de menukaart automatisch wordt
doorverwezen naar de bestelpagina.

Resultaat: geslaagd.

[Testbewijs I4](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I4-integratie-doorverwijzing-bestelpagina.png)

**Test I5 — Productnaam ophalen met getItem()**

Gecontroleerd of de opgeslagen productnaam op de
bestelpagina correct wordt opgehaald uit sessionStorage.

In de console zijn zowel de 40 centrale producten
als de opgeslagen productnaam Cortado zichtbaar.

Resultaat: geslaagd.

[Testbewijs I5](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I5-integratie-sessionstorage-getitem.png)

**Test I6 — Handmatig toevoegen na refactoring**

Na het verplaatsen van de toevoeglogica naar de
herbruikbare functie voegProductToe() is de bestaande
handmatige bestelroute opnieuw getest.

- Product: Cappuccino.
- Aantal: 3.
- Prijs per product: €3,50.
- Verwacht totaal: €10,50.
- Werkelijk totaal: €10,50.

Resultaat: geslaagd.

[Testbewijs I6](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I6-integratie-refactoring-handmatig-toevoegen.png)

**Test I7 — Aantal wijzigen na refactoring**

Het aantal Cappuccino's is gewijzigd van 3 naar 5.

- Verwacht totaal: €17,50.
- Werkelijk totaal: €17,50.

De bestelregel en het totaalbedrag worden correct
bijgewerkt.

Resultaat: geslaagd.

[Testbewijs I7](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I7-integratie-refactoring-aantal-wijzigen.png)

**Test I8 — Product verwijderen na refactoring**

De resterende bestelregel met Cappuccino's is verwijderd.

Het winkelmandje is leeg en het totaalbedrag
wordt teruggezet naar €0,00.

Resultaat: geslaagd.

[Testbewijs I8](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I8-integratie-refactoring-product-verwijderen.png)

**Test I9 — Automatisch product toevoegen**

Op de menukaart is bij Cortado op "In winkelwagen"
geklikt.

Het product wordt zonder aanvullende handmatige
handeling toegevoegd aan het winkelmandje.

- Product: Cortado.
- Automatisch aantal: 1.
- Verwacht totaal: €3,25.
- Werkelijk totaal: €3,25.

Resultaat: geslaagd.

[Testbewijs I9](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I9-integratie-automatisch-product-toevoegen.png)

**Test I10 — SessionStorage opruimen met removeItem()**

Na succesvolle toevoeging van Cortado is gecontroleerd
of de sleutel gekozenProduct uit sessionStorage
is verwijderd.

Het product blijft ondertussen aanwezig in het
winkelmandje en het totaalbedrag blijft €3,25.

Resultaat: geslaagd.

[Testbewijs I10](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I10-integratie-sessionstorage-removeitem.png)

**Test I11 — Vernieuwen zonder dubbele toevoeging**

De bestelpagina is vernieuwd nadat de opgeslagen
productnaam succesvol was verwerkt en verwijderd.

Cortado wordt niet opnieuw automatisch toegevoegd.

Het winkelmandje is leeg en het totaalbedrag
bedraagt €0,00.

Dit is het verwachte gedrag van de huidige
implementatie, omdat het volledige winkelmandje
nog niet wordt opgeslagen.

Resultaat: geslaagd.

[Testbewijs I11](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I11-integratie-vernieuwen-geen-dubbele-toevoeging.png)

**Test I12 — Automatisch en handmatig bestellen combineren**

IJskoffie is automatisch toegevoegd vanuit de
menukaart. Vervolgens zijn twee Cappuccino's
handmatig toegevoegd op de bestelpagina.

- 1 x IJskoffie: €3,75.
- 2 x Cappuccino: €7,00.
- Verwacht totaal: €10,75.
- Werkelijk totaal: €10,75.

Beide bestelroutes functioneren correct samen.

Resultaat: geslaagd.

[Testbewijs I12](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I12-integratie-automatisch-handmatig-combineren.png)

**Test I13 — Aantal automatisch toegevoegd product wijzigen**

Het aantal automatisch toegevoegde IJskoffies
is gewijzigd van 1 naar 3.

De twee handmatig toegevoegde Cappuccino's
blijven ongewijzigd.

- 3 x IJskoffie: €11,25.
- 2 x Cappuccino: €7,00.
- Verwacht totaal: €18,25.
- Werkelijk totaal: €18,25.

Resultaat: geslaagd.

[Testbewijs I13](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I13-integratie-automatisch-product-aantal-wijzigen.png)

**Test I14 — Automatisch toegevoegd product verwijderen**

De bestelregel met drie IJskoffies is verwijderd.

De twee handmatig toegevoegde Cappuccino's
blijven aanwezig in het winkelmandje.

- Verwacht totaal: €7,00.
- Werkelijk totaal: €7,00.

Resultaat: geslaagd.

[Testbewijs I14](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I14-integratie-automatisch-product-verwijderen.png)

**Test I15 — Controleoverzicht**

Een Cortado is automatisch toegevoegd vanuit
de menukaart. Vervolgens zijn twee Cappuccino's
handmatig toegevoegd.

Na het invullen van de testgegevens is op
"Controleer bestelling" geklikt.

Gecontroleerd is of de klantgegevens, bestelregels
en het totaalbedrag correct worden weergegeven.

- 1 x Cortado: €3,25.
- 2 x Cappuccino: €7,00.
- Verwacht totaal: €10,25.
- Werkelijk totaal: €10,25.

Resultaat: geslaagd.

[Testbewijs I15](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I15-integratie-controleoverzicht.png)

**Test I16 — Bestelling plaatsen**

Na het controleren van de bestelling is op
"Bestelling plaatsen" geklikt.

De bestaande bestelbevestiging verschijnt:

"Bedankt voor je bestelling!"

Hiermee is de volledige bestelroute binnen de
frontend getest, vanaf de menukaart tot en met
de bestelbevestiging.

Er wordt geen daadwerkelijke bestelling naar
een backend verstuurd.

Resultaat: geslaagd.

[Testbewijs I16](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I16-integratie-bestelling-plaatsen.png)

**Test I17 — Reset na bestelling**

Na het bevestigen van de bestelling is gecontroleerd
of het bestelformulier correct wordt gereset.

De volgende resultaten zijn vastgesteld:

- De klantgegevens zijn leeggemaakt.
- De productkeuzelijst toont de standaardkeuze.
- Het aantal is teruggezet naar 1.
- Het winkelmandje is leeg.
- Het totaalbedrag bedraagt €0,00.

Resultaat: geslaagd voor de zichtbare onderdelen.

[Testbewijs I17](docs/testing/upgrade-1.0-eindcontrole/12.3-menukaart-bestelling-integratie/12.3I17-integratie-reset-na-bestelling.png)

#### 12.3.16 Testresultaten

Tijdens de ontwikkeling van de menukaart-bestellingintegratie
zijn in totaal 17 testcontroles uitgevoerd en vastgelegd.

| Onderdeel | Testnummers | Resultaat |
| --- | --- | --- |
| Click-event en productoverdracht | I1 t/m I5 | Geslaagd |
| Regressietests na refactoring | I6 t/m I8 | Geslaagd |
| Automatische producttoevoeging | I9 | Geslaagd |
| Opruimen van sessionStorage | I10 | Geslaagd |
| Vernieuwen zonder dubbele toevoeging | I11 | Geslaagd |
| Combineren van bestelroutes | I12 | Geslaagd |
| Wijzigen van aantallen | I13 | Geslaagd |
| Verwijderen van producten | I14 | Geslaagd |
| Controleoverzicht | I15 | Geslaagd |
| Bestelbevestiging | I16 | Geslaagd |
| Reset van zichtbare formulieronderdelen | I17 | Geslaagd |

Samenvatting:

- Aantal uitgevoerde testcontroles: 17.
- Aantal geslaagde testcontroles: 17.
- Aantal mislukte testcontroles: 0.
- Aantal vastgelegde screenshots: 17.

Tijdens deze tests zijn geen regressies vastgesteld
binnen de geteste functionaliteit.

#### 12.3.17 Resterende verbeterpunten

**Bewaren van het volledige winkelmandje**

De huidige implementatie gebruikt sessionStorage
uitsluitend voor de tijdelijke overdracht van
een geselecteerde productnaam.

Wanneer de bezoeker terugkeert naar de menukaart
om een volgend product te selecteren, kunnen de
eerder toegevoegde bestelregels verloren gaan.

Ook bij het vernieuwen van de bestelpagina wordt
het huidige winkelmandje niet behouden.

De volgende uitbreiding is daarom gewenst:

- Opslaan van het volledige winkelmandje in sessionStorage.
- Behouden van meerdere geselecteerde producten.
- Herstellen van bestaande bestelregels bij het laden
  van de bestelpagina.
- Synchroniseren van gewijzigde aantallen.
- Synchroniseren van verwijderde producten.
- Voorkomen van onbedoelde dubbele toevoegingen.
- Leegmaken van het opgeslagen winkelmandje na
  een succesvol geplaatste bestelling.
- Uitvoeren van aanvullende integratie- en regressietests.

Daarnaast moet de verdere functionele eindcontrole
van de bestelpagina nog worden afgerond.

De foutafhandeling bij een onbekende opgeslagen
productnaam moet nog afzonderlijk worden getest.

#### 12.3.18 Conclusie

De functionele koppeling tussen de menukaart en
de bestelpagina is succesvol gerealiseerd.

Bezoekers kunnen vanuit de menukaart een product
selecteren dat automatisch wordt toegevoegd aan
het winkelmandje op de bestelpagina.

Door de bestaande toevoeglogica onder te brengen
in de herbruikbare functie voegProductToe() is
onnodige codeduplicatie voorkomen.

De automatische en handmatige bestelroutes maken
gebruik van dezelfde centrale productgegevens,
validatiecontroles, prijsberekeningen en DOM-opbouw.

Met behulp van boolean-returnwaarden wordt vastgesteld
of een product succesvol is toegevoegd voordat de
opgeslagen productnaam uit sessionStorage wordt verwijderd.

De uitgevoerde integratie- en regressietests bevestigen
dat de geteste bestaande bestelfunctionaliteit
behouden is gebleven.

STATUS: Basisintegratie tussen menukaart en bestelling
geïmplementeerd, getest en gedocumenteerd.

Zeventien testcontroles geslaagd en zeventien
screenshots vastgelegd.

VOLGENDE STAP: Het volledige winkelmandje bewaren
en synchroniseren met sessionStorage.

### 12.4 Winkelwagen bewaren met sessionStorage

#### 12.4.1 Doel

Het volledige winkelmandje behouden wanneer de bezoeker
de bestelpagina vernieuwt of terugkeert naar de menukaart.

#### 12.4.2 Uitgevoerde werkzaamheden

In `bestellen.js` is de bestaande bestelfunctionaliteit
uitgebreid met:

- Een array voor de inhoud van de winkelwagen.
- De functie `bewaarWinkelwagen()`.
- De functie `herstelWinkelwagen()`.
- Het opslaan van productnamen en aantallen.
- Synchronisatie bij het wijzigen van aantallen.
- Synchronisatie bij het verwijderen van producten.
- Herstellen van bestelregels bij het laden van de pagina.
- Voorkomen van dubbele toevoegingen tijdens het herstellen.
- Leegmaken van sessionStorage na een succesvolle bestelling.

De actuele productprijzen worden opnieuw opgehaald uit
het centrale JSON-bestand.

De bestaande functie `voegProductToe()` wordt hergebruikt,
zodat onnodige codeduplicatie wordt voorkomen.

#### 12.4.3 Testresultaten

| Test | Onderdeel | Resultaat |
| --- | --- | --- |
| W1 | Winkelwagen behouden na herladen | Geslaagd |
| W2 | Extra product toevoegen vanuit menukaart | Geslaagd |
| W3 | Gewijzigd aantal behouden na herladen | Geslaagd |
| W4 | Verwijderd product blijft verwijderd | Geslaagd |
| W5 | Winkelwagen leegmaken na bestelling | Geslaagd |
| W6 | Foutafhandeling onbekende productnaam | Geslaagd |

#### 12.4.4 Testbewijzen

- [W1 – Winkelwagen herladen](docs/testing/upgrade-1.0-eindcontrole/12.4-winkelwagen-sessionstorage/12.4W1-winkelwagen-herladen-geslaagd.png)
- [W2 – Menukaartintegratie](docs/testing/upgrade-1.0-eindcontrole/12.4-winkelwagen-sessionstorage/12.4W2-winkelwagen-menukaart-integratie-geslaagd.png)
- [W3 – Aantal wijzigen](docs/testing/upgrade-1.0-eindcontrole/12.4-winkelwagen-sessionstorage/12.4W3-winkelwagen-aantal-wijzigen-geslaagd.png)
- [W4 – Product verwijderen](docs/testing/upgrade-1.0-eindcontrole/12.4-winkelwagen-sessionstorage/12.4W4-winkelwagen-verwijderen-geslaagd.png)
- [W5 – Reset na bestelling](docs/testing/upgrade-1.0-eindcontrole/12.4-winkelwagen-sessionstorage/12.4W5-winkelwagen-reset-na-bestelling-geslaagd.png)
- [W6a – Onbekend product simuleren](docs/testing/upgrade-1.0-eindcontrole/12.4-winkelwagen-sessionstorage/12.4W6a-onbekend-product-testcode.png)
- [W6b – Foutafhandeling](docs/testing/upgrade-1.0-eindcontrole/12.4-winkelwagen-sessionstorage/12.4W6b-onbekend-product-foutafhandeling-geslaagd.png)
- [W6c – Testgegevens opgeruimd](docs/testing/upgrade-1.0-eindcontrole/12.4-winkelwagen-sessionstorage/12.4W6c-onbekend-product-testgegevens-opgeruimd.png)

#### 12.4.5 Conclusie

Het volledige winkelmandje wordt succesvol opgeslagen
en hersteld via sessionStorage.

De geteste functionaliteit voor het toevoegen, wijzigen,
verwijderen en bestellen van producten blijft behouden.

Bij een onbekende opgeslagen productnaam wordt een
gebruikersvriendelijke foutmelding weergegeven.
De tijdelijke testgegevens zijn na afloop verwijderd.

- Uitgevoerde tests: 6.
- Geslaagde tests: 6.
- Mislukte tests: 0.
- Vastgelegde screenshots: 8.

**STATUS:** Geïmplementeerd, getest en gedocumenteerd.

**VOLGENDE STAP:** Resterende functionele eindcontrole
van de bestelpagina.


---

### 12.5 Functionele en responsive eindcontrole bestelpagina

#### 12.5.1 Doel

Het doel van deze eindcontrole is vaststellen of de
bestelpagina na de eerdere functionele verbeteringen
correct wordt weergegeven op verschillende schermformaten.

Daarnaast worden de validatie van verplichte klantgegevens,
de toetsenbordbediening en de JavaScript-console gecontroleerd.

Eerder uitgevoerde en gedocumenteerde testcontroles
uit hoofdstuk 11, 12.3 en 12.4 worden niet onnodig herhaald.

#### 12.5.2 Vastgestelde responsive fout (VP-04)

Tijdens de controle op een schermbreedte van 320 px
is een probleem vastgesteld met de weergave van
de winkelwagenregels.

De volgende problemen waren zichtbaar:

- Productomschrijvingen werden afgebroken.
- Aantalvelden overlapten de productomschrijvingen.
- Verwijderknoppen vielen buiten de winkelwagenregels.
- De beschikbare ruimte werd niet correct verdeeld.

De header, navigatie, klantgegevens en bestelknoppen
werden wel correct weergegeven.

#### 12.5.3 Technische oorzaak

De winkelwagen maakt gebruik van CSS Grid met
drie kolommen.

In de bestaande mobiele media query stond echter
nog de volgende Flexbox-eigenschap:

```css
#winkelmandje li {
  flex-wrap: wrap;
}
```

De eigenschap flex-wrap is bedoeld voor Flexbox
en heeft geen invloed op de indeling van CSS Grid.

Hierdoor bleef de oorspronkelijke indeling met drie
kolommen actief op kleine mobiele schermen.

#### 12.5.4 Uitgevoerde verbetering

De bestaande media query voor schermbreedtes
tot en met 480 px is aangepast.

```css
#winkelmandje li {
  grid-template-columns: 75px minmax(0, 1fr);
  gap: 10px;
}

#winkelmandje li > span {
  grid-column: 1 / -1;
}

#bestelFormulier .verwijderBtn {
  width: 100%;
  min-width: 0;
  padding: 6px 8px;
}
```

De productomschrijving krijgt hierdoor de volledige
breedte van de winkelwagenregel.

Het aantalveld en de verwijderknop worden op
de volgende rij naast elkaar weergegeven.

De aanpassing is uitsluitend uitgevoerd binnen
de bestaande mobiele media query.

Er zijn geen wijzigingen aangebracht in JavaScript,
HTML of de centrale JSON-productgegevens.

#### 12.5.5 Responsive eindtests

##### Test E1 — Mobiele weergave 320 × 568 px

De header, navigatie en klantgegevens zijn gecontroleerd.

Tijdens de eerste controle is een responsive fout
in de winkelwagen vastgesteld.

Na de CSS-correctie zijn de productomschrijvingen,
aantalvelden en verwijderknoppen opnieuw gecontroleerd.

Het totaalbedrag van €12,00 bleef correct.

Resultaat: geslaagd na verbetering.

Testbewijzen:

- [E1a – Header en navigatie](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E1a-bestelpagina-responsive-320px-header-geslaagd.png)
- [E1b – Klantgegevens](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E1b-bestelpagina-responsive-320px-klantgegevens-geslaagd.png)
- [E1c – Winkelwagen vóór verbetering](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E1c-bestelpagina-responsive-320px-winkelwagen-voor.png)
- [E1d – Onderste gedeelte vóór verbetering](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E1d-bestelpagina-responsive-320px-footer-voor.png)
- [E1e – Winkelwagen na verbetering](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E1e-bestelpagina-responsive-320px-na-geslaagd.png)

##### Test E2 — Mobiele weergave 375 × 667 px

De header, navigatie, klantgegevens, productkeuze
en winkelwagen zijn gecontroleerd.

De aangepaste winkelwagenregels worden correct
weergegeven. De verwijderknoppen passen binnen
de beschikbare ruimte.

Resultaat: geslaagd.

Testbewijzen:

- [E2a – Header en navigatie](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E2a-bestelpagina-responsive-375px-header-geslaagd.png)
- [E2b – Klantgegevens](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E2b-bestelpagina-responsive-375px-klantgegevens-geslaagd.png)
- [E2c – Productkeuze en winkelwagen](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E2c-bestelpagina-responsive-375px-winkelwagen-geslaagd.png)

##### Test E3 — Tabletweergave 768 × 1024 px

De navigatie en klantgegevens worden weergegeven
in twee kolommen.

De winkelwagen behoudt de oorspronkelijke indeling
met drie kolommen.

De bestelknoppen en footer zijn correct uitgelijnd.

Resultaat: geslaagd voor de gecontroleerde onderdelen.

Testbewijzen:

- [E3a – Header en navigatie](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E3a-bestelpagina-responsive-768px-header-geslaagd.png)
- [E3b – Klantgegevens](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E3b-bestelpagina-responsive-768px-klantgegevens-geslaagd.png)
- [E3c – Winkelwagen](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E3c-bestelpagina-responsive-768px-winkelwagen-geslaagd.png)
- [E3d – Bestelknoppen en footer](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E3d-bestelpagina-responsive-768px-footer-geslaagd.png)

##### Test E4 — Weergave 1024 × 768 px

De header, navigatie, klantgegevens, productkeuze,
winkelwagen en footer zijn gecontroleerd.

De klantgegevens worden correct weergegeven in
drie kolommen.

De mobiele CSS-correctie heeft geen zichtbare
negatieve invloed op deze weergave.

Resultaat: geslaagd.

Testbewijzen:

- [E4a – Header en navigatie](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E4a-bestelpagina-responsive-1024px-header-geslaagd.png)
- [E4b – Bestelformulier](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E4b-bestelpagina-responsive-1024px-formulier-geslaagd.png)
- [E4c – Winkelwagen en footer](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E4c-bestelpagina-responsive-1024px-winkelwagen-footer-geslaagd.png)

##### Test E5 — Desktopweergave 1440 × 900 px

De volledige bestelpagina is visueel gecontroleerd.

De oorspronkelijke desktopindeling, huisstijl,
winkelwagenregels en bestelknoppen zijn behouden.

Er zijn geen zichtbare regressies vastgesteld
als gevolg van de mobiele CSS-correctie.

Resultaat: geslaagd.

Testbewijzen:

- [E5a – Header en navigatie](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E5a-bestelpagina-responsive-1440px-header-geslaagd.png)
- [E5b – Bestelformulier](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E5b-bestelpagina-responsive-1440px-formulier-geslaagd.png)
- [E5c – Winkelwagen en footer](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E5c-bestelpagina-responsive-1440px-winkelwagen-footer-geslaagd.png)

#### 12.5.6 Validatie verplichte klantgegevens

##### Test E6 — Onvolledige klantgegevens

De twee bestelroutes zijn afzonderlijk gecontroleerd
met een gevulde winkelwagen en lege klantgegevens.

Bij het selecteren van Controleer bestelling
wordt een JavaScript-melding weergegeven.

Bij het selecteren van Bestelling plaatsen
wordt de ingebouwde HTML-validatie geactiveerd.

De browser verplaatst de focus naar het eerste
verplichte invoerveld.

Beide routes voorkomen dat een bestelling met
volledig ontbrekende klantgegevens wordt verwerkt.

Resultaat: geslaagd voor de geteste situaties.

Testbewijzen:

- [E6a – JavaScript-validatie](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E6a-bestelpagina-validatie-lege-klantgegevens.png)
- [E6b – HTML-validatie verplicht invoerveld](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E6b-bestelpagina-validatie-verplicht-invoerveld-geslaagd.png)

#### 12.5.7 Toegankelijkheid en toetsenbordbediening

##### Test E7 — Toetsenbordbediening en focus

De bestelpagina is gecontroleerd met behulp van
de Tab-toets en Shift + Tab.

De volgende onderdelen zijn bereikbaar met
het toetsenbord:

- Navigatieknoppen.
- Invoervelden voor klantgegevens.
- Productkeuzelijst.
- Aantalvelden.
- Verwijderknoppen.
- Bestelknoppen.

De actieve focus is duidelijk zichtbaar door
de bestaande focusrand.

Resultaat: geslaagd.

[Testbewijs E7 – Toetsenbordbediening en focus](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E7-bestelpagina-toetsenbordbediening-focus-geslaagd.png)

#### 12.5.8 Consolecontrole

##### Test E8 — JavaScript-console

Na het vernieuwen van de bestelpagina is de
JavaScript-console gecontroleerd.

De centrale JSON-bron levert 40 producten op.

In de vastgelegde console-uitvoer zijn geen nieuwe
JavaScript-fouten vanuit de bestelpagina zichtbaar.

Resultaat: geslaagd voor de gecontroleerde uitvoer.

[Testbewijs E8 – Consolecontrole](docs/testing/upgrade-1.0-eindcontrole/12.5-bestelpagina-eindcontrole/12.5E8-bestelpagina-consolecontrole-geslaagd.png)

#### 12.5.9 Samenvatting testresultaten

| Test | Onderdeel | Eindresultaat | Screenshots |
| --- | --- | --- | --- |
| E1 | Responsive 320 px | Geslaagd na verbetering | 5 |
| E2 | Responsive 375 px | Geslaagd | 3 |
| E3 | Responsive 768 px | Geslaagd | 4 |
| E4 | Responsive 1024 px | Geslaagd | 3 |
| E5 | Responsive 1440 px | Geslaagd | 3 |
| E6 | Validatie klantgegevens | Geslaagd | 2 |
| E7 | Toetsenbordbediening | Geslaagd | 1 |
| E8 | Consolecontrole | Geslaagd | 1 |
| **Totaal** | | **8 geslaagd** | **22** |

- Aantal uitgevoerde testscenario's: 8.
- Aantal geslaagde testscenario's na hertest: 8.
- Aantal resterende mislukte testscenario's: 0.
- Aantal vastgestelde responsive fouten: 1.
- Aantal opgeloste responsive fouten: 1.
- Aantal vastgelegde screenshots: 22.

#### 12.5.10 Totaaloverzicht eindcontrole bestelpagina

| Onderdeel | Testcontroles | Screenshots |
| --- | --- | --- |
| Centrale productgegevens | 13 | 13 |
| Menukaart-bestellingintegratie | 17 | 17 |
| Winkelwagen en sessionStorage | 6 | 8 |
| Functionele en responsive eindcontrole | 8 | 22 |
| **Totaal** | **44** | **60** |

#### 12.5.11 Toekomstige verbeterpunten

De volgende verbeterpunten kunnen tijdens een
latere ontwikkelfase worden opgepakt:

- Vereenvoudigen en structureren van de CSS.
- Optimaliseren van de hoogte van de vaste header
  op tablets.
- Uniformeren van de validatie van klantgegevens.
- Vervangen van JavaScript-pop-ups door duidelijke
  foutmeldingen bij de betreffende invoervelden.

Deze verbeterpunten vallen buiten de huidige
eindcontrole.

#### 12.5.12 Conclusie

De geplande functionele en responsive eindcontrole
van de bestelpagina is afgerond.

De vastgestelde responsive fout in de winkelwagen
is opgelost door de bestaande mobiele CSS Grid-indeling
te corrigeren.

De gecontroleerde weergave op grotere schermen
is behouden.

De eindcontrole draagt bij aan:

- Gebruiksvriendelijkheid.
- Responsive design.
- Toegankelijkheid.
- Betrouwbaarheid.
- Onderhoudbaarheid.
- Consistentie van de huisstijl.

In totaal zijn binnen hoofdstuk 12.3, 12.4 en 12.5
44 testcontroles en 60 screenshots vastgelegd.

STATUS: Functionele en responsive eindcontrole
van de bestelpagina afgerond.

## 12.6 Functionele en responsive eindcontrole reserveringspagina

### 12.6.1 Doel

Het doel van deze eindcontrole is om vast te stellen of de
reserveringspagina correct functioneert op verschillende
schermformaten en of de bestaande reserveringslogica,
formuliervalidatie en gebruikersfeedback correct werken.

### 12.6.2 Geteste bestanden

- `code/reservering.html`
- `code/javascript/reserveren.js`
- `code/css/style.css`
- `code/javascript/script.js`

### 12.6.3 Responsive controle mobiel — 320 px

De reserveringspagina is getest op een schermformaat van
320 × 568 pixels.

Gecontroleerde onderdelen:

- Header en logo.
- Openingstijden en toegankelijkheidsknoppen.
- Navigatie in één kolom.
- Reserveringsgegevens.
- Klantgegevens en opmerkingenveld.
- Reserveringsknop.
- Footer.

Er zijn geen zichtbare overlappende elementen of horizontale
overflow geconstateerd.

**Resultaat: Geslaagd.**

**Testbewijs:**

- [12.6E1a - Header](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E1a-reserveringspagina-responsive-320px-header-geslaagd.png)
- [12.6E1b - Navigatie](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E1b-reserveringspagina-responsive-320px-navigatie-geslaagd.png)
- [12.6E1c - Reserveringsgegevens](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E1c-reserveringspagina-responsive-320px-reserveringsgegevens-geslaagd.png)
- [12.6E1d - Klantgegevens](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E1d-reserveringspagina-responsive-320px-klantgegevens-geslaagd.png)
- [12.6E1e - Footer](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E1e-reserveringspagina-responsive-320px-footer-geslaagd.png)

### 12.6.4 Responsive controle tablet — 768 px

De reserveringspagina is getest op een schermformaat van
768 × 1024 pixels.

De navigatie en klantgegevens worden in twee kolommen weergegeven.
De invoervelden, reserveringsknop en footer zijn correct uitgelijnd.

De relatief hoge sticky header blijft een bekend verbeterpunt
voor een latere ontwikkelfase.

**Resultaat: Geslaagd.**

**Testbewijs:**

- [12.6E2a - Header](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E2a-reserveringspagina-responsive-768px-header-geslaagd.png)
- [12.6E2b - Reserveringsgegevens](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E2b-reserveringspagina-responsive-768px-reserveringsgegevens-geslaagd.png)
- [12.6E2c - Klantgegevens](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E2c-reserveringspagina-responsive-768px-klantgegevens-geslaagd.png)
- [12.6E2d - Footer](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E2d-reserveringspagina-responsive-768px-footer-geslaagd.png)

### 12.6.5 Responsive controle desktop — 1440 px

De reserveringspagina is getest op een schermformaat van
1440 × 900 pixels.

De reserveringsgegevens en klantgegevens worden in drie
kolommen weergegeven. Het opmerkingenveld gebruikt de
volledige beschikbare formulierbreedte.

De header, navigatie, reserveringsknop en footer worden
correct weergegeven.

**Resultaat: Geslaagd.**

**Testbewijs:**

- [12.6E3a - Header](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E3a-reserveringspagina-responsive-1440px-header-geslaagd.png)
- [12.6E3b - Formulier](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E3b-reserveringspagina-responsive-1440px-formulier-geslaagd.png)
- [12.6E3c - Footer](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E3c-reserveringspagina-responsive-1440px-footer-geslaagd.png)

### 12.6.6 Datumvalidatie en openingstijden

De datumvalidatie is gecontroleerd via de kalender en
door handmatige invoer.

Datums in het verleden kunnen niet via de kalender worden
geselecteerd. Bij handmatige invoer wordt een ongeldige
datum door de browser afgekeurd.

Bij het selecteren van Eerste Kerstdag verschijnt de melding
dat CozyBrew gesloten is.

De beschikbare tijdstippen worden dynamisch gegenereerd
op basis van de openingstijden van de geselecteerde dag.

| Controle | Resultaat |
| --- | --- |
| Datum in het verleden via kalender | Geslaagd |
| Datum in het verleden handmatig invoeren | Geslaagd |
| Sluitingsdag Eerste Kerstdag | Geslaagd |
| Donderdag reservering om 12:00 | Geslaagd |
| Donderdag reservering om 20:30 | Geslaagd |
| Zaterdag tijdstippen 09:00 tot 15:30 | Geslaagd |
| Intervallen van 30 minuten op zaterdag | Geslaagd |

**Testbewijs:**

- [12.6E4a - Datumvalidatie kalender](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E4a-reserveringspagina-datumvalidatie-kalender-geslaagd.png)
- [12.6E4b - Datumvalidatie handmatig](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E4b-reserveringspagina-datumvalidatie-handmatig-geslaagd.png)
- [12.6E4c - Sluitingsdag Kerst](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E4c-reserveringspagina-sluitingsdag-kerst-geslaagd.png)
- [12.6E4d - Donderdag 12:00](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E4d-reserveringspagina-donderdag-12uur-geslaagd.png)
- [12.6E4e - Donderdag 20:30](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E4e-reserveringspagina-donderdag-20uur30-geslaagd.png)
- [12.6E4f - Openingstijden zaterdag](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E4f-reserveringspagina-openingstijden-zaterdag-geslaagd.png)

### 12.6.7 Formuliervalidatie

De bestaande HTML- en JavaScript-validatie zijn gecontroleerd
met geldige en ongeldige invoer.

| Test | Verwacht resultaat | Resultaat |
| --- | --- | --- |
| Leeg formulier | Verplichte invoer afdwingen | Geslaagd |
| Ongeldig e-mailadres | Verzending blokkeren | Geslaagd |
| Te kort telefoonnummer | Verzending blokkeren | Geslaagd |
| Naam met alleen spaties | JavaScript-foutmelding tonen | Geslaagd |
| Reservering op sluitingsdag | Reservering blokkeren | Geslaagd |

De HTML-validatie werkt met `required`, `type="email"`
en het telefoonnummerpatroon `06[0-9]{8}`.

De JavaScript-validatie gebruikt `trim()` om invoer
die uitsluitend uit spaties bestaat af te keuren.

**Testbewijs:**

- [12.6E5a - Lege velden](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E5a-reserveringspagina-validatie-lege-velden-geslaagd.png)
- [12.6E5b - E-mailadres](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E5b-reserveringspagina-validatie-email-geslaagd.png)
- [12.6E5c - Telefoonnummer](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E5c-reserveringspagina-validatie-telefoonnummer-geslaagd.png)
- [12.6E5d - Naam met alleen spaties](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E5d-reserveringspagina-validatie-naam-alleen-spaties-geslaagd.png)
- [12.6E5e - Reservering op sluitingsdag](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E5e-reserveringspagina-validatie-sluitingsdag-geslaagd.png)

### 12.6.8 Reserveringsbevestiging en formulierreset

Bij een geldige reservering verschijnt een bevestiging
met de naam, het aantal personen, de datum en het tijdstip.

De bevestiging wordt met `textContent` weergegeven.

Na het plaatsen van de reservering:

- Worden de invoervelden gereset.
- Worden de eerdere tijdstippen verwijderd.
- Wordt het tijdveld opnieuw uitgeschakeld.
- Blijft de reserveringsbevestiging zichtbaar.

Het opmerkingenveld mag leeg blijven.

De huidige reserveringsfunctionaliteit is een
frontend-simulatie. Er worden nog geen reserveringen
op een server of in een database opgeslagen.

**Resultaat: Geslaagd.**

**Testbewijs:** screenshots 12.6E4d en 12.6E4e
worden voor deze controle hergebruikt.

### 12.6.9 Geconstateerde JavaScript-fout

Tijdens het testen van het leegmaken van het datumveld
is een JavaScript-fout vastgesteld.

Na het selecteren en vervolgens verwijderen van een datum
verscheen de volgende consolemelding:

```text
Uncaught TypeError: Cannot read properties of undefined (reading 'open')
reserveren.js:57:44
```

**Oorzaak:**

Wanneer het datumveld leeg is, kan JavaScript geen
geldige datum en weekdag bepalen. Hierdoor krijgt
`tijdenVandaag` de waarde `undefined`.

Bij het uitlezen van `tijdenVandaag.open` ontstaat
vervolgens een TypeError.

**Resultaat vóór correctie: Niet geslaagd.**

**Testbewijs:**

- [12.6E7a - Consolefout vóór correctie](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E7a-reserveringspagina-datum-leegmaken-consolefout-voor.png)

### 12.6.10 Toegepaste oplossing

Aan de change-eventlistener van het datumveld is een
extra controle toegevoegd.

```javascript
// Leeg datumveld afvangen
if (datumVeld.value === "") {
  datumMelding.textContent = "";
  tijdVeld.disabled = true;

  tijdVeld.replaceChildren();

  const startOptie = document.createElement("option");
  startOptie.value = "";
  startOptie.textContent = "-- Kies eerst een datum --";
  tijdVeld.appendChild(startOptie);

  return;
}
```

Deze controle voorkomt dat een leeg datumveld verder
wordt verwerkt.

De oude tijdstippen worden verwijderd en het tijdveld
wordt opnieuw uitgeschakeld.

Met `return` wordt de uitvoering van de eventlistener
voortijdig beëindigd. Dit voorkomt dat de code probeert
de openingstijden van een ongeldige datum op te vragen.

### 12.6.11 Hertest en consolecontrole

Na het toepassen van de correctie is dezelfde
testsituatie opnieuw uitgevoerd.

Gecontroleerde resultaten:

- Datumveld kan worden leeggemaakt.
- Tijdveld wordt opnieuw uitgeschakeld.
- Oude tijdstippen worden verwijderd.
- De oorspronkelijke instructie wordt weergegeven.
- Bij een nieuwe datum worden de tijdstippen opnieuw
  correct gegenereerd.
- De overige klantgegevens blijven behouden.
- De eerder vastgestelde TypeError verschijnt niet meer.

De overige zichtbare consolemeldingen lijken afkomstig
van externe browserscripts. De precieze herkomst hiervan
is niet vastgesteld.

**Resultaat na correctie: Geslaagd.**

**Testbewijs:**

- [12.6E7b - Consolecontrole na correctie](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E7b-reserveringspagina-consolecontrole-na-geslaagd.png)
- [12.6E7c - Datumveld leegmaken na correctie](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E7c-reserveringspagina-datum-leegmaken-na-geslaagd.png)
- [12.6E7d - Herstel tijdveld](docs/testing/upgrade-1.0-eindcontrole/12.6-reserveringspagina-eindcontrole/12.6E7d-reserveringspagina-tijdveld-herstel-geslaagd.png)

### 12.6.12 Eindresultaten

| Nr. | Testscenario | Eindresultaat |
| --- | --- | --- |
| E1 | Responsive mobiel 320 px | Geslaagd |
| E2 | Responsive tablet 768 px | Geslaagd |
| E3 | Responsive desktop 1440 px | Geslaagd |
| E4 | Datumvalidatie en openingstijden | Geslaagd |
| E5 | Formuliervalidatie | Geslaagd |
| E6 | Reserveringsbevestiging en formulierreset | Geslaagd |
| E7 | Datumveld leegmaken en consolecontrole | Geslaagd na correctie |

**Samenvatting:**

- Aantal testscenario's: 7.
- Geslaagde testscenario's na correctie: 7.
- Geconstateerde JavaScript-fouten: 1.
- Opgeloste JavaScript-fouten: 1.
- Aantal screenshots: 27.
- Noodzakelijke CSS-aanpassingen: 0.

### 12.6.13 Toekomstige verbeteringen

Voor CozyBrew Upgrade 2.0 worden de volgende
verbeteringen bewaard:

- Optimaliseren van de sticky header op tablets.
- Een minimale reserveringsduur van 60 minuten
  vóór sluitingstijd instellen.
- Reserveringen verwerken en valideren via PHP.
- Reserveringen opslaan in een database.
- Beschikbare reserveringstijdsloten beheren.

Deze verbeteringen vallen buiten de huidige
functionele eindcontrole van Upgrade 1.0.

### 12.6.14 Conclusie

De reserveringspagina is succesvol gecontroleerd
op responsive weergave, datumvalidatie, openingstijden,
formuliervalidatie en gebruikersfeedback.

Tijdens de eindcontrole is één JavaScript-fout
vastgesteld, geanalyseerd, opgelost en opnieuw getest.

Alle zeven geplande testscenario's zijn binnen
de geteste frontend-functionaliteit uiteindelijk geslaagd.

De functionele en responsive eindcontrole van de
reserveringspagina voor CozyBrew Upgrade 1.0 is afgerond.

## 12.8 Functionele eindcontrole – Werken bij

### 12.8.1 Doel van de eindcontrole

Het doel van deze eindcontrole is vaststellen of de pagina
Werken bij binnen CozyBrew Upgrade 1.0 correct functioneert,
responsive wordt weergegeven en toegankelijk is via het toetsenbord.

De pagina is voornamelijk informatief en bevat geen eigen
formulier of afzonderlijk JavaScript-bestand.

### 12.8.2 Testomgeving

- Testdatum: 9 december 2026
- Project: CozyBrew Upgrade 1.0
- Branch: `debora/cozy-brew-upgrade-1.0`
- Browser: Google Chrome
- Testmethode: handmatige functionele en visuele controle
- Hulpmiddelen: Chrome DevTools en toetsenbord

Gecontroleerde bestanden:

- `code/werkenbij.html`
- `code/css/style.css`
- `code/javascript/script.js`

### 12.8.3 Overzicht testscenario's

| Test-ID | Testscenario | Resultaat |
|---|---|---|
| 12.8E1 | Responsive weergave 320 × 568 px | Geslaagd |
| 12.8E2 | Responsive weergave 768 × 1024 px | Geslaagd |
| 12.8E3 | Responsive weergave 1440 × 900 px | Geslaagd |
| 12.8E4 | Sollicitatielink en toetsenbordfocus | Geslaagd |
| 12.8E5 | JavaScript-consolecontrole | Geslaagd |

### 12.8.4 Test 12.8E1 – Responsive weergave 320 px

**Verwacht resultaat:**

De pagina wordt op een klein mobiel scherm correct weergegeven,
zonder horizontale overflow of onleesbare onderdelen.

**Werkelijk resultaat:**

- De header en het logo worden correct weergegeven.
- De toegankelijkheidsknoppen staan onder elkaar.
- De navigatie wordt weergegeven in één kolom.
- De teksten en opsommingen blijven leesbaar.
- Het e-mailadres past binnen de beschikbare ruimte.
- De footer blijft leesbaar.
- Er is geen zichtbare horizontale overflow.

**Status: Geslaagd**

#### Testbewijzen

![12.8E1a - Mobiele header](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E1a-werkenbij-responsive-320px-header-geslaagd.png)

![12.8E1b - Mobiele navigatie](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E1b-werkenbij-responsive-320px-navigatie-geslaagd.png)

![12.8E1c - Mobiele inhoud](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E1c-werkenbij-responsive-320px-inhoud-geslaagd.png)

![12.8E1d - Mobiele sollicitatie en footer](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E1d-werkenbij-responsive-320px-sollicitatie-footer-geslaagd.png)

### 12.8.5 Test 12.8E2 – Responsive weergave 768 px

**Verwacht resultaat:**

De pagina past zich correct aan de schermbreedte van een tablet aan.

**Werkelijk resultaat:**

- De header en het logo worden correct weergegeven.
- De toegankelijkheidsknoppen staan naast elkaar.
- De navigatie wordt weergegeven in twee kolommen.
- De teksten en opsommingen blijven leesbaar.
- De sollicitatielink wordt correct weergegeven.
- De footer wordt op één rij weergegeven.
- Er is geen zichtbare horizontale overflow.

De relatief grote sticky header op tablets blijft een bekend
verbeterpunt voor een toekomstige upgrade.

**Status: Geslaagd**

#### Testbewijzen

![12.8E2a - Tablet header en navigatie](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E2a-werkenbij-responsive-768px-header-navigatie-geslaagd.png)

![12.8E2b - Tablet inhoud](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E2b-werkenbij-responsive-768px-inhoud-geslaagd.png)

![12.8E2c - Tablet sollicitatie en footer](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E2c-werkenbij-responsive-768px-sollicitatie-footer-geslaagd.png)

### 12.8.6 Test 12.8E3 – Responsive weergave 1440 px

**Verwacht resultaat:**

De pagina wordt op een desktopscherm overzichtelijk weergegeven,
met behoud van de CozyBrew-huisstijl.

**Werkelijk resultaat:**

- De header wordt horizontaal uitgelijnd.
- Alle zes navigatieknoppen staan naast elkaar.
- De titels, teksten en opsommingen zijn goed leesbaar.
- De sollicitatielink is duidelijk zichtbaar.
- De footer wordt correct weergegeven.
- Er is geen zichtbare horizontale overflow.

**Status: Geslaagd**

#### Testbewijzen

![12.8E3a - Desktop header en inhoud](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E3a-werkenbij-responsive-1440px-header-inhoud-geslaagd.png)

![12.8E3b - Desktop sollicitatie en footer](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E3b-werkenbij-responsive-1440px-sollicitatie-footer-geslaagd.png)

### 12.8.7 Test 12.8E4 – Sollicitatielink en toetsenbordfocus

**Verwacht resultaat:**

De sollicitatielink is bereikbaar via het toetsenbord,
heeft een zichtbare focusindicatie en opent bij activering
het ingestelde e-mailprogramma met het juiste ontvangstadres.

**Werkelijk resultaat:**

- De sollicitatielink is bereikbaar via de Tab-toets.
- De focusrand rondom het e-mailadres is duidelijk zichtbaar.
- De Enter-toets activeert de `mailto:`-link.
- Het ingestelde e-mailprogramma wordt geopend.
- `management@cozybrew.nl` wordt automatisch als ontvanger ingevuld.

Er is geen daadwerkelijke e-mailverzending uitgevoerd.

De test controleert het openen van het e-mailprogramma en
het invullen van de ontvanger, niet de aflevering van e-mail.

**Status: Geslaagd**

#### Testbewijzen

![12.8E4a - Zichtbare toetsenbordfocus](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E4a-werkenbij-toetsenbordfocus-sollicitatielink-geslaagd.png)

![12.8E4b - Werking mailto-link](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E4b-werkenbij-sollicitatielink-mailto-geslaagd.png)

#### Privacy

Bij het opslaan van het testbewijs moet het persoonlijke
e-mailadres van de afzender onleesbaar worden gemaakt.

Hiermee wordt voorkomen dat persoonlijke gegevens onnodig
worden opgenomen in de GitHub-repository.

### 12.8.8 Test 12.8E5 – JavaScript-consolecontrole

**Verwacht resultaat:**

De gedeelde JavaScript-functionaliteit wordt correct uitgevoerd
zonder zichtbare fouten afkomstig uit de CozyBrew-projectcode.

**Werkelijk resultaat:**

- De huidige datum wordt correct bepaald.
- De weekdag wordt correct weergegeven.
- De openingstijden worden correct berekend.
- Er zijn geen zichtbare fouten afkomstig uit `script.js`.

Console-uitvoer:

- Het is vandaag woensdag (9-12-2026).
- Vandaag zijn we open van 12:00 tot 18:00.

De bekende Permissions Policy-melding vanuit `NSSS_CS.js`
is nog aanwezig. Deze melding verwijst niet naar een van
de eigen CozyBrew-scriptbestanden. De exacte herkomst is
tijdens deze eindcontrole niet opnieuw vastgesteld.

**Status: Geslaagd**

#### Testbewijs

![12.8E5 - Consolecontrole](docs/testing/upgrade-1.0-eindcontrole/12.8-werkenbij-eindcontrole/12.8E5-werkenbij-consolecontrole-geslaagd.png)

### 12.8.9 Dark-Mode en toegankelijkheid

De werking van Dark-Mode en Makkelijker lezen is eerder
gecontroleerd en gedocumenteerd in hoofdstuk 11.

Deze controles zijn daarom niet opnieuw als afzonderlijke
testscenario's uitgevoerd binnen deze eindcontrole.

### 12.8.10 Uitgevoerde correcties

Tijdens deze eindcontrole zijn geen functionele of visuele
problemen vastgesteld die een directe codewijziging vereisen.

Er zijn daarom geen wijzigingen uitgevoerd in:

- HTML
- CSS
- JavaScript

De bestaande implementatie blijft behouden.

### 12.8.11 Samenvatting testresultaten

| Onderdeel | Aantal |
|---|---:|
| Uitgevoerde testscenario's | 5 |
| Geslaagde testscenario's | 5 |
| Mislukte testscenario's | 0 |
| Screenshots | 12 |
| Vastgestelde blokkerende bugs | 0 |
| Codewijzigingen | 0 |
| Slagingspercentage | 100% |

### 12.8.12 Conclusie

De pagina Werken bij heeft alle vijf geplande
eindcontroles succesvol doorstaan.

De responsive weergave, toetsenbordtoegankelijkheid,
sollicitatielink en gedeelde JavaScript-functionaliteit
functioneren binnen de geteste scenario's zoals verwacht.

De bestaande vormgeving en functionaliteit blijven behouden.

De pagina Werken bij is hiermee functioneel afgerond
voor CozyBrew Upgrade 1.0.

**Eindstatus: Afgerond – Geslaagd.**

## 12.7 Functionele eindcontrole – Contactpagina

### 12.7.1 Doel van de eindcontrole

Het doel van deze eindcontrole is vaststellen of de contactpagina
binnen CozyBrew Upgrade 1.0 correct functioneert, responsive wordt
weergegeven en toegankelijk is via het toetsenbord.

Daarnaast wordt gecontroleerd of het contactformulier ongeldige
invoer tegenhoudt en na geldige invoer correct wordt verwerkt.

### 12.7.2 Testomgeving

- Testdatum: 10 december 2026
- Project: CozyBrew Upgrade 1.0
- Branch: `debora/cozy-brew-upgrade-1.0`
- Browser: Google Chrome
- Testmethode: handmatige functionele en visuele controle
- Hulpmiddelen: Chrome DevTools, toetsenbord en Visual Studio Code

Gecontroleerde bestanden:

- `code/contact.html`
- `code/css/style.css`
- `code/javascript/script.js`

### 12.7.3 Analyse bestaande implementatie

De contactpagina bestaat uit twee onderdelen:

- Contactgegevens met adres en e-maillink.
- Contactformulier met naam, e-mailadres en bericht.

Het contactformulier maakt gebruik van HTML-validatie:

| Veld | HTML-validatie |
|---|---|
| Naam | `type="text"` en `required` |
| E-mailadres | `type="email"` en `required` |
| Bericht | `textarea` en `required` |

De verwerking van het formulier vindt plaats in de gedeelde
JavaScript-functie `submitButton()` in `script.js`.

Het contactformulier is momenteel een frontendsimulatie.
Er wordt geen daadwerkelijk bericht naar een server of
e-mailadres verstuurd.

Backendverwerking staat gepland voor Upgrade 2.0.

### 12.7.4 Overzicht testscenario's

| Test-ID | Testscenario | Eindresultaat |
|---|---|---|
| 12.7E1 | Responsive 320 × 568 px | Geslaagd |
| 12.7E2 | Responsive 768 × 1024 px | Geslaagd |
| 12.7E3 | Responsive 1440 × 900 px | Geslaagd |
| 12.7E4a | Validatie lege velden | Geslaagd |
| 12.7E4b | Validatie ongeldig e-mailadres | Geslaagd |
| 12.7E4c | Validatie naam met alleen spaties | Geslaagd na correctie |
| 12.7E4d | Validatie bericht met alleen spaties | Geslaagd na correctie |
| 12.7E5 | Geldige invoer, bevestiging en reset | Geslaagd |
| 12.7E6 | E-maillink en toetsenbordfocus | Geslaagd |
| 12.7E7 | JavaScript-consolecontrole | Geslaagd |

### 12.7.5 Test 12.7E1 – Responsive weergave 320 px

**Verwacht resultaat:**

De contactpagina wordt correct weergegeven op een klein
mobiel scherm, zonder horizontale overflow of onleesbare onderdelen.

**Werkelijk resultaat:**

- De header en het logo worden correct weergegeven.
- De toegankelijkheidsknoppen staan onder elkaar.
- De navigatie wordt weergegeven in één kolom.
- De contactkaarten staan onder elkaar.
- De contactgegevens zijn goed leesbaar.
- De invoervelden passen binnen de beschikbare ruimte.
- De Verstuurknop en footer worden correct weergegeven.
- Er is geen zichtbare horizontale overflow.

**Status: Geslaagd**

#### Testbewijzen

![12.7E1a - Mobiele header](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E1a-contactpagina-responsive-320px-header-geslaagd.png)

![12.7E1b - Mobiele navigatie](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E1b-contactpagina-responsive-320px-navigatie-geslaagd.png)

![12.7E1c - Mobiele contactgegevens](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E1c-contactpagina-responsive-320px-contactgegevens-geslaagd.png)

![12.7E1d - Mobiel formulier en footer](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E1d-contactpagina-responsive-320px-formulier-footer-geslaagd.png)

### 12.7.6 Test 12.7E2 – Responsive weergave 768 px

**Verwacht resultaat:**

De contactpagina past zich correct aan de schermbreedte
van een tablet aan.

**Werkelijk resultaat:**

- De header en het logo worden correct weergegeven.
- De toegankelijkheidsknoppen staan naast elkaar.
- De navigatie wordt weergegeven in twee kolommen.
- De contactgegevens en het contactformulier staan naast elkaar.
- Beide contactkaarten zijn gelijkmatig uitgelijnd.
- De invoervelden passen binnen de beschikbare ruimte.
- De footer wordt op één rij weergegeven.
- Er is geen zichtbare horizontale overflow.

De relatief grote sticky header op tablets blijft een bekend
verbeterpunt voor een toekomstige upgrade.

**Status: Geslaagd**

#### Testbewijzen

![12.7E2a - Tablet header en navigatie](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E2a-contactpagina-responsive-768px-header-navigatie-geslaagd.png)

![12.7E2b - Tablet contactkaarten](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E2b-contactpagina-responsive-768px-contactkaarten-geslaagd.png)

![12.7E2c - Tablet formulier en footer](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E2c-contactpagina-responsive-768px-formulier-footer-geslaagd.png)

### 12.7.7 Test 12.7E3 – Responsive weergave 1440 px

**Verwacht resultaat:**

De contactpagina wordt op een desktopscherm overzichtelijk
weergegeven met behoud van de CozyBrew-huisstijl.

**Werkelijk resultaat:**

- De header wordt horizontaal uitgelijnd.
- Alle zes navigatieknoppen staan naast elkaar.
- Beide contactkaarten staan naast elkaar.
- De invoervelden en Verstuurknop worden correct weergegeven.
- De footer wordt op één rij weergegeven.
- Er is geen zichtbare horizontale overflow.

**Status: Geslaagd**

#### Testbewijzen

![12.7E3a - Desktop header en contactkaarten](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E3a-contactpagina-responsive-1440px-header-contactkaarten-geslaagd.png)

![12.7E3b - Desktop formulier en footer](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E3b-contactpagina-responsive-1440px-formulier-footer-geslaagd.png)

### 12.7.8 Test 12.7E4 – Formuliervalidatie

#### 12.7E4a – Lege verplichte velden

**Verwacht resultaat:**

Een volledig leeg contactformulier mag niet worden verwerkt.

**Werkelijk resultaat:**

- De browser blokkeert de formulierverwerking.
- De focus gaat naar het eerste verplichte invoerveld.
- De melding "Vul dit veld in" verschijnt.

De HTML-validatie met `required` functioneert correct
voor deze testsituatie.

**Status: Geslaagd**

![12.7E4a - Validatie lege velden](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E4a-contactpagina-validatie-lege-velden-geslaagd.png)

#### 12.7E4b – Ongeldig e-mailadres

**Verwacht resultaat:**

Een e-mailadres zonder @-teken wordt geweigerd.

**Werkelijk resultaat:**

- De browser herkent het ongeldige e-mailadres.
- Een validatiemelding over het ontbrekende @-teken verschijnt.
- De focus gaat naar het e-mailveld.
- De overige ingevoerde gegevens blijven behouden.
- Het formulier wordt niet verwerkt.

De HTML-validatie met `type="email"` functioneert correct
voor deze ongeldige invoer.

**Status: Geslaagd**

![12.7E4b - Validatie ongeldig e-mailadres](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E4b-contactpagina-validatie-email-geslaagd.png)

#### 12.7E4c – Naam met alleen spaties

**Testgegevens:**

- Naam: vijf spaties.
- E-mailadres: geldig formaat.
- Bericht: geldig ingevuld.

**Verwacht resultaat:**

Een naam die uitsluitend uit spaties bestaat, mag niet
als geldige invoer worden geaccepteerd.

**Werkelijk resultaat vóór correctie:**

Het formulier accepteert de invoer en toont onterecht
een succesmelding.

**Status vóór correctie: Mislukt**

![12.7E4c - Naamvalidatie vóór correctie](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E4c-contactpagina-validatie-naam-alleen-spaties-mislukt-voor.png)

**Oorzaak:**

De bestaande HTML-validatie met `required` controleert
of het veld een waarde bevat. Spaties worden daarbij
niet automatisch als lege invoer behandeld.

Een aanvullende JavaScript-controle met `.trim()` ontbrak.

**Werkelijk resultaat na correctie:**

- De naam met alleen spaties wordt geweigerd.
- De melding "Vul alstublieft uw naam in" verschijnt.
- De focus gaat terug naar het naamveld.
- De overige ingevoerde gegevens blijven behouden.
- Het formulier wordt niet verwerkt.

**Status na correctie: Geslaagd**

![12.7E4c - Naamvalidatie na correctie](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E4c-contactpagina-validatie-naam-alleen-spaties-geslaagd-na.png)

#### 12.7E4d – Bericht met alleen spaties

**Testgegevens:**

- Naam: geldig ingevuld.
- E-mailadres: geldig formaat.
- Bericht: vijf spaties.

**Verwacht resultaat:**

Een bericht dat uitsluitend uit spaties bestaat, mag
niet als geldige invoer worden geaccepteerd.

**Werkelijk resultaat vóór correctie:**

- Het bericht met alleen spaties wordt geaccepteerd.
- Alle invoervelden worden leeggemaakt.
- Er verschijnt onterecht een succesmelding.

**Status vóór correctie: Mislukt**

![12.7E4d - Berichtvalidatie vóór correctie](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E4d-contactpagina-validatie-bericht-alleen-spaties-mislukt-voor.png)

**Oorzaak:**

Ook bij het berichtveld ontbrak een aanvullende
JavaScript-validatie met `.trim()`.

**Werkelijk resultaat na correctie:**

- Het bericht met alleen spaties wordt geweigerd.
- De melding "Vul alstublieft een bericht in" verschijnt.
- De focus gaat terug naar het berichtveld.
- Naam en e-mailadres blijven behouden.
- Het formulier wordt niet verwerkt.

**Status na correctie: Geslaagd**

![12.7E4d - Berichtvalidatie na correctie](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E4d-contactpagina-validatie-bericht-alleen-spaties-geslaagd-na.png)

### 12.7.9 JavaScript-correctie en debugging

Tijdens de formuliervalidatie zijn twee problemen vastgesteld:

1. Een naam met alleen spaties werd geaccepteerd.
2. Een bericht met alleen spaties werd geaccepteerd.

Beide problemen zijn opgelost in:

`code/javascript/script.js`

#### Oorspronkelijke implementatie

```javascript
function submitButton(event) {
    event.preventDefault();
    contactSubmitForm.reset();
    document.querySelector('#contact-form-status').textContent =
        "Bericht is succesvol verzonden";
}
```

De oorspronkelijke functie voorkwam de standaardverzending,
maakte het formulier leeg en toonde een succesmelding.

Er was echter geen aanvullende controle op invoer die
uitsluitend uit witruimte bestond.

#### Gecorrigeerde implementatie

```javascript
function submitButton(event) {
    event.preventDefault();

    const naamVeld = document.getElementById("naam-input");
    const berichtVeld = document.getElementById("bericht-input");
    const contactStatus = document.getElementById("contact-form-status");

    // Naam met alleen spaties afvangen
    if (naamVeld.value.trim() === "") {
        contactStatus.textContent = "Vul alstublieft uw naam in";
        naamVeld.focus();
        return;
    }

    // Bericht met alleen spaties afvangen
    if (berichtVeld.value.trim() === "") {
        contactStatus.textContent = "Vul alstublieft een bericht in";
        berichtVeld.focus();
        return;
    }

    // Formulier leegmaken na succesvolle verwerking
    contactSubmitForm.reset();
    contactStatus.textContent =
        "Bericht is succesvol verwerkt (demonstratie).";
}
```

#### Toegepaste JavaScript-technieken

| Techniek | Functie |
|---|---|
| `event.preventDefault()` | Voorkomt standaardverzending van het formulier. |
| `getElementById()` | Haalt het betreffende HTML-element op. |
| `.value` | Leest de ingevoerde waarde uit. |
| `.trim()` | Verwijdert witruimte aan het begin en einde van een string. |
| `=== ""` | Controleert of de waarde na trimmen leeg is. |
| `textContent` | Toont een tekstmelding zonder HTML te interpreteren. |
| `focus()` | Verplaatst de focus naar het ongeldige invoerveld. |
| `return` | Stopt de verdere uitvoering van de functie. |
| `reset()` | Zet het formulier terug naar de oorspronkelijke waarden. |

Door gebruik te maken van een early return wordt verdere
formulierverwerking bij ongeldige invoer voorkomen.

Het formulier wordt pas leeggemaakt wanneer de aanvullende
JavaScript-validatie succesvol is doorlopen.

#### Debugging tijdens de implementatie

Tijdens het invoeren van de correctie zijn twee onjuiste
codeaanvullingen ontstaan.

| Onjuiste code | Correcte code |
|---|---|
| `naamVeld.ariaValueMax.trim()` | `naamVeld.value.trim()` |
| `contactSubmitForm.requestFullscreen()` | `contactSubmitForm.reset()` |

De eigenschap `ariaValueMax` leest niet de ingevoerde naam uit.
Het aanroepen van `.trim()` op een ontbrekende waarde kan
een TypeError veroorzaken en de functie onderbreken.

De methode `requestFullscreen()` is bedoeld voor volledige
schermweergave en maakt het formulier niet leeg.

Beide onjuiste codeaanvullingen zijn gecorrigeerd.
Daarna zijn de betreffende testscenario's opnieuw uitgevoerd.

#### Verduidelijking succesmelding

De oorspronkelijke melding:

"Bericht is succesvol verzonden"

is vervangen door:

"Bericht is succesvol verwerkt (demonstratie)."

Hiermee wordt duidelijk gemaakt dat de huidige implementatie
een frontendsimulatie is en nog geen daadwerkelijke
berichtverzending uitvoert.

### 12.7.10 Test 12.7E5 – Geldige invoer, bevestiging en reset

**Verwacht resultaat:**

Na het corrigeren van ongeldige invoer moet de gebruiker
het contactformulier alsnog succesvol kunnen verwerken,
zonder de pagina opnieuw te laden.

**Werkelijk resultaat:**

- De gebruiker corrigeert het berichtveld.
- Geldige invoer wordt geaccepteerd.
- De eerdere foutmelding wordt vervangen door een succesmelding.
- Alle drie de invoervelden worden leeggemaakt.
- De gebruiker kan na een validatiefout succesvol verder.

De volgende bevestiging verschijnt:

"Bericht is succesvol verwerkt (demonstratie)."

**Status: Geslaagd**

#### Testbewijs

![12.7E5 - Succesvolle verwerking en reset](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E5-contactpagina-bevestiging-reset-geslaagd.png)

### 12.7.11 Test 12.7E6 – E-maillink en toetsenbordfocus

#### 12.7E6a – Toetsenbordfocus e-maillink

**Verwacht resultaat:**

De e-maillink is bereikbaar via het toetsenbord en
heeft een zichtbare focusindicatie.

**Werkelijk resultaat:**

- De e-maillink is bereikbaar via toetsenbordnavigatie.
- De focusrand rondom het e-mailadres is zichtbaar.
- Het e-mailadres blijft leesbaar.

**Status: Geslaagd**

![12.7E6a - Toetsenbordfocus e-maillink](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E6a-contactpagina-toetsenbordfocus-email-geslaagd.png)

#### 12.7E6b – Werking mailto-link

**Verwacht resultaat:**

Bij activering van de e-maillink met de Enter-toets
wordt het ingestelde e-mailprogramma geopend met het
juiste ontvangstadres.

**Werkelijk resultaat:**

- De Enter-toets activeert de `mailto:`-link.
- Het e-mailprogramma wordt geopend.
- `info@cozybrew.nl` wordt automatisch als ontvanger ingevuld.

Er is geen daadwerkelijke e-mailverzending uitgevoerd.

De test controleert het openen van het e-mailprogramma
en het invullen van de ontvanger, niet de aflevering
van e-mail.

**Status: Geslaagd**

![12.7E6b - Werking mailto-link](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E6b-contactpagina-mailto-geslaagd.png)

#### Privacy

Bij het maken van het testbewijs is bewust rekening
gehouden met de bescherming van persoonsgegevens.

Het persoonlijke e-mailadres van de afzender is niet
zichtbaar in het opgeslagen screenshot.

#### 12.7E6c – Toetsenbordfocus Verstuurknop

**Verwacht resultaat:**

De Verstuurknop is bereikbaar via de Tab-toets en
heeft een zichtbare focusindicatie.

**Werkelijk resultaat:**

- De knop is bereikbaar via het toetsenbord.
- De focusrand is duidelijk zichtbaar.
- De tekst op de knop blijft leesbaar.

De aanvankelijke twijfel over de zichtbaarheid van de
toetsenbordfocus is met een aanvullende controle weggenomen.

Er was geen CSS-correctie nodig.

**Status: Geslaagd**

![12.7E6c - Toetsenbordfocus Verstuurknop](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E6c-contactpagina-toetsenbordfocus-verstuurknop-geslaagd.png)

### 12.7.12 Test 12.7E7 – JavaScript-consolecontrole

**Verwacht resultaat:**

De gedeelde JavaScript-functionaliteit en de aangepaste
contactformulierverwerking worden uitgevoerd zonder
zichtbare fouten afkomstig uit de CozyBrew-projectcode.

**Werkelijk resultaat:**

- De huidige datum wordt correct bepaald.
- De weekdag wordt correct weergegeven.
- De openingstijden worden correct berekend.
- Het contactformulier wordt succesvol verwerkt.
- De invoervelden worden leeggemaakt.
- De succesmelding wordt correct weergegeven.
- Er zijn geen zichtbare fouten afkomstig uit `script.js`.

Console-uitvoer:

- Het is vandaag donderdag (10-12-2026).
- Vandaag zijn we open van 12:00 tot 21:00.

De volgende bekende consolemeldingen zijn nog aanwezig:

- `NSSS_CS.js`: Permissions Policy violation.
- `ContentIsolatedWorld.js`: CS WAX not initialized.

Deze meldingen verwijzen niet naar de eigen
CozyBrew-scriptbestanden. De exacte herkomst is tijdens
deze eindcontrole niet opnieuw vastgesteld.

**Status: Geslaagd**

#### Testbewijs

![12.7E7 - Consolecontrole na correctie](docs/testing/upgrade-1.0-eindcontrole/12.7-contactpagina-eindcontrole/12.7E7-contactpagina-consolecontrole-geslaagd.png)

### 12.7.13 Dark-Mode en toegankelijkheid

De werking van Dark-Mode en Makkelijker lezen is eerder
gecontroleerd en gedocumenteerd in hoofdstuk 11.

Deze controles zijn daarom niet opnieuw als afzonderlijke
testscenario's uitgevoerd binnen deze eindcontrole.

De toetsenbordfocus van de e-maillink en de Verstuurknop
is tijdens deze eindcontrole wel afzonderlijk gecontroleerd.

### 12.7.14 Aandachtspunten voor toekomstige verbeteringen

Tijdens de eindcontrole zijn de volgende niet-blokkerende
aandachtspunten vastgesteld:

- De navigatie op de contactpagina bevat geen emoji's,
  terwijl andere pagina's deze wel bevatten.
- De sticky header neemt op tablets relatief veel
  schermruimte in beslag.
- De statusmeldingen kunnen in een toekomstige upgrade
  verder worden verbeterd met toegankelijke live regions
  en afzonderlijke fout- en successtijlen.
- Daadwerkelijke berichtverzending en server-side validatie
  worden meegenomen in Upgrade 2.0.

Deze punten vereisen geen directe wijziging binnen de
huidige functionele eindcontrole.

### 12.7.15 Samenvatting testresultaten

| Onderdeel | Aantal |
|---|---:|
| Geplande hoofdtestgroepen | 7 |
| Geslaagde hoofdtestgroepen | 7 |
| Aanvankelijk mislukte validatiescenario's | 2 |
| Succesvolle hertesten | 2 |
| Resterende mislukte testscenario's | 0 |
| Screenshots | 20 |
| Vastgestelde en opgeloste validatieproblemen | 2 |
| Gewijzigde JavaScript-bestanden | 1 |
| Gewijzigde HTML-bestanden | 0 |
| Gewijzigde CSS-bestanden | 0 |
| Slagingspercentage hoofdtestgroepen | 100% |

De bestaande HTML-validatie is vóór de JavaScript-correctie
getest. De HTML-validatieregels zijn ongewijzigd gebleven.

De twee vastgestelde JavaScript-validatieproblemen zijn
na correctie afzonderlijk opnieuw getest.

### 12.7.16 Conclusie

De contactpagina heeft alle zeven geplande hoofdtestgroepen
succesvol doorstaan.

Tijdens de eindcontrole zijn twee validatieproblemen
vastgesteld waarbij invoer met alleen spaties ten onrechte
werd geaccepteerd.

Beide problemen zijn opgelost door aanvullende
JavaScript-validatie met `.trim()` en early returns.

De daaropvolgende hertesten bevestigen dat ongeldige
invoer wordt tegengehouden, foutmeldingen worden weergegeven
en geldige invoer behouden blijft totdat het formulier
succesvol wordt verwerkt.

De responsive weergave, e-maillink, toetsenbordfocus
en formulierverwerking functioneren binnen de geteste
scenario's zoals verwacht.

De contactpagina is hiermee functioneel afgerond
voor CozyBrew Upgrade 1.0.

**Eindstatus: Afgerond – Geslaagd.**

## 12.9 Verbetering zichtbaarheid logo in Dark-Mode

### 12.9.1 Aanleiding

Tijdens een aanvullende gebruikersobservatie is vastgesteld
dat het CozyBrew-logo in Dark-Mode onvoldoende opvalt
tegen de donkere achtergrond.

### 12.9.2 Uitgevoerde verbetering

Datum: 10 december 2026

Gewijzigd bestand: `code/css/style.css`

```css
/* Logo beter zichtbaar in dark-mode */
body.donker .logo {
    filter: brightness(1.7);
}
```

Met het CSS-filter `brightness(1.7)` wordt de helderheid
van het logo verhoogd naar 170% van de oorspronkelijke
helderheid.

Het filter wordt uitsluitend toegepast wanneer de klasse
`donker` actief is op het body-element.

Hierdoor blijft de oorspronkelijke logoafbeelding behouden
en zijn geen aanvullende HTML- of JavaScript-wijzigingen nodig.

### 12.9.3 Testresultaten

| Test-ID | Controle | Resultaat |
|---|---|---|
| 12.9E1a | Verhoogde helderheid in Dark-Mode | Geslaagd |
| 12.9E1b | Oorspronkelijke kleuren in Light-Mode | Geslaagd |
| 12.9E1c | Werking op andere pagina's | Geslaagd |

De verbeterde weergave is handmatig gecontroleerd op
alle zes pagina's van CozyBrew.

### 12.9.4 Testbewijzen

![12.9E1a - Verbeterd logo in Dark-Mode](docs/testing/upgrade-1.0-eindcontrole/12.9-logo-darkmode/12.9E1a-logo-darkmode-helderheid-geslaagd.png)

![12.9E1b - Origineel logo in Light-Mode](docs/testing/upgrade-1.0-eindcontrole/12.9-logo-darkmode/12.9E1b-logo-lightmode-origineel-geslaagd.png)

![12.9E1c - Dark-Mode op andere pagina](docs/testing/upgrade-1.0-eindcontrole/12.9-logo-darkmode/12.9E1c-logo-darkmode-andere-pagina-geslaagd.png)

### 12.9.5 Conclusie

Het CozyBrew-logo is beter zichtbaar in Dark-Mode,
met behoud van de oorspronkelijke huisstijl.

De verbetering is gerealiseerd met één CSS-regel
en zonder duplicatie van afbeeldingen of programmacode.

Alle drie de aanvullende controles zijn geslaagd.

**Eindstatus: Afgerond – Geslaagd.**

## 12.10 Algemene eindconclusie – CozyBrew Upgrade 1.0

### 12.10.1 Projectstatus

- Project: CozyBrew Upgrade 1.0
- Ontwikkelaar: Debora Rodriguez
- Afrondingsdatum: 10 december 2026
- Branch: `debora/cozy-brew-upgrade-1.0`
- Projecttype: Individuele doorontwikkeling

### 12.10.2 Doelstelling

Het doel van Upgrade 1.0 was het verbeteren van de bestaande
CozyBrew-website op het gebied van vormgeving, gebruiksvriendelijkheid,
toegankelijkheid, functionaliteit en onderhoudbaarheid.

Hierbij is voortgebouwd op de bestaande implementatie,
met behoud van de herkenbare CozyBrew-huisstijl.

### 12.10.3 Gerealiseerde verbeteringen

#### Vormgeving en responsive design

- Consistente CozyBrew-huisstijl.
- Verbeterde header, navigatie en footer.
- Responsive weergave op mobiele apparaten, tablets en desktops.
- Verbeterde productkaarten op de menukaart.
- Responsive winkelwagen.
- Verbeterde vormgeving van de formulieren.
- Knoppenanimaties en visuele interactie.
- Verbeterde zichtbaarheid van het logo in Dark-Mode.

#### Toegankelijkheid

- Dark-Mode op alle zes pagina's.
- Functionaliteit voor makkelijker lezen.
- Zichtbare toetsenbordfocus bij geteste interactieve elementen.
- Leesbare invoervelden in Dark-Mode.
- Controle van e-maillinks via het toetsenbord.

#### Functionaliteit en gegevensverwerking

- Centrale productgegevens via JSON.
- Ophalen en verwerken van productgegevens met Fetch.
- Dynamische weergave van producten.
- Integratie tussen menukaart en bestelpagina.
- Bewaren van winkelwagengegevens met sessionStorage.
- Aanpassen van productaantallen.
- Verwijderen van producten uit de winkelwagen.
- Automatische prijsberekeningen.
- Dynamische openingstijden.
- Reserveringstijden op basis van de gekozen datum.
- Controle op sluitingsdagen.
- Bevestigingsmeldingen en formulierreset.

#### Validatie en veiligere verwerking

- HTML-validatie van verplichte invoervelden.
- Aanvullende JavaScript-validatie.
- Afvangen van invoer die uitsluitend uit spaties bestaat.
- Afvangen van een leeggemaakt reserveringsdatumveld.
- Gebruik van early returns bij ongeldige invoer.
- Gebruik van textContent voor veilige tekstweergave.
- Privacybewust omgaan met testgegevens en screenshots.

### 12.10.4 Resultaten functionele eindcontrole

| Pagina | Eindstatus |
|---|---|
| Homepage | Geslaagd |
| Menukaart | Geslaagd |
| Bestelpagina | Geslaagd |
| Reserveringspagina | Geslaagd |
| Contactpagina | Geslaagd |
| Werken bij | Geslaagd |

Ook de aanvullende controle van het logo in Dark-Mode
is succesvol afgerond.

Alle geplande pagina-eindcontroles zijn uitgevoerd.

De tijdens deze controles vastgestelde problemen zijn
gecorrigeerd en de betreffende scenario's zijn opnieuw getest.

De testresultaten en bijbehorende testbewijzen zijn
vastgelegd in hoofdstuk 12 en de bijbehorende testmappen.

### 12.10.5 Ontwikkel- en testmethode

Tijdens Upgrade 1.0 is iteratief gewerkt volgens
de volgende stappen:

1. Bestaande implementatie analyseren.
2. Verwacht gedrag bepalen.
3. Testscenario uitvoeren.
4. Werkelijk resultaat vastleggen.
5. Eventuele problemen onderzoeken.
6. Gerichte correctie uitvoeren.
7. Hertest uitvoeren.
8. Testbewijzen en documentatie bijwerken.
9. Wijzigingen controleren, committen en pushen.

Hierbij is bewust gekozen om werkende functionaliteit
niet onnodig te wijzigen.

### 12.10.6 Versiebeheer

Voor het versiebeheer is gebruikgemaakt van Git en GitHub.

De werkzaamheden zijn uitgevoerd op de individuele branch:

`debora/cozy-brew-upgrade-1.0`

Wijzigingen zijn stapsgewijs gecontroleerd, gedocumenteerd,
gecommit en gepusht.

De individuele doorontwikkeling is niet gemerged naar main.

### 12.10.7 Afbakening en beperkingen

CozyBrew Upgrade 1.0 is een frontendimplementatie
met HTML, CSS, JavaScript en JSON.

De huidige bestel-, reserverings- en contactfunctionaliteiten
zijn demonstraties van de verwerking aan de clientzijde.

Er is nog geen volledige backendimplementatie voor
daadwerkelijke bestellingen, reserveringen en berichtverzending.

De uitgevoerde handmatige tests bevestigen de werking
binnen de beschreven testscenario's en testomgeving.
Zij vormen geen garantie dat alle mogelijke situaties
of beveiligingsrisico's zijn afgedekt.

### 12.10.8 Toekomstige verbeteringen – Upgrade 2.0

De volgende verbeterpunten worden meegenomen in een
toekomstige ontwikkelfase:

- Verdere vereenvoudiging en structurering van CSS.
- Verdere modularisering van JavaScript.
- Optimalisatie van de sticky header op tablets.
- Uniforme en beter toegankelijke validatiemeldingen.
- Consistente navigatieweergave op alle pagina's.
- Aanvullende stijlvolle animaties.
- Verdere ontwikkeling van de productfunctionaliteit.
- Backendimplementatie met PHP.
- Database-integratie.
- Server-side validatie.
- Daadwerkelijke verwerking van bestellingen,
  reserveringen en contactberichten.
- Reserveringsduur en uiterste reserveringstijd.
- Beheeromgeving voor CozyBrew.

Deze verbeteringen vallen buiten de huidige scope
van Upgrade 1.0.

### 12.10.9 Persoonlijke ontwikkeling

Tijdens dit project heb ik mijn kennis en vaardigheden
verder ontwikkeld op het gebied van:

- HTML en semantische structuur.
- CSS en responsive design.
- JavaScript en DOM-manipulatie.
- JSON en Fetch.
- SessionStorage.
- Formuliervalidatie.
- Debugging en foutanalyse.
- Functioneel testen en hertesten.
- Toegankelijkheid en privacy.
- Git en GitHub.
- Technische documentatie.

Ik heb geleerd om tijdens het ontwikkelen niet alleen
te kijken naar de gewenste werking, maar ook naar
ongeldige invoer, uitzonderingssituaties en mogelijke
gevolgen van wijzigingen.

AI is gebruikt als ondersteunend hulpmiddel bij uitleg,
codevoorstellen, debugging, testplanning en documentatie.

De verdere verdieping van mijn kennis en het zelfstandig
kunnen toelichten van mijn eigen implementatie vormen
een belangrijk onderdeel van mijn assessmentvoorbereiding.

### 12.10.10 Definitieve conclusie

De doelstellingen van CozyBrew Upgrade 1.0 zijn binnen
de vastgestelde projectscope gerealiseerd.

Alle zes pagina's hebben de geplande functionele
eindcontroles succesvol doorstaan.

De gerealiseerde verbeteringen en testresultaten zijn
gedocumenteerd en de individuele ontwikkelgeschiedenis
is behouden.

Upgrade 1.0 vormt hiermee een stabiele frontendbasis
voor verdere ontwikkeling in Upgrade 2.0.

**Eindstatus: Afgerond – Geslaagd.**

**Afgerond op 10 december 2026.**