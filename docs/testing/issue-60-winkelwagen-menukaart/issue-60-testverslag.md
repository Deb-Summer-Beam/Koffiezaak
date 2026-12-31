# Testverslag – Issue #60: Winkelwagen menukaart

## 1. Doel

Het doel van dit issue is het controleren en vastleggen
van de werking van de knop "In winkelwagen" op de menukaart.

Producten die via de menukaart worden toegevoegd,
moeten correct verschijnen in het winkelmandje
op de bestelpagina.

## 2. Testomgeving

- Project: Cozy Brew
- Issue: #60
- Branch: feature/60-winkelwagen-menukaart
- Werkomgeving: Visual Studio Code
- Lokale server: Live Server
- Browser: Google Chrome
- Testmethode: Handmatige functionele tests

## 3. Gebruikersroutes

### 3.1 Route 1 – Via de menukaart

1. De bezoeker opent de menukaart.
2. De bezoeker kiest een product.
3. De bezoeker klikt op "In winkelwagen".
4. Het systeem toont een bevestigingsmelding.
5. De bezoeker kan verder winkelen.
6. De bezoeker navigeert naar de bestelpagina.
7. De gekozen producten verschijnen in het winkelmandje.
8. De bezoeker vult de klantgegevens in.
9. De bezoeker controleert de bestelling.
10. De bezoeker plaatst de bestelling definitief.

### 3.2 Route 2 – Via de bestelpagina

1. De bezoeker opent de bestelpagina.
2. De bezoeker selecteert een product.
3. De bezoeker kiest het gewenste aantal.
4. De bezoeker voegt het product toe.
5. Het product verschijnt in het winkelmandje.
6. De bezoeker vult de klantgegevens in.
7. De bezoeker controleert de bestelling.
8. De bezoeker plaatst de bestelling definitief.

## 4. Technische werking

De menukaart gebruikt sessionStorage om geselecteerde
producten en aantallen tijdelijk op te slaan.

De bestelpagina leest deze gegevens uit en voegt
de opgeslagen producten toe aan het winkelmandje.

Beide gebruikersroutes maken gebruik van hetzelfde
bestelproces.

## 5. Functionele tests

### 5.1 Test 1 – Laden van de menukaart

**Doel:** Controleren of alle producten zichtbaar zijn.

**Teststappen:**

1. Open de menukaart met Live Server.
2. Controleer de productcategorieën en producten.

**Verwacht resultaat:**

Alle 34 producten worden correct weergegeven.

**Werkelijk resultaat:**

Alle 34 producten zijn zichtbaar op de menukaart.

**Status:** GESLAAGD

---

### 5.2 Test 2 – Bevestiging bij toevoegen

**Doel:** Controleren of de bezoeker een zichtbare
bevestiging ontvangt na het toevoegen van een product.

**Teststappen:**

1. Open de menukaart.
2. Zoek het product Cappuccino.
3. Klik op "In winkelwagen".

**Verwacht resultaat:**

Het systeem toont een bevestigingsmelding dat
het product is toegevoegd aan de winkelwagen.

**Werkelijk resultaat:**

De bevestigingsmelding wordt correct weergegeven.

**Status:** GESLAAGD
**Testbewijs:**

![Test 2 - Bevestiging winkelwagen](test-02-winkelwagen-bevestiging.png)
---

### 5.3 Test 3 – Productoverdracht naar de bestelpagina

**Doel:** Controleren of een product vanuit de menukaart
correct wordt overgenomen op de bestelpagina.

**Teststappen:**

1. Voeg één cappuccino toe via de menukaart.
2. Bevestig de melding.
3. Navigeer naar de bestelpagina.
4. Controleer het product, aantal en totaalbedrag.

**Verwacht resultaat:**

- Product: Cappuccino
- Aantal: 1
- Totaalbedrag: € 3,50

**Werkelijk resultaat:**

- Product: Cappuccino
- Aantal: 1
- Totaalbedrag: € 3,50

Het product is automatisch en correct overgenomen
in het winkelmandje op de bestelpagina.

**Status:** GESLAAGD

**Testbewijs:**

![Test 3 - Productoverdracht](test-03-productoverdracht.png)

