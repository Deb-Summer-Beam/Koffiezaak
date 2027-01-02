# Testverslag CozyBrew

In dit verslag hebben we de tests verwerkt van de code die op main staat. Tests die niet direct zijn geslaagd worden omgezet naar een issue en later in het verslag nogmaals getest. 

## Securitycheck: invoervelden van het bestelformulier

Voor de securitycheck hebben we het bestelformulier gekozen, omdat dit formulier de meeste velden heeft en de invoer vervolgens ook weer op de pagina laat zien. Uiteindelijk gebruiken reserveren en contact dezelfde controles uit `validatie.js`. 

Een leeg veld wordt altijd geweigerd, daarnaast komt er bij foute invoer een melding bij het veld te staan. Het bestelformulier heeft het attribuut `novalidate` om te voorkomen dat de browser zelf een foutmelding laat zien. Op die manier kunnen we zelf bepalen welke foutmeldingen we laten zien en in welke style/locatie dat gebeurt. In plaats van de browser zelf zorgt `validatie.js` er dus voor dat foute invoer niet wordt toegelaten. 

| Veld | Validatieregel | Waar de invoer wordt getoond |
|---|---|---|
| Naam | Minimaal 2 tekens | Controleoverzicht |
| E-mailadres | Geldige vorm van een e-mailadres. `validatie.js` gebruikt hiervoor de controle van de browser (`type="email"`) | Controleoverzicht |
| Telefoonnummer | 10 tot 15 cijfers, met eventueel spaties, streepjes en een + aan het begin | Controleoverzicht |
| Adres | Minimaal een letter en een cijfer | Controleoverzicht |
| Postcode | 4 cijfers (niet beginnend met 0) en 2 letters, met of zonder spatie ertussen | Controleoverzicht |
| Plaats | Geen cijfers | Controleoverzicht |
| Product | Er moet een product gekozen zijn | Winkelwagen en controleoverzicht |
| Aantal | Heel getal vanaf 1 | Winkelwagen en controleoverzicht |

Alle invoer die op de pagina getoond moet worden laten we tonen via `textContent`, zodat HTML-code als gewone tekst op de pagina te zien is, zoals getest in test 10. In de code staan geen `innerHTML`, `insertAdjacentHTML` of inline eventhandlers.

## Testen 27 december 2026

Deze tests zijn uitgevoerd nadat de JavaScript opnieuw is geordend.

- Datum: 27.12.2026
- Browser: Chrome 159
- Schermbreedte: 1440 px (test 9, 11, 15 en 16: 2560 px)
- Versie (commit): 22b28c8
- Uitvoering: test 12 is met de hand gedaan. De andere tests zijn automatisch in Chrome uitgevoerd met een AI-tool. Test 8 is daarna ook met de hand nagedaan.

### Bestellen

