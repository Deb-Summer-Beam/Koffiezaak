# Issue #85 – Performanceverbetering bestelformulier

## 1. Projectgegevens

- **Project:** Cozy Brew
- **Issue:** #85 – Performanceverbetering bestelformulier
- **Uitgevoerd door:** Debora
- **Testdatum:** 14 december 2026
- **Branch:** feature/85-performance-bestelformulier
- **Worktree:** Koffiezaak-85
- **Status:** Implementatie en functionele tests afgerond

## 2. Aanleiding en probleemomschrijving

Tijdens het testen van het bestelformulier werd in de browserconsole een performancewaarschuwing vastgesteld:

`[Violation] 'submit' handler took ... ms`

Deze waarschuwing gaf aan dat de verwerking van het submit-event langer duurde dan verwacht.

Bij nader onderzoek bleek dat binnen de submit-handler gebruik werd gemaakt van blokkerende alert()-functies.

Deze functies onderbreken de uitvoering van JavaScript totdat de gebruiker de melding sluit.

Het probleem deed zich voor bij:

- Het plaatsen van een geldige bestelling.
- Het plaatsen van een bestelling met een lege winkelwagen.

## 3. Doelstelling

Het doel van Issue #85 is het verbeteren van de performance en gebruikerservaring van het bestelformulier.

De volgende doelstellingen zijn vastgesteld:

- Blokkerende alert()-functies verwijderen.
- Niet-blokkerende meldingen op de pagina weergeven.
- Submit-performancewaarschuwingen voorkomen.
- Bestaande functionaliteit behouden.
- Bestaande klantvalidatie behouden.
- Correcte verwerking van opeenvolgende meldingen.
- Toegankelijkheid van bestelmeldingen ondersteunen.
- Veilige verwerking van tekstmeldingen behouden.

## 4. Nulmeting en probleemanalyse

Voorafgaand aan de aanpassingen is het bestaande gedrag van het bestelformulier onderzocht.

Tijdens de tests werden de volgende submit-performancewaarschuwingen geregistreerd:

| Situatie | Geregistreerde verwerkingstijd |
|---|---:|
| Oorspronkelijke performancewaarschuwing | 1.864 ms |
| Geldige bestelling | 4.588 ms |
| Aanvullende performancetest | 20.430 ms |
| Lege winkelwagen | 17.197 ms |

De geregistreerde tijden werden mede beïnvloed door de tijd waarin de blokkerende alert geopend bleef.

Deze waarden zijn daarom geen zuivere meting van de rekentijd van JavaScript.

De alert()-functies vormden een belangrijk aandachtspunt bij de probleemanalyse.

## 5. Technische oplossing

### 5.1 Gewijzigde bestanden

- `code/bestelling.html`
- `code/javascript/bestellen.js`

### 5.2 HTML-aanpassing

In bestelling.html is een afzonderlijk element toegevoegd voor dynamische bestelmeldingen.

~~~html
<!-- Issue #85 - Niet-blokkerende bestelbevestiging -->
<div id="bestelMelding" role="status"></div>
~~~

Het element maakt het mogelijk om meldingen direct op de pagina weer te geven.

Met `role="status"` wordt ondersteund dat dynamische meldingen door hulptechnologie, zoals schermlezers, kunnen worden aangekondigd.

Dit is niet afzonderlijk met een schermlezer getest.

### 5.3 JavaScript-aanpassing

Het meldingselement wordt opgehaald met:

~~~javascript
const bestelMelding =
    document.getElementById("bestelMelding");
~~~

### 5.4 Vorige bestelmelding wissen

Bij iedere nieuwe submit wordt de vorige melding eerst verwijderd.

~~~javascript
// Issue #85 - Vorige bestelmelding wissen
bestelMelding.textContent = "";
~~~

Hierdoor blijven eerdere waarschuwingen of bedankmeldingen niet onterecht zichtbaar.

### 5.5 Niet-blokkerende waarschuwing

De oorspronkelijke alert bij een lege winkelwagen is vervangen door een tekstmelding.

~~~javascript
if (winkelmandTotaal === 0) {
    // Issue #85 - Niet-blokkerende waarschuwing
    bestelMelding.textContent =
        "Voeg eerst een product toe aan je bestelling";
    return;
}
~~~