---
### 5.4 Test 4 – Hetzelfde product opnieuw toevoegen

**Doel:** Controleren of het aantal van een bestaand
product wordt verhoogd wanneer de bezoeker hetzelfde
product opnieuw via de menukaart toevoegt.

**Beginsituatie:**

Het winkelmandje bevat één cappuccino van € 3,50.

**Teststappen:**

1. Navigeer terug naar de menukaart.
2. Zoek het product Cappuccino.
3. Klik opnieuw op "In winkelwagen".
4. Bevestig de melding.
5. Navigeer naar de bestelpagina.
6. Controleer het aantal, de productregels en
   het totaalbedrag.

**Verwacht resultaat:**

- Product: Cappuccino
- Aantal: 2
- Totaalbedrag: € 7,00
- Eén productregel.
- Geen dubbele productregels.

**Werkelijk resultaat:**

- Product: Cappuccino
- Aantal: 2
- Totaalbedrag: € 7,00
- Eén productregel.
- Geen dubbele productregels.

Het aantal van het bestaande product wordt correct
verhoogd. Het totaalbedrag wordt correct berekend.

**Status:** GESLAAGD

**Testbewijs:**

![Test 4 - Aantal verhogen](test-04-aantal-verhogen.png)

---
### 5.5 Test 5 – Verschillende producten toevoegen

**Doel:** Controleren of verschillende producten
via de menukaart kunnen worden toegevoegd zonder
dat bestaande producten uit de winkelwagen verdwijnen.

**Beginsituatie:**

Het winkelmandje bevat twee cappuccino's met
een totaalbedrag van € 7,00.

**Teststappen:**

1. Navigeer terug naar de menukaart.
2. Zoek het product Espresso.
3. Klik op "In winkelwagen".
4. Controleer de bevestigingsmelding.
5. Bevestig de melding.
6. Navigeer naar de bestelpagina.
7. Controleer de producten, aantallen en totaalprijs.

**Verwacht resultaat:**

- De bevestigingsmelding voor Espresso is zichtbaar.
- 2 x Cappuccino: € 7,00.
- 1 x Espresso: € 2,50.
- Totaalbedrag: € 9,50.
- De bestaande producten blijven behouden.
- Beide producten worden op afzonderlijke regels
  weergegeven.

**Werkelijk resultaat:**

- De bevestigingsmelding wordt correct weergegeven.
- 2 x Cappuccino: € 7,00.
- 1 x Espresso: € 2,50.
- Totaalbedrag: € 9,50.
- De bestaande producten blijven behouden.
- Beide producten staan op afzonderlijke regels.

Het nieuwe product wordt correct toegevoegd zonder
verlies van bestaande producten. De aantallen en
het totaalbedrag worden correct weergegeven.

**Status:** GESLAAGD

**Testbewijs 1 – Bevestigingsmelding:**

![Test 5A - Espresso bevestiging](test-05a-espresso-bevestiging.png)

**Testbewijs 2 – Winkelmandje met verschillende producten:**

![Test 5B - Verschillende producten](test-05b-verschillende-producten.png)

---
### 5.6 Test 6 – Winkelmandje behouden na vernieuwen

**Doel:** Controleren of de producten en aantallen
behouden blijven wanneer de bezoeker de bestelpagina
vernieuwt.

**Beginsituatie:**

- 2 x Cappuccino: € 7,00.
- 1 x Espresso: € 2,50.
- Totaalbedrag: € 9,50.

**Teststappen:**

1. Open de bestelpagina met de bestaande bestelling.
2. Vernieuw de pagina met Ctrl + R.
3. Controleer de producten en aantallen.
4. Controleer het totaalbedrag.
5. Controleer of er dubbele productregels ontstaan.

**Verwacht resultaat:**

- Alle producten blijven behouden.
- De aantallen blijven ongewijzigd.
- Het totaalbedrag blijft € 9,50.
- Er ontstaan geen dubbele productregels.

**Werkelijk resultaat:**

- 2 x Cappuccino: € 7,00.
- 1 x Espresso: € 2,50.
- Totaalbedrag: € 9,50.
- Geen productverlies.
- Geen dubbele productregels.

