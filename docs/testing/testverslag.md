Week5:
Eis: Functies.
Controle: Gebruik van functies, conditionals, event listener, breakpoint.
Resultaat: pagina's en formulier worden ingevuld. Producten worden opgeteld. Klant gegevens en producten gegevens worden gerest. Layout formulier wordt aangepast met/zonder controleoverzicht.
Bewijs: Testen van het bestelformulier
Tijdens de ontwikkeling van de Cozy Brew-website is het bestelformulier stapsgewijs getest. Na het toevoegen van iedere nieuwe functionaliteit is gecontroleerd of deze correct werkte. Hierbij zijn zowel geldige als ongeldige invoer getest.
Er is onder andere getest of producten correct aan het winkelmandje worden toegevoegd, of het totaalbedrag juist wordt berekend, of producten verwijderd kunnen worden en of het bedrag daarna correct wordt aangepast. Daarnaast is getest of het controleoverzicht de juiste klantgegevens, producten en het totaalbedrag weergeeft.
Ook zijn foutscenario's getest. Wanneer de klant probeert door te gaan met een leeg winkelmandje, verschijnt een melding. Wanneer verplichte klantgegevens ontbreken, wordt eveneens een melding weergegeven. Na het succesvol plaatsen van een bestelling wordt gecontroleerd of het formulier, het winkelmandje, het totaalbedrag en het controleoverzicht correct worden gereset.

Bewijs toevoegen: Zie in assets.
Test tabel:
Test/Actie/Verwacht resultaat/Resultaat

Product toevoegen-2 cheesecake, 3 cahilatte-Product verschijnt, totaal €21.25, ✅ Geslaagd

Meerdere producten- Verschillende producten toevoegen-Totaal wordt opgeteld- ✅ Geslaagd

Product verwijderen-Product verwijderen-Product verdwijnt en bedrag wordt afgetrokken- ✅ Geslaagd

Lege winkelwagen-Controleer bestellin klikken zonder product- Waarschuwing verschijnt- ✅ Geslaagd

Lege klantgegevens-Bestelling controleren met ontbrekende gegevens-Waarschuwing verschijnt- ✅ Geslaagd

Bestelling controlleren-Geldige gegevens en producten invoeren-Gegevens, producten en totaal verschijnen- ✅ Geslaagd

Bestelling plaatsen-Geldige bestelling plaatsen-Bedankmelding verschijnt- ✅ Geslaagd

Reset-Bestelling succesvol plaatsen- Formulier en winkelmandje worden leeggemaakt en totaal wordt €0,00- ✅ Geslaagd


## JS ordenen en contactformulier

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