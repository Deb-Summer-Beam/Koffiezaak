# Cozy Brew - Technisch Ontwerp

## 1. Inleiding

Dit technisch ontwerp (TO) beschrijft hoe de Cozy Brew-website is opgebouwd. Waar het [functioneel ontwerp](../ontwerp/functioneel-ontwerp.md) beschrijft wat de bezoeker op de website kan doen, legt dit document uit hoe dat gerealiseerd is: welke technieken we gebruiken, hoe de bestanden zijn opgebouwd, welke functies en gegevens de belangrijkste onderdelen vormen en hoe de website gegevens ophaalt en verwerkt. 

Het document is bedoeld voor ontwikkelaars die aan de website verder werken of hem willen nabouwen. Het TO groeit mee met het project: bij een technische wijziging wordt het bijgewerkt. Waar mogelijk verwijzen we naar bestaande bestanden, diagrammen en testverslagen, in plaats van dezelfde inhoud opnieuw te tonen in dit bestand. 


## 2. Technieken en bestandsstructuur
### 2.1 Gebruikte technieken
De website is gebouwd met HTML, CSS en JavaScript. Hieronder staat per techniek waarvoor wij hem gebruiken. 

#### HTML5
De structuur van elke pagina is opgebouwd met semantische HTML-elementen, zoals `<header>`, `<nav>`, `<main>`, `<section>`, `<form>` en `<footer>`. Deze elementen geven aan wat een onderdeel is, niet alleen hoe het eruitziet. Dat maakt de code leesbaarder voor developers en helpt schermlezers om de opbouw van de pagina te begrijpen. De productkaarten op het menu zijn `<article>`-elementen. Deze staan niet in de HTML, maar worden door JavaScript aangemaakt (zie 4.2). 

#### Formuliervalidatie
De formulieren voor bestellen, reserveren en contact controleren de invoer in HTML en JavaScript samen.

In de HTML staat per veld aan welke regels de invoer moet voldoen:
- `required`: het veld is verplicht;
- `type="email"`: de invoer moet een e-mailadres zijn;
- `type="tel"` met `pattern`: 10 tot 15 tekens, alleen cijfers, spaties en een `+`. Op een telefoon verschijnt een cijfertoetsenbord;
- `type="date"`: de bezoeker kiest een datum uit een kalender;
- `type="number"` met `min="1"`: het aantal is minimaal 1.

Op de formulieren staat ook `novalidate`. De browser toont dan geen eigen pop-ups. In plaats daarvan controleert `validatie.js` de velden en zet het een Nederlandse melding onder het veld dat niet klopt. Het veld krijgt ook `aria-invalid="true"`, zodat een schermlezer weet dat er een fout in zit. Door `novalidate` houdt de browser lege velden niet tegen. Daarom controleert `validatie.js` ook zelf of een veld leeg is, of de naam minimaal 2 tekens heeft en of de postcode klopt.

Sommige controles horen bij één pagina. `bestellen.js` controleert of er een product in de winkelwagen zit. `reserveren.js` controleert of Cozy Brew op de gekozen dag open is. Op een sluitingsdag verschijnt de melding "Helaas, we zijn gesloten op deze dag." en kan de bezoeker geen tijd kiezen. Op andere dagen staan alleen de tijden binnen de openingstijden in de lijst.

#### Toegankelijkheid: aria-live
Sommige meldingen veranderen terwijl de bezoeker op de pagina is, zoals "Menu laden..." of een foutmelding. Een schermlezer leest zo'n verandering alleen voor als de HTML dat aangeeft:
- `role="status"` of `aria-live="polite"`: de schermlezer wacht tot hij klaar is met voorlezen. Dit gebruiken we voor gewone meldingen, zoals `#menuStatus` en de bevestiging van een bestelling;
- `role="alert"`: de schermlezer leest de melding direct voor. Dit gebruiken we voor de foutmeldingen onder de formuliervelden.

Zonder deze attributen zou een blinde of slechtziende bezoeker de meldingen missen.

#### CSS: Flexbox en Grid
Alle opmaak staat in één bestand: `style.css`. Voor de layout gebruiken we twee technieken.