De return voorkomt dat een lege bestelling verder wordt verwerkt.

### 5.6 Niet-blokkerende bedankmelding

De oorspronkelijke alert na een succesvolle bestelling is vervangen door:

~~~javascript
// Issue #85 - Niet-blokkerende bedankmelding
bestelMelding.textContent =
    "Bedankt voor je bestelling!";
~~~

De uitvoering van JavaScript hoeft hierdoor niet meer te wachten totdat de gebruiker een pop-up sluit.

### 5.7 Veiligheid

Voor de meldingen wordt textContent gebruikt in plaats van innerHTML.

Hierdoor worden de meldingen als tekst verwerkt en niet als uitvoerbare HTML.

### 5.8 Behoud bestaande functionaliteit

De volgende bestaande onderdelen zijn behouden:

- event.preventDefault()
- Centrale klantvalidatie.
- Controle op een lege winkelwagen.
- Resetten van het bestelformulier.
- Leegmaken van de opgeslagen winkelwagen.
- Resetten van het totaalbedrag.

## 6. Testomgeving

- **Besturingssysteem:** Windows
- **Ontwikkelomgeving:** Visual Studio Code
- **Browser:** Google Chrome
- **Testhulpmiddel:** Chrome Developer Tools
- **Versiebeheer:** Git en GitHub
- **Testmethode:** Handmatige functionele tests, consolecontrole en regressietests.

## 7. Uitgevoerde tests

### 7.1 Test 01 – Nulmeting console

**Doel:** Het oorspronkelijke performanceprobleem vaststellen.

**Resultaat:** De submit-performancewaarschuwing is geregistreerd.

**Status:** Probleem vastgesteld.

![Test 01 - Nulmeting console](./test-01-nulmeting-console.png)

---

### 7.2 Test 02 – Controleoverzicht vóór submit

**Doel:** Controleren of het controleoverzicht correct wordt weergegeven voordat de bestelling wordt geplaatst.

**Resultaat:** Het controleoverzicht is zichtbaar.

**Status:** Geslaagd.

![Test 02 - Controleoverzicht](./test-02-controleoverzicht-voor-submit.png)

---

### 7.3 Test 03 – Performanceprobleem reproduceren

**Doel:** Het oorspronkelijke performanceprobleem opnieuw reproduceren.

**Resultaat:** Een submit-performancewaarschuwing van 4.588 ms is geregistreerd.

**Status:** Probleem gereproduceerd.

![Test 03 - Performancewaarschuwing](./test-03-performancewaarschuwing-4588ms.png)

---

### 7.4 Test 04 – Aanvullende performancemeting

**Doel:** Aanvullend bewijs verzamelen van het performanceprobleem.

**Resultaat:** Een submit-performancewaarschuwing van 20.430 ms is geregistreerd.

**Status:** Probleem gereproduceerd.

![Test 04 - Performancewaarschuwing](./test-04-performancewaarschuwing-20430ms.png)

---

### 7.5 Test 05 – Niet-blokkerende bedankmelding

**Doel:** Controleren of de nieuwe bedankmelding correct werkt zonder blokkerende alert.

**Verwacht resultaat:**

- Bestelling wordt succesvol verwerkt.
- Bedankmelding verschijnt op de pagina.
- Geen blokkerende pop-up.
- Geen nieuwe submit-performancewaarschuwing.

**Werkelijk resultaat:**

De bedankmelding verschijnt correct en in de console is geen nieuwe submit-performancewaarschuwing waargenomen.

**Status:** Geslaagd.

![Test 05A - Bedankmelding](./test-05a-niet-blokkerende-bedankmelding.png)

![Test 05B - Consolecontrole](./test-05b-console-zonder-submit-waarschuwing.png)

---

### 7.6 Test 06 – Lege winkelwagen vóór verbetering

**Doel:** Onderzoeken of de oorspronkelijke waarschuwing bij een lege winkelwagen eveneens een performanceprobleem veroorzaakt.

**Werkelijk resultaat:**

- De blokkerende alert verschijnt.
- Een submit-performancewaarschuwing van 17.197 ms wordt geregistreerd.