| Nr | Eis | Doel | Uit te voeren stappen | Verwacht resultaat | Werkelijk resultaat | Status |
|---|---|---|---|---|---|---|
| 1 | FR-04 | Product toevoegen | Kies Cappuccino, aantal 2, en klik op "Toevoegen aan bestelling" | "2x Cappuccino - € 7,00" staat in de bestelling en het totaal is € 7,00 | "2x Cappuccino - € 7,00" staat in de bestelling, totaal € 7,00 | Geslaagd |
| 2 | FR-04 | Toevoegen zonder product weigeren | Klik op "Toevoegen aan bestelling" zonder een product te kiezen | Bij het product staat een foutmelding en er wordt niets toegevoegd | Bij het product staat "Het veld product mag niet leeg zijn". De bestelling blijft 2x Cappuccino, € 7,00 | Geslaagd |
| 3 | FR-04 | Ongeldig aantal weigeren | Kies Cappuccino, vul bij aantal -3 in en klik op "Toevoegen aan bestelling" | Bij het aantal staat "Kies een heel aantal vanaf 1" en er wordt niets toegevoegd | Bij het aantal staat "Kies een heel aantal vanaf 1". De bestelling blijft 2x Cappuccino, € 7,00 | Geslaagd |
| 4 | FR-04 | Zelfde product samenvoegen | Begin met een lege bestelling. Voeg Cappuccino toe met aantal 2 en daarna nog een keer met aantal 1 | Er staat één regel: "3x Cappuccino - € 10,50" en het totaal is € 10,50 | Eén regel: "3x Cappuccino - € 10,50", totaal € 10,50 | Geslaagd |
| 5 | FR-04 | Bestelling bewaren na vernieuwen | Vernieuw de pagina met producten in de bestelling | De producten en het totaal staan er nog | Na het vernieuwen staat er nog steeds "3x Cappuccino - € 10,50", totaal € 10,50 | Geslaagd |
| 6 | FR-04 | Product verwijderen | Begin met een lege bestelling. Voeg Cappuccino en Espresso toe en klik bij Cappuccino op "Verwijderen" | Alleen Espresso blijft staan en het totaal klopt | Totaal was € 6,00. Na het verwijderen staat er alleen "1x Espresso - € 2,50", totaal € 2,50 | Geslaagd |
| 7 | FR-04 | Lege bestelling weigeren | Klik op "Bestelling plaatsen" zonder producten in de bestelling | Bij het product staat "Voeg eerst een product toe" en er wordt niets besteld | Bij het product staat "Voeg eerst een product toe". Er verschijnt geen bevestiging | Geslaagd |
| 8 | FR-04 | Verkeerde klantgegevens weigeren | Voeg een product toe, laat de naam leeg, vul bij e-mail `anna@` in en bij postcode `1234`, en klik op "Bestelling plaatsen" | Bij elk leeg of ongeldig veld staat een foutmelding, ingevulde gegevens blijven staan en er wordt niets besteld | Na de eerste klik staat er alleen een melding bij e-mail en postcode. Bij naam, telefoon, adres en plaats staat niets. Door de nieuwe melding schuift de knop omlaag, waardoor de klik de knop mist. Na een tweede klik staan alle meldingen er wel. De invoer blijft staan en er wordt niets besteld | Mislukt |
| 9 | FR-04 | Hele bestelling plaatsen | Voeg een product toe, vul alle gegevens goed in, klik op "Controleer bestelling" en daarna op "Bestelling plaatsen" | Het controleoverzicht toont de gegevens, producten en het totaal. Daarna staat er "Bedankt voor je bestelling!" en zijn het formulier, de bestelling en het overzicht leeg | Het overzicht toont alle gegevens, 1x Cappuccino en € 3,50. Daarna staat er "Bedankt voor je bestelling!". Alle velden, de bestelling en het overzicht zijn leeg, totaal € 0,00 | Geslaagd |
| 10 | NFR-05 | Invoer veilig als tekst tonen | Vul bij naam `anna<test>` in, vul de rest goed in, voeg een product toe en klik op "Controleer bestelling" | In het overzicht staat letterlijk `Naam: anna<test>` | In het overzicht staat letterlijk `Naam: anna<test>` | Geslaagd |
| 11 | NFR-03 | Bestellen met het toetsenbord | Plaats een hele bestelling met alleen het toetsenbord | Alle velden en knoppen zijn bereikbaar en te bedienen, en de bestelling wordt geplaatst | Met Tab zijn alle velden en knoppen in een logische volgorde te bereiken, met een zichtbare rand. Toevoegen, controleren en plaatsen werkt met Enter. "Bedankt voor je bestelling!" verschijnt | Geslaagd |

### Menu

| Nr | Eis | Doel | Uit te voeren stappen | Verwacht resultaat | Werkelijk resultaat | Status |
|---|---|---|---|---|---|---|
| 12 | FR-04 | Product toevoegen vanaf het menu | Begin met een lege bestelling. Zet Verteller aan en klik bij Cappuccino twee keer op "In winkelwagen". Open daarna de bestelpagina | De melding "Cappuccino is toegevoegd aan je winkelwagen!" verschijnt en wordt voorgelezen. Op de bestelpagina staat 2x Cappuccino | De melding verschijnt en wordt beide keren voorgelezen. Op de bestelpagina staat 2x Cappuccino | Geslaagd |

### Contact

| Nr | Eis | Doel | Uit te voeren stappen | Verwacht resultaat | Werkelijk resultaat | Status |
|---|---|---|---|---|---|---|
| 13 | FR-08 | Bericht versturen | Vul alle velden goed in en klik op "Verstuur" | "Bericht is succesvol verzonden" verschijnt, het formulier is leeg en er staan geen gegevens in de URL | "Bericht is succesvol verzonden" verschijnt, alle velden zijn leeg en de URL is niet veranderd | Geslaagd |
| 14 | FR-08 | Verkeerd ingevuld bericht weigeren | Laat naam en bericht leeg, vul bij e-mail `anna` in en klik op "Verstuur" | Bij elk van de drie velden staat een foutmelding en er wordt niets verzonden | Na de eerste klik staat er alleen een melding bij e-mail. De knop schuift omlaag, net als bij test 8. Na een tweede klik staan alle drie de meldingen er wel. Er wordt niets verzonden | Mislukt |

### Reserveren