**Flexbox** zet elementen in één richting naast of onder elkaar. Dit gebruiken we voor onderdelen die uit één rij of kolom bestaan, zoals de `footer`, de knoppen in de header (`.headerKnoppen`) en een productkaart (`.kaart`).

**Grid** verdeelt de ruimte in rijen én kolommen tegelijk. Dit gebruiken we waar meerdere onderdelen netjes uitgelijnd in een raster moeten staan, zoals de `header`, de navigatie, de producten op het menu (`.categorie-producten`) en de velden van het bestel- en reserveerformulier (`.klantgegevens`, `.productRij` en `.reserveerRij`).

#### CSS: responsive met media queries
De opmaak is eerst gemaakt voor een groot scherm. Met media queries (`max-width`) passen we de layout aan voor kleinere schermen, vooral op vier breakpoints:
- 1024px: kleine laptops en tablets in liggende stand;
- 900px: de onderdelen van de header komen onder elkaar en de navigatie gaat van zes naar twee kolommen;
- 768px: tablets;
- 480px: telefoons.

Onze doelgroep bezoekt de website vooral op een telefoon. Daarom geven we het breakpoint van 480px extra aandacht. Op dat formaat:
- is de header niet meer sticky, zodat hij tijdens het scrollen geen schermruimte inneemt;
- staan de producten in twee kolommen;
- worden het logo en de koppen kleiner;
- hebben de navigatielinks genoeg ruimte (padding) om ze goed met een vinger aan te tikken.

#### JavaScript
JavaScript zorgt voor het gedrag van de website. `script.js` staat op alle pagina's. Daarnaast hebben drie pagina's een eigen bestand: `bestellen.js`, `reserveren.js` en `contact.js`. Met `querySelector` en `getElementById` zoeken we elementen op, met `addEventListener` reageren we op klikken en het verzenden van formulieren, en met `createElement` en `textContent` passen we de pagina aan.

**Modules.** `validatie.js` en `tafel.js` bevatten functies die andere bestanden gebruiken. Met `export` stelt een bestand een functie beschikbaar en met `import` haalt een ander bestand die op. Daarom worden `bestellen.js`, `reserveren.js` en `contact.js` geladen met `type="module"`. Een module wacht uit zichzelf al tot de HTML is ingelezen.

**defer.** `script.js` staat in de `<head>` met het attribuut `defer`. Zonder `defer` stopt de browser met het inlezen van de HTML zodra hij het script tegenkomt, en voert hij de JavaScript direct uit. De elementen die verderop in de pagina staan, bestaan op dat moment nog niet. `querySelector` vindt ze dan niet en het script geeft fouten in de console. Met `defer` downloadt de browser het script alvast op de achtergrond, maar voert hij het pas uit nadat de hele HTML is ingelezen. Zo bestaan alle elementen al wanneer de JavaScript start.

**fetch en JSON.** Het menu wordt met `fetch()` en `async`/`await` opgehaald uit het lokale bestand `menu-groep.json`. Daardoor staan de producten los van de code: een nieuw product toevoegen of een prijs aanpassen kan in de JSON, zonder de JavaScript te veranderen. Hoofdstuk 4 beschrijft hoe dit werkt.