De inhoud van het winkelmandje blijft correct
behouden na het vernieuwen van de bestelpagina
binnen dezelfde browsersessie.

**Status:** GESLAAGD

**Testbewijs:**

![Test 6 - Winkelwagen vernieuwen](test-06-winkelwagen-vernieuwen.png)

---
### 5.7 Test 7 – Beide gebruikersroutes combineren

**Doel:** Controleren of producten rechtstreeks via
de bestelpagina kunnen worden toegevoegd terwijl
er al producten vanuit de menukaart aanwezig zijn.

**Beginsituatie:**

- 2 x Cappuccino: € 7,00.
- 1 x Espresso: € 2,50.
- Totaalbedrag: € 9,50.

**Teststappen:**

1. Blijf op de bestelpagina.
2. Selecteer Flat White in de productkeuzelijst.
3. Kies aantal 1.
4. Voeg het product toe aan het winkelmandje.
5. Controleer alle producten en aantallen.
6. Controleer het totaalbedrag.

**Verwacht resultaat:**

- 2 x Cappuccino: € 7,00.
- 1 x Espresso: € 2,50.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 13,25.
- De bestaande producten blijven behouden.
- Beide gebruikersroutes werken correct samen.

**Werkelijk resultaat:**

- 2 x Cappuccino: € 7,00.
- 1 x Espresso: € 2,50.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 13,25.
- Alle bestaande producten blijven behouden.
- Er worden drie afzonderlijke productregels
  weergegeven.

De producten vanuit de menukaart en de producten
die rechtstreeks via de bestelpagina worden
toegevoegd, worden correct gecombineerd in
hetzelfde winkelmandje.

**Status:** GESLAAGD

**Testbewijs:**

![Test 7 - Gecombineerde gebruikersroutes](test-07-gecombineerde-gebruikersroutes.png)

---
### 5.8 Test 8 – Product verwijderen

**Doel:** Controleren of een product dat via de
menukaart is toegevoegd, correct kan worden
verwijderd op de bestelpagina.

**Beginsituatie:**

- 2 x Cappuccino: € 7,00.
- 1 x Espresso: € 2,50.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 13,25.

**Teststappen:**

1. Blijf op de bestelpagina.
2. Klik op "Verwijderen" bij Espresso.
3. Controleer of Espresso uit het winkelmandje
   is verdwenen.
4. Controleer de overige producten en aantallen.
5. Controleer het totaalbedrag.

**Verwacht resultaat:**

- Espresso wordt volledig verwijderd.
- 2 x Cappuccino blijft behouden: € 7,00.
- 1 x Flat White blijft behouden: € 3,75.
- Het totaalbedrag wordt aangepast naar € 10,75.

**Werkelijk resultaat:**

- Espresso is volledig verwijderd.
- 2 x Cappuccino: € 7,00.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 10,75.
- De overige producten blijven ongewijzigd.

Het product dat via de menukaart is toegevoegd,
kan correct worden verwijderd op de bestelpagina.
Het totaalbedrag wordt automatisch herberekend.

**Status:** GESLAAGD

**Testbewijs:**

![Test 8 - Product verwijderen](test-08-product-verwijderen.png)

---
### 5.9 Test 9 – Verwijderd product blijft verwijderd

**Doel:** Controleren of een verwijderd product
niet opnieuw verschijnt wanneer de bezoeker
de bestelpagina vernieuwt.

**Beginsituatie:**

- Espresso is tijdens Test 8 verwijderd.
- 2 x Cappuccino: € 7,00.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 10,75.

**Teststappen:**

1. Blijf op de bestelpagina.
2. Vernieuw de pagina met Ctrl + R.
3. Controleer of Espresso verwijderd blijft.
4. Controleer de overige producten en aantallen.
5. Controleer het totaalbedrag.

**Verwacht resultaat:**

- Espresso verschijnt niet opnieuw.
- 2 x Cappuccino blijft behouden.
- 1 x Flat White blijft behouden.
- Totaalbedrag blijft € 10,75.
- Er ontstaan geen dubbele productregels.

**Werkelijk resultaat:**