| Nr | Eis | Doel | Uit te voeren stappen | Verwacht resultaat | Werkelijk resultaat | Status |
|---|---|---|---|---|---|---|
| 15 | FR-05 | Tafel reserveren | Kies 29-12-2026, 14:00 en 2 personen, vul de gegevens goed in en klik op "Reservering plaatsen" | Alleen tijden binnen de openingstijden zijn te kiezen. Daarna verschijnt een bevestiging en is het formulier leeg | Te kiezen tijden zijn 12:00 tot en met 17:30. "Bedankt Anna! Je tafel voor 2 op 29-12-2026 om 14:00 is gereserveerd." verschijnt en alle velden zijn leeg | Geslaagd |
| 16 | FR-05 | Verkeerde reservering weigeren | Vul bij datum 01-12-2026 in, laat de rest leeg en klik op "Reservering plaatsen" | Bij elk leeg of ongeldig veld staat een foutmelding en er wordt niets gereserveerd | Na de eerste klik staat er alleen "Kies vandaag of een latere datum" bij datum. De knop schuift omlaag, net als bij test 8. Na een tweede klik staan alle meldingen er wel. Er wordt niets gereserveerd | Mislukt |

W3C-validator is op dit moment niet online en heeft ook geen informatie over een datum wanneer we de validator weer kunnen gebruiken. (https://status.w3.org/incidents/rldclvrkyfxb#validate_by_upload) Hier is voor nu een issue aangemaakt [#130](https://github.com/Deb-Summer-Beam/Koffiezaak/issues/130)

Test 8, 14 en 16 worden opgelost in issue [#129](https://github.com/Deb-Summer-Beam/Koffiezaak/issues/129)

## Testen januari 2027

In deze ronde testen we de eisen die nog geen test hadden en wat er gebeurt als het menu niet goed geladen kan worden.

- Datum:
- Browser:
- Schermbreedte: 1440 px, tenzij er iets anders bij de test staat
- Versie (commit):
- Uitvoering:

### Eisen uit het FO

| Nr | Eis | Doel | Uit te voeren stappen | Verwacht resultaat | Werkelijk resultaat | Status |
|---|---|---|---|---|---|---|
| 17 | FR-01 | Menu bekijken | Open de menupagina en scroll helemaal naar beneden | "34 producten geladen" staat bovenaan. Elk product heeft een foto, naam en prijs | | Nog niet uitgevoerd |
| 18 | FR-02 | Navigeren | Klik op elke pagina op alle links in het navigatiemenu | Elke link opent de juiste pagina | | Nog niet uitgevoerd |
| 19 | FR-03 | Contactgegevens vinden | Klik op de homepage op "Contact" | De contactpagina opent, met het formulier en in de footer het adres en e-mailadres | | Nog niet uitgevoerd |
| 20 | FR-06 | Informatie over CozyBrew bekijken | Open de homepage en scroll naar de tekst onder het navigatiemenu | Er staat een korte beschrijving van CozyBrew | | Nog niet uitgevoerd |
| 21 | FR-07 | Informatie over werken bij CozyBrew bekijken | Klik op de homepage op "Werken bij" | De pagina opent en laat zien wat CozyBrew zoekt en hoe je solliciteert | | Nog niet uitgevoerd |
| 22 | NFR-01 | Menu snel bereiken | Ga vanaf elke andere pagina naar het menu en tel de klikken | Het menu is steeds met 1 klik te bereiken | | Nog niet uitgevoerd |
| 23 | NFR-02 | Website op verschillende schermen | Open alle 6 pagina's op 375, 768 en 1440 px | Alles is leesbaar en bruikbaar, zonder horizontaal scrollen | | Nog niet uitgevoerd |
| 24 | NFR-04 | Laadtijd | Zet in DevTools bij Network "Fast 4G" en "Disable cache" aan. Laad de homepage en de menupagina | Beide pagina's laden binnen 3 seconden | | Nog niet uitgevoerd |

### Menu laden

| Nr | Eis | Doel | Uit te voeren stappen | Verwacht resultaat | Werkelijk resultaat | Status |
|---|---|---|---|---|---|---|
| 25 | FR-01 | Menu kan niet laden op de menupagina | Blokkeer `menu-groep.json` in DevTools en vernieuw de menupagina | "Het menu kon niet worden geladen." verschijnt en er staan geen producten | | Nog niet uitgevoerd |
| 26 | FR-04 | Menu kan niet laden op de bestelpagina | Blokkeer `menu-groep.json` in DevTools en vernieuw de bestelpagina | Bij het product staat "De producten konden niet worden geladen. Probeer de pagina opnieuw op te laden" en er is geen product te kiezen | | Nog niet uitgevoerd |
| 27 | FR-01 en FR-04 | Producten met ontbrekende gegevens | Zet de inhoud van `testdata-menu-groep.json` tijdelijk in `menu-groep.json`. Open het menu en de bestelpagina | Er staat "35 producten geladen". De 2 producten zonder geldige naam staan er niet bij. De 3 producten zonder geldige prijs zijn niet te bestellen. Havermelk Latte en Americano staan bij "Overige producten" | | Nog niet uitgevoerd |