#### Hulpmiddelen
- **Git en GitHub.** Iedereen werkt op een eigen branch, zodat we tegelijk aan verschillende onderdelen kunnen werken zonder elkaars werk te overschrijven. Werk komt via een pull request in de gezamenlijke branch, nadat twee groepsgenoten het hebben goedgekeurd. Hebben twee mensen dezelfde regel aangepast, dan laat Git een mergeconflict zien en kiezen we samen welke versie blijft. De geschiedenis laat zien wie wat wanneer heeft veranderd, en met issues verdelen we de taken.
- **Lucidchart.** Hiermee maken we de UML-diagrammen (use-case, activiteiten en sequence). Een diagram laat in één overzicht zien hoe een proces of functie verloopt, wat in de code zelf lastiger te zien is. De bronbestanden staan als `.vsdx` of `.drawio` in `docs/uml/`.
- **VS Code.** De editor waarin we de code schrijven. Hij heeft ingebouwde Git-ondersteuning en is uit te breiden met extensies die het programmeren makkelijker maken.
- **AI-tools (Claude Code, ChatGPT en GitHub Copilot).** Binnen de groep hebben we AI op vier manieren gebruikt:
  - Afbeeldingen: de afbeeldingen op `index.html` en `menu.html` zijn gegenereerd met ChatGPT, waarbij ons eigen logo in de afbeeldingen is verwerkt.
  - Advies en uitleg: uitleg over hoe een stuk code werkt, of waarom het niet werkt.
  - Codereview: een algemene controle van vooral de JavaScript. De W3C-validator controleert alleen HTML en CSS, dus voor JavaScript gebruikten we AI om fouten op te sporen.
  - Documentatie: hulp bij het formuleren van teksten in de documenten en bij het opsporen van spelfouten.

  AI is voor ons een hulpmiddel en geen vervanging van ons eigen werk. Alle code en tekst die met hulp van AI tot stand is gekomen, hebben we zelf gecontroleerd, getest en begrepen voordat het in het project kwam. Aanpassingen in de code hebben we zelf doorgevoerd.

### 2.2 Bestandsstructuur
```
Koffiezaak/
├── code/
│   ├── index.html
│   ├── menu.html
│   ├── bestelling.html
│   ├── reservering.html
│   ├── contact.html
│   ├── werkenbij.html
│   ├── css/
│   │   └── style.css
│   ├── javascript/
│   │   ├── script.js        (alle pagina's)
│   │   ├── bestellen.js     (alleen bestelling.html)
│   │   ├── reserveren.js    (alleen reservering.html)
│   │   ├── contact.js       (alleen contact.html)
│   │   ├── validatie.js     (module: controle van formuliervelden)
│   │   └── tafel.js         (module: controle van tafels)
│   └── json/
│       ├── menu-groep.json
│       └── openingstijden.json
├── images/
│   └── Producten/
├── design/
│   └── wireframes/
└── docs/
    ├── ai-terugblik/
    ├── ontwerp/
    ├── project/
    ├── technisch/
    ├── testing/
    ├── tools/
    └── uml/
```

HTML, CSS, JavaScript en JSON hebben elk een eigen map. Zo is de structuur (HTML), de opmaak (CSS), het gedrag (JavaScript) en de data (JSON) van elkaar gescheiden. Dit maakt het makkelijker om met meerdere mensen tegelijk aan het project te werken en verkleint de kans op mergeconflicten: de ene developer werkt bijvoorbeeld aan de opmaak in de CSS, terwijl een ander in JavaScript werkt. Ook blijft de code leesbaar: naarmate het project groeit, wordt het steeds lastiger om een fout te vinden als alles door elkaar staat.

Afbeeldingen en code houden we ook gescheiden. Foto’s zijn statische bestanden die niet veranderen, terwijl de code steeds wordt aangepast. Door alle afbeeldingen in één map images/ te zetten, staan ze overzichtelijk bij elkaar in plaats van verspreid tussen de code. Omdat de HTML-pagina’s in code/ staan, verwijzen ze naar de afbeeldingen met het pad ../images/.

### 2.3 Samenwerking tussen HTML, CSS en JavaScript
HTML, CSS en JavaScript hebben elk een eigen taak. De Dark-Mode-knop laat zien hoe ze samenwerken:

1. **HTML (structuur):** zet de knop op de pagina, met `id="dark-knop"` en de tekst "Dark-Mode".
2. **JavaScript (gedrag):** luistert met `addEventListener` naar een klik op de knop en voert dan `toggleDarkmode()` uit. Die functie zet de class `donker` op het `<html>`-element, of haalt hem weg als hij er al staat.
3. **CSS (opmaak):** heeft onder `:root` de lichte kleuren staan en onder `:root.donker` de donkere. Heeft `<html>` de class `donker`, dan gebruikt de hele pagina de donkere kleuren.

JavaScript verandert dus zelf geen kleuren, maar zet alleen de class. Willen we een kleur aanpassen, dan hoeft dat alleen in `style.css`.