- Espresso blijft verwijderd.
- 2 x Cappuccino: € 7,00.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 10,75.
- Geen dubbele productregels.

De verwijdering blijft behouden na het vernieuwen
van de bestelpagina binnen dezelfde browsersessie.
De overige producten en aantallen blijven correct.

**Status:** GESLAAGD

**Testbewijs:**

![Test 9 - Verwijdering behouden](test-09-verwijdering-behouden.png)

---
### 5.10 Test 10 – Bestelling controleren

**Doel:** Controleren of producten vanuit beide
gebruikersroutes correct worden weergegeven in
het controleoverzicht, samen met de klantgegevens.

**Beginsituatie:**

- 2 x Cappuccino: € 7,00.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 10,75.

**Teststappen:**

1. Blijf op de bestelpagina.
2. Vul alle verplichte klantgegevens in.
3. Klik op "Controleer bestelling".
4. Controleer de weergegeven klantgegevens.
5. Controleer de producten en aantallen.
6. Controleer het totaalbedrag.

**Verwacht resultaat:**

- Het controleoverzicht wordt zichtbaar.
- Alle zes klantgegevens worden weergegeven.
- 2 x Cappuccino: € 7,00.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 10,75.
- Het eerder verwijderde product Espresso
  verschijnt niet opnieuw.

**Werkelijk resultaat:**

- Het controleoverzicht wordt correct weergegeven.
- Alle zes klantgegevens zijn zichtbaar.
- 2 x Cappuccino: € 7,00.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 10,75.
- Espresso blijft verwijderd.

De producten vanuit beide gebruikersroutes worden
correct gecombineerd en weergegeven in het
controleoverzicht, samen met de klantgegevens.

**Status:** GESLAAGD

**Testbewijs:**

![Test 10 - Controleoverzicht](test-10-controleoverzicht.png)

---
### 5.11 Test 11 – Bestelling definitief plaatsen en reset

**Doel:** Controleren of een bestelling met producten
vanuit beide gebruikersroutes succesvol kan worden
afgerond en het bestelformulier correct wordt gereset.

**Beginsituatie:**

- Alle verplichte klantgegevens zijn ingevuld.
- Het controleoverzicht is zichtbaar.
- 2 x Cappuccino: € 7,00.
- 1 x Flat White: € 3,75.
- Totaalbedrag: € 10,75.

**Teststappen:**

1. Klik op "Bestelling plaatsen".
2. Controleer de bedankmelding.
3. Bevestig de melding met OK.
4. Controleer het winkelmandje.
5. Controleer het totaalbedrag.
6. Controleer de reset van het bestelformulier.

**Verwacht resultaat:**

- De bestelling wordt succesvol afgerond.
- De bedankmelding verschijnt.
- Het winkelmandje wordt leeggemaakt.
- Het totaalbedrag wordt teruggezet naar € 0,00.
- De klantgegevens worden gewist.
- De productkeuzelijst wordt gereset.
- Het aantal wordt teruggezet naar 1.

**Werkelijk resultaat:**

- De melding "Bedankt voor je bestelling!" verschijnt.
- Het winkelmandje is leeg.
- Het totaalbedrag bedraagt € 0,00.
- De zichtbare klantvelden zijn leeg.
- De productkeuzelijst toont de standaardoptie.
- Het aantal is teruggezet naar 1.

De bestelling wordt binnen het lokale prototype
correct afgerond. Het bestelformulier wordt gereset
en is klaar voor een nieuwe bestelling.

**Status:** GESLAAGD

**Testbewijs 1 – Bedankmelding:**

![Test 11A - Bedankmelding](test-11a-bedankmelding.png)

**Testbewijs 2 – Reset bestelformulier:**

![Test 11B - Reset bestelling](test-11b-reset-bestelling.png)

---
### 5.12 Test 12 – Lege winkelwagen behouden na bestelling

**Doel:** Controleren of de winkelwagen leeg blijft
na het afronden van een bestelling en het vernieuwen
van de bestelpagina.

**Beginsituatie:**

- De bestelling is succesvol afgerond tijdens Test 11.
- Het winkelmandje is leeg.
- Het totaalbedrag bedraagt € 0,00.
- Het bestelformulier is gereset.