**Status:** Probleem gereproduceerd.

![Test 06A - Blokkerende alert](./test-06a-lege-winkelwagen-alert.png)

![Test 06B - Performancewaarschuwing](./test-06b-performancewaarschuwing-17197ms.png)

---

### 7.7 Test 07 – Lege winkelwagen na verbetering

**Doel:** Controleren of de niet-blokkerende waarschuwing correct werkt.

**Verwacht resultaat:**

- Waarschuwing verschijnt op de pagina.
- Geen blokkerende pop-up.
- Bestelling wordt tegengehouden.
- Winkelwagen blijft leeg.
- Totaalbedrag blijft € 0,00.
- Geen nieuwe submit-performancewaarschuwing.

**Werkelijk resultaat:**

Alle verwachte resultaten zijn waargenomen.

**Status:** Geslaagd.

![Test 07 - Lege winkelwagen na verbetering](./test-07-lege-winkelwagen-zonder-submit-waarschuwing.png)

---

### 7.8 Test 08 – Opeenvolgende bestellingen en meldingen

**Doel:** Controleren of een eerdere bedankmelding correct wordt vervangen door een waarschuwing.

**Uitvoering:**

1. Twee cappuccino's toevoegen.
2. Geldige klantgegevens invullen.
3. Bestelling plaatsen.
4. Bedankmelding controleren.
5. Zonder de pagina te vernieuwen opnieuw op Bestelling plaatsen klikken.
6. Waarschuwing en console controleren.

**Verwacht resultaat:**

- Eerste bestelling wordt succesvol verwerkt.
- Bedankmelding verschijnt.
- Winkelwagen wordt leeggemaakt.
- Bij de tweede submit verdwijnt de bedankmelding.
- De waarschuwing verschijnt.
- Totaalbedrag blijft € 0,00.
- Geen nieuwe submit-performancewaarschuwing.

**Werkelijk resultaat:**

Alle verwachte resultaten zijn waargenomen.

**Status:** Geslaagd.

![Test 08A - Geldige bestelling](./test-08a-geldige-bestelling-bedankmelding.png)

![Test 08B - Waarschuwing vervangt bedankmelding](./test-08b-bedankmelding-vervangen-door-waarschuwing.png)

![Test 08C - Consolecontrole](./test-08c-console-zonder-submit-waarschuwing.png)

---

### 7.9 Test 09 – Herstel na ongeldige bestelling

**Doel:** Controleren of een eerdere waarschuwing correct wordt vervangen door een bedankmelding.

**Uitvoering:**

1. De eerdere waarschuwing laten staan.
2. Een cappuccino toevoegen.
3. Geldige klantgegevens invullen.
4. Bestelling plaatsen.
5. Bedankmelding en console controleren.

**Verwacht resultaat:**

- Eerdere waarschuwing verdwijnt.
- Bedankmelding verschijnt.
- Winkelwagen wordt leeggemaakt.
- Totaalbedrag wordt € 0,00.
- Geen nieuwe submit-performancewaarschuwing.

**Werkelijk resultaat:**

Alle verwachte resultaten zijn waargenomen.

**Status:** Geslaagd.

![Test 09A - Bedankmelding vervangt waarschuwing](./test-09a-waarschuwing-vervangen-door-bedankmelding.png)

![Test 09B - Consolecontrole](./test-09b-console-zonder-submit-waarschuwing.png)

---

### 7.10 Test 10 – Validatie van klantgegevens

**Doel:** Controleren of de bestaande klantvalidatie correct blijft werken na de performanceverbetering.

**Uitvoering:**

1. Bestelpagina vernieuwen.
2. Console leegmaken.
3. Een espresso toevoegen.
4. Klantgegevens leeg laten.
5. Bestelling proberen te plaatsen.

**Verwacht resultaat:**

- Bestelling wordt tegengehouden.
- Validatiemelding verschijnt.
- Focus wordt op het ongeldige veld geplaatst.
- Espresso blijft in de winkelwagen.
- Totaalbedrag blijft € 2,50.
- Geen bedankmelding.
- Geen nieuwe submit-performancewaarschuwing.

**Werkelijk resultaat:**