## 3. Functies, gegevens en herbruikbare onderdelen
### 3.1 Gegevens (datamodel)
In `localStorage` gebruiken we de key `accessibilityValue` met de mogelijkheden "on"/"off". `localStorage` kan enkel waarden opslaan van het type 'string'. Omdat alternatieven zoals "true"/"false" hierdoor later mogelijk voor verwarring kunnen zorgen met waarden van het type 'boolean', hebben we gekozen om gebruik te maken van "on"/"off". We gebruiken `localStorage` als bron om te bepalen op welke manier de website zichtbaar moet zijn met betrekking tot de Accessibility functie. 

In `localStorage` gebruiken we de key `darkmodeValue` met de mogelijkheden "on"/"off". `localStorage` kan enkel waarden opslaan van het type 'string'. Omdat alternatieven zoals "true"/"false" hierdoor later mogelijk voor verwarring kunnen zorgen met waarden van het type 'boolean', hebben we gekozen om gebruik te maken van "on"/"off". We gebruiken `localStorage` als bron om te bepalen op welke manier de website zichtbaar moet zijn met betrekking tot de Darkmode functie. 

In `sessionStorage` gebruiken we de key `winkelwagen`. Hierin bewaren we per product alleen de naam en het aantal. De prijs staat er bewust niet in: die staat op één plek, in `menu-groep.json`, en wordt bij het tonen van de winkelwagen opgezocht. Als een prijs in de JSON verandert, klopt het bedrag in de winkelwagen dus vanzelf.

`JSON.stringify` wordt gebruikt omdat de browser geen JavaScript-lijst kan opslaan, alleen tekst. `JSON.stringify` zet de lijst om naar één regel tekst. `JSON.parse` doet het omgekeerde: het maakt van de tekst weer een JavaScript-lijst, zodat de code het aantal van een product kan verhogen.

We hebben gekozen voor `sessionStorage` in plaats van `localStorage`. Wanneer je het tabblad vernieuwt, blijft de winkelwagen bestaan. Sluit je het tabblad, dan wordt de winkelwagen gewist en begin je de volgende keer met een lege winkelwagen. Met `localStorage` zou de bestelling van een eerdere dag nog in de winkelwagen staan.

Nadat een bestelling is geplaatst, maakt de code van de winkelwagen een lege lijst en slaat die op in `sessionStorage`. Zo kan de klant meteen een nieuwe bestelling plaatsen.

Voorbeeld van de inhoud na 2× Cappuccino en 1× Brownie:

    [{"naam":"Cappuccino","aantal":2},{"naam":"Brownie","aantal":1}]

### 3.2 Belangrijkste functies
**toggleAccessibility-functie:** `toggleAccessibility()` wordt uitgevoerd na een klik op de knop met ID `#accessibility-knop` en wijst door middel van `.toggle` de class `accessibility` toe wanneer deze nog niet is toegevoegd aan `<html>` (geselecteerd met 'document.documentElement'). Wanneer deze class al is toegevoegd zal hij deze er juist afhalen. Daarna checkt deze functie of de class is toegewezen of juist niet. Wanneer `<html>` de class toegewezen heeft, zal de `localStorage` worden aangesproken en zal de key `accessibilityValue` de waarde "on" krijgen. Wanneer `<html>` de class niet heeft toegewezen, zal de key `accessibilityValue` de waarde "off" krijgen. 

**checkLocalStorageAccessibility-functie**: `checkLocalStorageAccessibility()` wordt uitgevoerd wanneer de pagina laadt en checkt of de waarde van de key `accessibilityValue` in `localStorage` gelijk is aan "on". Wanneer dit zo is, zal de class 'accessibility' worden toegewezen aan `<html>`. Wanneer de keywaarde niet gelijk is aan "on", zal er niks gebeuren.  

**toggleDarkmode-functie**: `toggleDarkmode()` wordt uitgevoerd na een klik op de knop met ID `#dark-knop` en wijst door middel van `.toggle` de class `donker` toe wanneer deze nog niet is toegevoegd aan `<html>` (geselecteerd met 'document.documentElement'). Wanneer deze class al is toegevoegd zal hij deze er juist afhalen. Daarna checkt deze functie of de class is toegewezen of juist niet. Wanneer `<html>` de class toegewezen heeft, zal de `localStorage` worden aangesproken en zal de key `darkmodeValue` de waarde "on" krijgen. Wanneer `<html>` de class niet heeft toegewezen, zal de key `darkmodeValue` de waarde "off" krijgen. 