**Teststappen:**

1. Blijf op de bestelpagina.
2. Vernieuw de pagina met Ctrl + R.
3. Controleer het winkelmandje.
4. Controleer het totaalbedrag.
5. Controleer de klantgegevens.
6. Controleer de productkeuzelijst en het aantal.

**Verwacht resultaat:**

- Het winkelmandje blijft leeg.
- Eerder bestelde producten verschijnen niet opnieuw.
- Het totaalbedrag blijft € 0,00.
- Alle klantvelden blijven leeg.
- De productkeuzelijst toont de standaardoptie.
- Het aantal blijft 1.

**Werkelijk resultaat:**

- Het winkelmandje blijft leeg.
- Cappuccino en Flat White verschijnen niet opnieuw.
- Het totaalbedrag bedraagt € 0,00.
- Alle zes klantvelden zijn leeg.
- De productkeuzelijst toont de standaardoptie.
- Het aantal bedraagt 1.

De lege toestand van de winkelwagen blijft behouden
na het vernieuwen van de bestelpagina binnen
dezelfde browsersessie.

Het bestelformulier is klaar voor een nieuwe
bestelling.

**Status:** GESLAAGD

**Testbewijs:**

![Test 12 - Lege winkelwagen vernieuwen](test-12-lege-winkelwagen-vernieuwen.png)

---
## 6. Samenvatting testresultaten

| Test | Omschrijving | Resultaat |
|---|---|---|
| 1 | Laden van de menukaart | GESLAAGD |
| 2 | Bevestiging bij toevoegen | GESLAAGD |
| 3 | Productoverdracht naar de bestelpagina | GESLAAGD |
| 4 | Hetzelfde product opnieuw toevoegen | GESLAAGD |
| 5 | Verschillende producten toevoegen | GESLAAGD |
| 6 | Winkelmandje behouden na vernieuwen | GESLAAGD |
| 7 | Beide gebruikersroutes combineren | GESLAAGD |
| 8 | Product verwijderen | GESLAAGD |
| 9 | Verwijderd product blijft verwijderd | GESLAAGD |
| 10 | Bestelling controleren | GESLAAGD |
| 11 | Bestelling definitief plaatsen en reset | GESLAAGD |
| 12 | Lege winkelwagen behouden na bestelling | GESLAAGD |

### 6.1 Eindresultaat

- Aantal uitgevoerde tests: 12
- Aantal geslaagde tests: 12
- Aantal mislukte tests: 0
- Slagingspercentage: 100%

## 7. Conclusie

De bestaande functionaliteit van de knop
"In winkelwagen" op de menukaart is gecontroleerd
door middel van twaalf functionele tests.

Uit de testresultaten blijkt dat producten vanuit
de menukaart correct worden opgeslagen en
overgenomen op de bestelpagina.

Beide gebruikersroutes kunnen worden gecombineerd
binnen hetzelfde bestelproces.

De producten, aantallen en totaalbedragen worden
correct verwerkt. Toegevoegde en verwijderde
producten worden binnen dezelfde browsersessie
correct behouden na het vernieuwen van de pagina.

Ook het controleoverzicht, de bedankmelding en
de reset van het bestelformulier zijn getest.

Tijdens de uitgevoerde tests zijn geen functionele
fouten vastgesteld. Aanpassingen aan de bestaande
programmacode waren daarom niet noodzakelijk.

De testresultaten hebben betrekking op het lokale
front-endprototype.

## 8. Verwerking in het functioneel ontwerp

De geteste functionaliteit is verwerkt in het
functioneel ontwerp:

- Paragraaf 3.4 – Beide gebruikersroutes.
- Usecase UC-04 – Producten bestellen en controleren.
- Paragraaf 6.7 – Bestelpagina en winkelmandje.
- Paragraaf 7.1 – Testscenario Issue #60.

De verwijzingen vanuit het functioneel ontwerp
naar dit testverslag zijn lokaal gecontroleerd
en functioneren correct.

De definitieve nummering van het testscenario
wordt afgestemd na het mergen van PR #90.

De formele bevestiging van de gekozen werking
door het projectteam moet nog plaatsvinden.