De validatie werkt correct en de winkelwagen blijft behouden.

Alle verwachte resultaten zijn waargenomen.

**Status:** Geslaagd.

![Test 10A - Validatie klantgegevens](./test-10a-lege-klantgegevens-validatie.png)

![Test 10B - Winkelwagen behouden](./test-10b-winkelwagen-behouden-na-validatie.png)

![Test 10C - Consolecontrole](./test-10c-console-zonder-submit-waarschuwing.png)

---

### 7.11 Test 11 – Herstel na validatiefout

**Doel:** Controleren of een bestelling na het corrigeren van klantgegevens alsnog succesvol kan worden geplaatst.

**Uitvoering:**

1. De espresso in de winkelwagen laten staan.
2. De pagina niet vernieuwen.
3. Geldige klantgegevens invullen.
4. Bestelling plaatsen.
5. Bedankmelding controleren.
6. Console controleren.
7. Resetten van de klantgegevens controleren.

**Verwacht resultaat:**

- Bestelling wordt succesvol verwerkt.
- Bedankmelding verschijnt.
- Eerdere validatiemelding verdwijnt.
- Espresso wordt verwijderd.
- Winkelwagen wordt leeggemaakt.
- Productselectie wordt gereset.
- Klantgegevens worden gereset.
- Totaalbedrag wordt € 0,00.
- Geen nieuwe submit-performancewaarschuwing.

**Werkelijk resultaat:**

Alle verwachte resultaten zijn waargenomen.

**Status:** Geslaagd.

![Test 11A - Succesvolle bestelling](./test-11a-succesvolle-bestelling-na-validatie.png)

![Test 11B - Consolecontrole](./test-11b-console-zonder-submit-waarschuwing.png)

![Test 11C - Klantgegevens gereset](./test-11c-klantgegevens-reset-zonder-validatiemelding.png)

## 8. Performancevergelijking

### 8.1 Vóór de verbetering

| Onderdeel | Resultaat |
|---|---|
| Geldige bestelling | Blokkerende alert |
| Lege winkelwagen | Blokkerende alert |
| Submit-performancewaarschuwingen | Aanwezig |
| JavaScript-uitvoering | Wacht op sluiten alert |
| Gebruikersinteractie | Tijdelijk onderbroken |

### 8.2 Na de verbetering

| Onderdeel | Resultaat |
|---|---|
| Geldige bestelling | Niet-blokkerende bedankmelding |
| Lege winkelwagen | Niet-blokkerende waarschuwing |
| Submit-performancewaarschuwingen | Niet waargenomen tijdens hertests |
| JavaScript-uitvoering | Geen wachttijd door alert |
| Gebruikersinteractie | Niet onderbroken door alert |

### 8.3 Beoordeling

Na het verwijderen van de blokkerende alert()-functies zijn tijdens de uitgevoerde hertests geen nieuwe submit-performancewaarschuwingen waargenomen.

Er zijn geen afzonderlijke exacte verwerkingstijden na de verbetering gemeten.

Daarom wordt geen numeriek verbeteringspercentage of exacte nieuwe verwerkingstijd vastgesteld.

## 9. Regressietests

De volgende bestaande functionaliteiten zijn opnieuw gecontroleerd:

| Functionaliteit | Resultaat |
|---|---|
| Geldige bestelling plaatsen | Geslaagd |
| Lege bestelling tegenhouden | Geslaagd |
| Controleoverzicht weergeven | Geslaagd |
| Bedankmelding weergeven | Geslaagd |
| Waarschuwing weergeven | Geslaagd |
| Oude bestelmelding verwijderen | Geslaagd |
| Opeenvolgende meldingen verwerken | Geslaagd |
| Herstel na ongeldige bestelling | Geslaagd |
| Verplichte klantgegevens valideren | Geslaagd |
| Winkelwagen behouden bij validatiefout | Geslaagd |
| Herstel na validatiefout | Geslaagd |
| Winkelwagen leegmaken na bestelling | Geslaagd |
| Totaalbedrag resetten | Geslaagd |
| Klantgegevens resetten | Geslaagd |
| Productselectie resetten | Geslaagd |
| Eerdere validatiemelding verwijderen | Geslaagd |