**checkLocalStorageDarkmode-functie**: `checkLocalStorageDarkmode()` wordt uitgevoerd wanneer de pagina laadt en checkt of de waarde van de key `darkmodeValue` in `localStorage` gelijk is aan "on". Wanneer dit zo is, zal de class 'donker' worden toegewezen aan `<html>`. Wanneer de keywaarde niet gelijk is aan "on", zal er niks gebeuren.

### 3.3 Herbruikbare onderdelen
Code die we op meerdere plekken nodig hebben, schrijven we één keer. Zo hoeven we dezelfde code niet te kopiëren en passen we een regel maar op één plek aan. Verandert bijvoorbeeld de controle op het e-mailadres, dan geldt dat meteen voor alle drie de formulieren.

| Onderdeel | Staat in | Wordt gebruikt door | Wat het doet |
|---|---|---|---|
| `valideerVelden(velden)` | `validatie.js` | `bestellen.js`, `reserveren.js` en `contact.js` | Controleert een lijst met velden en geeft `true` terug als alles geldig is, anders `false` |
| `listenersToevoegen(veldId)` | `validatie.js` | `bestellen.js`, `reserveren.js` en `contact.js` | Controleert een veld zodra de bezoeker het verlaat, en bij een fout opnieuw tijdens het typen |
| `pastAanTafel(zitplaatsen, personen)` | `tafel.js` | `reserveren.js` | Controleert of de groep aan de tafel past |
| `isTafelBezet(tafelnummer, datum, tijd)` | `tafel.js` | `reserveren.js` | Controleert of de tafel op dat moment al bezet is |
| `maakCategorieKader(categorie, producten)` | `script.js` | De menukaart, één keer per categorie en voor "Overige producten" | Maakt een kader met een titel en zet daarin de kaarten van de producten |
| `maakProductKaart(product)` | `script.js` | `maakCategorieKader()`, één keer per product | Maakt een kaart met foto, naam, omschrijving, prijs en knop |
| `formatteerPrijs(bedrag)` | `bestellen.js` | Keuzelijst, winkelwagen en controleoverzicht | Zet een getal om naar een bedrag in euro's |

## 4. API-verwerking
### 4.1 Gegevensbron
We halen twee lokale JSON-bestanden op: het menu en de openingstijden. Het menu staat in `code/json/menu-groep.json`: een array met 34 objecten. Elk object is een product met de volgende gegevens: naam (string), categorie (string), afbeelding (string), omschrijving (string) en prijs (number). Er is geen API-sleutel en geen limiet nodig, omdat het om lokale bestanden gaat die niet worden opgehaald uit een externe service. De producten staan in een JSON-bestand, zodat data en code gescheiden blijven. Dit houdt de code overzichtelijker.

De gegevens worden opgehaald met `fetch("json/menu-groep.json")`. Fetch gebruikt standaard de methode GET, omdat de JSON alleen wordt opgehaald. Het bestand wordt opgehaald door twee scripts: `script.js` voor menu.html, waar van elk product een aparte kaart wordt gemaakt en getoond, en `bestellen.js` voor bestelling.html, waar elk product met de prijs wordt getoond zodat de klant een bestelling kan plaatsen.

De openingstijden staan in `code/json/openingstijden.json`. Ook dit bestand wordt door twee scripts opgehaald: `script.js` toont in de header of Cozy Brew vandaag open is, en `reserveren.js` bepaalt welke tijden de bezoeker kan kiezen. Zo staan de tijden op één plek en laten de header en de reserveringspagina altijd hetzelfde zien.

#### Datacontract voor het menu
Een datacontract beschrijft welke gegevens een onderdeel gebruikt en welke afspraken daarvoor gelden. Voor elk product in menu-groep.json geldt:

