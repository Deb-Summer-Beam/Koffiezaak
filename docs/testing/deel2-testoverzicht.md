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
- Browser: Chrome
- Schermbreedte: 
- Versie (commit): 9a0fa8d

### Bestellen

| Nr | Eis | Wat je doet | Verwacht resultaat | Werkelijk resultaat | Status |
|---|---|---|---|---|---|
| 1 | FR-04 | Kies Cappuccino, aantal 2, en klik op "Toevoegen aan bestelling" | "2x Cappuccino - € 7,00" staat in de bestelling en het totaal is € 7,00 | | Nog niet uitgevoerd |
| 2 | FR-04 | Klik op "Toevoegen aan bestelling" zonder een product te kiezen | Bij het product staat een foutmelding en er wordt niets toegevoegd | | Nog niet uitgevoerd |
| 3 | FR-04 | Kies Cappuccino, vul bij aantal -3 in en klik op "Toevoegen aan bestelling" | Bij het aantal staat "Kies een heel aantal vanaf 1" en er wordt niets toegevoegd | | Nog niet uitgevoerd |
| 4 | FR-04 | Begin met een lege bestelling. Voeg Cappuccino toe met aantal 2 en daarna nog een keer met aantal 1 | Er staat één regel: "3x Cappuccino - € 10,50" en het totaal is € 10,50 | | Nog niet uitgevoerd |
| 5 | FR-04 | Vernieuw de pagina met producten in de bestelling | De producten en het totaal staan er nog | | Nog niet uitgevoerd |
| 6 | FR-04 | Begin met een lege bestelling. Voeg Cappuccino en Espresso toe en klik bij Cappuccino op "Verwijderen" | Alleen Espresso blijft staan en het totaal klopt | | Nog niet uitgevoerd |
| 7 | FR-04 | Klik op "Bestelling plaatsen" zonder producten in de bestelling | Bij het product staat "Voeg eerst een product toe" en er wordt niets besteld | | Nog niet uitgevoerd |
| 8 | FR-04 | Voeg een product toe, laat de naam leeg, vul bij e-mail `anna@` in en bij postcode `1234`, en klik op "Bestelling plaatsen" | Bij elk leeg of ongeldig veld staat een foutmelding, ingevulde gegevens blijven staan en er wordt niets besteld | | Nog niet uitgevoerd |
| 9 | FR-04 | Voeg een product toe, vul alle gegevens goed in, klik op "Controleer bestelling" en daarna op "Bestelling plaatsen" | Het controleoverzicht toont de gegevens, producten en het totaal. Daarna staat er "Bedankt voor je bestelling!" en zijn het formulier, de bestelling en het overzicht leeg | | Nog niet uitgevoerd |
| 10 | NFR-05 | Vul bij naam `anna<test>` in, vul de rest goed in, voeg een product toe en klik op "Controleer bestelling" | In het overzicht staat letterlijk `Naam: anna<test>` | | Nog niet uitgevoerd |
| 11 | NFR-03 | Plaats een hele bestelling met alleen het toetsenbord | Alle velden en knoppen zijn bereikbaar en te bedienen, en de bestelling wordt geplaatst | | Nog niet uitgevoerd |

### Menu

| Nr | Eis | Wat je doet | Verwacht resultaat | Werkelijk resultaat | Status |
|---|---|---|---|---|---|
| 12 | FR-04 | Begin met een lege bestelling. Zet Verteller aan en klik bij Cappuccino twee keer op "In winkelwagen". Open daarna de bestelpagina | De melding "Cappuccino is toegevoegd aan je winkelwagen!" verschijnt en wordt voorgelezen. Op de bestelpagina staat 2x Cappuccino | | Nog niet uitgevoerd |

### Contact

| Nr | Eis | Wat je doet | Verwacht resultaat | Werkelijk resultaat | Status |
|---|---|---|---|---|---|
| 13 | FR-08 | Vul alle velden goed in en klik op "Verstuur" | "Bericht is succesvol verzonden" verschijnt, het formulier is leeg en er staan geen gegevens in de URL | | Nog niet uitgevoerd |
| 14 | FR-08 | Laat naam en bericht leeg, vul bij e-mail `anna` in en klik op "Verstuur" | Bij elk van de drie velden staat een foutmelding en er wordt niets verzonden | | Nog niet uitgevoerd |