Binnen de geteste scenario's zijn geen functionele regressies vastgesteld.

## 10. Overige consolebevindingen

Tijdens de tests was ook de volgende melding zichtbaar in de browserconsole:

`CS WAX not initialized`

Deze melding is afzonderlijk geregistreerd.

De exacte oorzaak is niet vastgesteld binnen Issue #85.

Er is geen direct verband aangetoond tussen deze melding en de aangepaste submit-handler.

De melding heeft de uitvoering van de beschreven functionele tests niet verhinderd.

Nader onderzoek naar deze melding valt buiten de huidige performanceaanpassing.

## 11. Verbetering van het testproces

Tijdens de uitvoering van Issue #85 is ook de werkwijze voor het verzamelen van testbewijs verbeterd.

Voorheen werden screenshots direct na iedere test afzonderlijk opgeslagen.

Hierdoor werd het testproces regelmatig onderbroken en moesten bepaalde tests opnieuw worden uitgevoerd.

De verbeterde werkwijze bestaat uit:

1. Test uitvoeren.
2. Screenshot vastleggen.
3. Testresultaat controleren.
4. Screenshot registreren met een bestandsnaam.
5. Direct doorgaan met de volgende test.
6. Screenshots na afloop lokaal opslaan.
7. Bestandsnamen en testbewijs controleren.
8. Testverslag opstellen.

Hierdoor zijn minder onderbrekingen ontstaan tijdens het testen.

Een aandachtspunt blijft het tijdig veiligstellen van screenshots, zodat testbewijs niet afhankelijk blijft van één chatsessie.

Deze verbetering draagt bij aan een efficiënter, gestructureerder en beter reproduceerbaar testproces.

## 12. Samenvatting testresultaten

| Test | Onderdeel | Resultaat | Screenshots |
|---|---|---|---:|
| 01 | Nulmeting console | Probleem vastgesteld | 1 |
| 02 | Controleoverzicht | Geslaagd | 1 |
| 03 | Performanceprobleem | Gereproduceerd | 1 |
| 04 | Aanvullende performancemeting | Gereproduceerd | 1 |
| 05 | Niet-blokkerende bedankmelding | Geslaagd | 2 |
| 06 | Lege winkelwagen vóór verbetering | Gereproduceerd | 2 |
| 07 | Lege winkelwagen na verbetering | Geslaagd | 1 |
| 08 | Opeenvolgende meldingen | Geslaagd | 3 |
| 09 | Herstel na ongeldige bestelling | Geslaagd | 2 |
| 10 | Validatie klantgegevens | Geslaagd | 3 |
| 11 | Herstel na validatiefout | Geslaagd | 3 |
| **Totaal** | **11 testscenario's** | **Afgerond** | **20** |

### 12.1 Verantwoording testbewijs

Alle 20 screenshots zijn lokaal opgeslagen in de documentatiemap van Issue #85.

Bij screenshot 08A is een niet-relevante Brother iPrint&Scan-melding weggesneden. Hierdoor is ook een gedeelte van de console-uitvoer weggevallen. De aanvullende consolecontrole is vastgelegd in screenshot 08C.

De overige screenshots zijn inhoudelijk ongewijzigd.

## 13. Conclusie

Het performanceprobleem binnen de submit-handler van het bestelformulier is onderzocht en aangepakt.

De blokkerende alert()-functies zijn vervangen door niet-blokkerende tekstmeldingen.

Hierdoor wordt de uitvoering van JavaScript niet meer onderbroken door deze pop-ups.

Tijdens de uitgevoerde hertests zijn geen nieuwe submit-performancewaarschuwingen waargenomen.

Daarnaast is gecontroleerd dat de bestaande bestelfunctionaliteit, klantvalidatie, winkelwagenverwerking en formulierreset correct blijven werken.

Er zijn binnen de geteste scenario's geen functionele regressies vastgesteld.

In totaal zijn 11 testscenario's uitgevoerd en 20 screenshots verzameld als testbewijs.

De implementatie en functionele tests van Issue #85 zijn hiermee afgerond.

De wijzigingen zijn gereed voor de definitieve Git-controle en voorbereiding van de pull request.