| Veld | Type | Verplicht | Als het veld ontbreekt of ongeldig is |
|---|---|---|---|
| naam | string | ja | Product niet getoond, niet op de menukaart en niet in de keuzelijst op bestelling.html |
| categorie | string | nee | Product onder "Overige producten". Dit geldt ook voor een categorie die niet in de lijst staat of anders geschreven is, zoals "koffie" met een kleine letter |
| afbeelding | string | nee | Kaart zonder foto |
| omschrijving | string | nee | Kaart zonder omschrijving |
| prijs | number | ja | Op de menukaart "Prijs niet beschikbaar" en de knop wordt "Dit product is momenteel niet beschikbaar". In de keuzelijst op bestelling.html staat "naam - prijs niet beschikbaar" en is het product niet te kiezen |

Een veld is ongeldig als het type niet klopt, bijvoorbeeld een prijs als tekst ("3.50") of null, of een naam die een getal is. De code controleert dit met `typeof`. Een tekstveld dat leeg is of alleen spaties bevat, telt als ontbrekend.

Bij elk ontbrekend of ongeldig veld schrijft de website een melding met `console.warn` in de console, zodat een ontwikkelaar ziet dat er een fout in de gegevens zit, terwijl de overige producten gewoon worden getoond.

#### Datacontract voor de openingstijden
Het bestand `openingstijden.json` is een object met twee onderdelen:

| Veld | Type | Afspraak |
|---|---|---|
| dagenOpen | object | Bevat alle zeven dagen, van maandag tot en met zondag, met kleine letters |
| dagenOpen → open en sluit | string | Een tijd in hele uren, zoals "12:00" |
| dagenGesloten | array | Een lijst met vaste sluitingsdagen per jaar |
| dagenGesloten → dag en maand | number | De datum, bijvoorbeeld 25 en 12 voor Eerste Kerstdag |
| dagenGesloten → naam | string | De naam van de dag, alleen bedoeld als toelichting in het bestand |

Kan het bestand niet worden geladen, dan staat in de header en op de reserveringspagina "Openingstijden konden niet worden geladen." De rest van de pagina blijft werken.

### 4.2 Verwerking
De JSON wordt opgehaald met de functie async function `laadProducten()` in `script.js`. Dit script staat op alle pagina’s en roept `laadProducten()` direct aan bij het laden van de pagina. De functie zoekt eerst met querySelector naar .productenoverzicht en #menuStatus. Worden die niet gevonden, dan stopt de functie meteen met return. Daardoor wordt het menu alleen op menu.html opgehaald. Tijdens het laden ziet de bezoeker de melding “Menu laden...”. Daarna zet `response.json()` het antwoord om naar een array met product-objecten. Producten zonder naam worden eruit gefilterd. Daarna loopt een `forEach` de categorieën langs en maakt `maakCategorieKader()` per categorie een kader. Producten zonder bekende categorie komen in het kader "Overige producten". Voor elk product in een kader wordt `maakProductKaart(product)` aangeroepen. Deze functie bouwt per product een `<article>` met een foto, een h2, een omschrijving, de prijs (met `toLocaleString` omgezet naar euro’s) en de knop “In winkelwagen”. Daarna zet `appendChild` de kaart in het kader, en het kader in `.productenoverzicht`. Alle tekst wordt met textContent geplaatst, zodat de inhoud van de JSON nooit als HTML wordt uitgevoerd. Tot slot toont de status het aantal getoonde producten met `toonProducten.length` + " producten geladen".

### 4.3 Foutafhandeling
Het ophalen van het menu kan op drie manieren misgaan. Deze drie fouten komen terecht in hetzelfde catch-blok. Daarnaast kan één product een gegeven missen (punt 4); dat wordt per product afgehandeld en niet in de `catch`.

1. De server stuurt een foutcode. Als het bestand niet gevonden wordt (bijvoorbeeld een 404), is `response.ok` false. De code gooit dan zelf een fout met `throw new Error("Menu laden mislukt: " + response.status)`, waardoor de uitvoering naar `catch` springt.

2. Netwerkfout. Als er geen verbinding is of de server niet reageert, krijgt de `fetch()` helemaal geen antwoord terug. De fetch mislukt dan zelf en springt direct naar de `catch`. De controle op `response.ok` wordt in dat geval overgeslagen.

3. Ongeldige JSON. Als het JSON-bestand een fout bevat, bijvoorbeeld een ontbrekende komma of een aanhalingsteken, kan `response.json()` het antwoord niet omzetten naar een array. Ook dan ontstaat er een fout die naar de `catch` springt.

In de `catch` gebeuren twee dingen, voor twee verschillende doelgroepen. Met `console.error(error)` wordt de technische fout in de console geschreven, zodat een ontwikkelaar kan zien wat er misging. De bezoeker krijgt in `#menuStatus` de melding "Het menu kon niet worden geladen.", in plaats van een lege pagina zonder uitleg. Omdat `#menuStatus` het attribuut `role="status"` heeft, leest een schermlezer deze melding ook voor. De bezoeker weet dan dat het laden mislukt is.

4. Ontbrekend gegeven bij één product. Anders dan bij punt 1 tot en met 3 gaat het hier niet om het hele bestand, maar om één object in de array van menu-groep.json. De code komt in dit geval niet in de `catch`. Zou dat wel gebeuren, dan ziet de bezoeker geen enkel product, terwijl de overige producten wel goed zijn. Wat de bezoeker ziet, staat per veld in het datacontract in 4.1.

Een product zonder naam tonen we niet, omdat de klant aan de hand van de foto, omschrijving en prijs niet kan inschatten wat het product is. Een klant zou een flat white kunnen bestellen in de veronderstelling dat hij of zij een latte bestelt.

Een product zonder prijs tonen we wel, met de tekst "Prijs niet beschikbaar", omdat de klant dan ziet dat het product bij ons bestaat, maar op dit moment niet te bestellen is. Een klant die graag cappuccino drinkt, komt dan misschien later terug. De knop "In winkelwagen" wordt vervangen door de tekst "Dit product is momenteel niet beschikbaar.", omdat bestelling.html zonder prijs geen totaal kan berekenen.

Een ongeldig product breekt het menu niet meer: de controle met `typeof` gebeurt vóórdat de code de prijs met `toLocaleString` omzet. Daardoor komt de code nooit in de `catch` door één fout product, en worden alle producten na het foute product nog getoond. Dit is getest met een aangepaste JSON met ontbrekende en ongeldige velden; zie docs/testing/issue-103-ontbrekende-gegevens/.

### 4.4 Sequence-diagram
![Sequence-diagram van het laden van het menu](../uml/week07-sequence.png)

Het diagram toont het verzoek van `script.js` aan de webserver, het antwoord, en de twee routes daarna: het laden van de productkaarten bij een geslaagd antwoord, en de foutmelding bij een mislukte poging.


## 5. Technische keuzes
### 5.1 Responsiviteit

In 2.1 benoemen we welke breakpoints we gebruiken en waarom. De responsive weergave is getest op 1440, 768, 375 en 320 px met Chrome DevTools; de bezoeker hoefde op geen van deze breedtes horizontaal te scrollen. Na latere aanpassingen in de CSS is de footer op 320 px weer te breed (zie 6.2). Zie testscenario 10 in het [functioneel ontwerp](../ontwerp/functioneel-ontwerp.md).

### 5.2 Toegankelijkheid
Om de website toegankelijk te maken voor mensen met een visuele beperking, hebben we ervoor gekozen om een 'Makkelijker lezen' knop toe te voegen. Zonder deze functie sluiten we een groep mensen uit die anders de website niet zouden kunnen gebruiken. De knop vergroot de tekst, letter- en woordafstand en regelhoogte op de gehele website. Door gebruik te maken van `localStorage`, onthoudt de browser of de leesmodus aan of uit staat. Hierdoor zal de opmaak van tekst en regelruimte ook zichtbaar blijven bij het veranderen of herladen van de pagina. Iemand die deze opmaak nodig heeft zou zonder `localStorage` op elke pagina de knop weer moeten zoeken en aanklikken (zie 3.1 en 3.2).

### 5.3 Veilig omgaan met gegevens

Tekst die een bezoeker invult en die daarna op de pagina verschijnt, zetten we met `textContent` in de pagina en nooit met `innerHTML`. Nieuwe elementen maken we met `createElement`. Met `innerHTML` zou de browser de invoer als HTML lezen: een bezoeker zou dan bijvoorbeeld `<img src="x" onerror="...">` kunnen invullen, waarna de browser de JavaScript in `onerror` uitvoert (cross-site scripting, XSS). Met `textContent` wordt dezelfde invoer als gewone tekst getoond. Dit is getest in testscenario 11 van het [functioneel ontwerp](../ontwerp/functioneel-ontwerp.md) en in de [securitycheck van week 13](../testing/week13-securitycheck.md).

De controles in de browser (`required`, `pattern` en de controles in JavaScript) helpen de bezoeker, maar kunnen met DevTools worden omzeild. Zodra bestellingen, reserveringen en berichten echt worden opgeslagen, moet de invoer daarom ook aan de serverkant opnieuw worden gecontroleerd.

## 6. Testaanpak en bekende beperkingen
### 6.1 Testaanpak

Elke nieuwe functie wordt getest in de browser voordat deze naar `main` gaat. We testen handmatig in Chrome en gebruiken Chrome DevTools om verschillende schermbreedtes na te bootsen en om de Console en het tabblad Network te controleren. De HTML- en CSS-bestanden zijn gecontroleerd met de W3C-validators (zie de README, Controle week 1 en 2). Per test leggen we het doel, de stappen, het verwachte en het werkelijke resultaat en het bewijs vast. De testscenario's bij de requirements staan in hoofdstuk 7 van het [functioneel ontwerp](../ontwerp/functioneel-ontwerp.md). De uitgebreide testverslagen staan in `docs/testing/`:

| Testverslag | Onderwerp |
|---|---|
| [deel1-testoverzicht.md](../testing/deel1-testoverzicht.md) | Navigatie, HTML-validatie en schermformaten |
| [deel2-testoverzicht.md](../testing/deel2-testoverzicht.md) | Bestellen, menu, contact en reserveren: invoer, foutmeldingen en bevestigingen |
| [week13-securitycheck.md](../testing/week13-securitycheck.md) | Invoercontrole, veilige weergave met `textContent`, XSS en toetsenbord |
| [issue-52-testverslag.md](../testing/issue-52-centrale-productgegevens/issue-52-testverslag.md) | Producten uit `menu-groep.json` en foutmelding bij een laadfout |
| [issue-56-testverslag.md](../testing/issue-56-menukaart/issue-56-testverslag.md) | Menukaart, winkelwagen en schermbreedtes |
| [issue-60-testverslag.md](../testing/issue-60-winkelwagen-menukaart/issue-60-testverslag.md) | Producten van de menukaart naar de bestelpagina |

### 6.2 Bekende beperkingen
- **Geen back-end.** Bestellingen, reserveringen en contactberichten worden niet opgeslagen of verstuurd. De website toont alleen een bevestiging. Dit valt buiten dit project (zie het ondernemingsplan, hoofdstuk 1).
- **Reserveren met één tafel.** De controle in `tafel.js` rekent met één tafel voor vier personen en één vaste voorbeeldreservering. Een groep van vijf tot en met acht personen kan wel worden gekozen, maar krijgt de melding dat er geen tafel beschikbaar is. Dit wordt opgelost in #146. De controle houdt ook geen rekening met hoelang iemand aan tafel zit: is de tafel om 15:00 gereserveerd, dan kan een andere klant hem om 15:30 alsnog reserveren.
- **Controle van adres, plaats en telefoonnummer.** Bij adres en plaats controleren we alleen of het veld is ingevuld. Bij het telefoonnummer telt een spatie ook als teken. Dit wordt verbeterd in #133.
- **Knop verschuift door een foutmelding.** Verschijnt er een foutmelding onder een veld, dan schuift de knop onderaan het formulier omlaag. De bezoeker kan de knop daardoor missen en moet dan nog een keer klikken. Dit wordt opgelost in #129.
- **Footer op kleine schermen.** Op een scherm van 320 px is de footer te breed, waardoor de bezoeker horizontaal moet scrollen. Dit wordt opgelost in #143.
- **Prestaties en toegankelijkheid.** De nulmeting met Lighthouse is gedaan. De hermeting en de handmatige toegankelijkheidscheck volgen nog in #112. De resultaten en verbeteringen worden daarna in dit hoofdstuk en in 5.2 aangevuld.
