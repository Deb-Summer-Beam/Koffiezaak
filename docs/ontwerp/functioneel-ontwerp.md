# Cozy Brew – Functioneel Ontwerp

☕

Deel 1 \| Teamproject Koffiezaak

━━━━━━━━━━━━━━━━━━━━

Een warme plek voor koffie, thee en gebak

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Project</strong></th>
<th>Cozy Brew</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>Teamleden</strong></td>
<td><p>Debora Rodriguez Montaldo</p>
<p>Mitchell vd Linden</p>
<p>Koen van der Wouw</p>
<p>Yannick Veldhuisen</p>
<p>Matthieu Hoogesteger</p>
<p>Cheyenne Trommelen</p></td>
</tr>
<tr class="even">
<td><strong>Opleiding / klas</strong></td>
<td>DT-FDD-02</td>
</tr>
<tr class="odd">
<td><strong>Datum / versie</strong></td>
<td>19-10-2026 | Versie 0.1</td>
</tr>
</tbody>
</table>

Avans • Projectdocumentatie

## 1. Inleiding

Cozy Brew is een website voor een koffiezaak waar bezoekers informatie kunnen vinden over het assortiment koffie, thee en gebak. De website heeft als doel het aanbod en de bijbehorende prijzen op een duidelijke en overzichtelijke manier te presenteren.

In dit functioneel ontwerp beschrijven we het doel van de website, de doelgroep, de belangrijkste gebruikerswensen en de gewenste werking van de verschillende pagina’s. Daarnaast leggen we de functionele eisen, gebruikersroutes en ontwerpkeuzes vast.

Dit document wordt tijdens de ontwikkeling van het project bijgewerkt wanneer de wensen, functionaliteit of ontwerpen veranderen.

### 1.1 Doel van de website

Het doel van de Cozy Brew-website is om bezoekers op een duidelijke en toegankelijke manier te informeren over de koffiezaak en haar assortiment.

Via de website kunnen bezoekers het aanbod van koffie, thee en gebak bekijken, inclusief de bijbehorende prijzen. Door een overzichtelijke navigatie en een aantrekkelijke vormgeving kunnen bezoekers eenvoudig de gewenste informatie vinden.

De website ondersteunt hiermee de online presentatie van Cozy Brew en helpt potentiële klanten om kennis te maken met de koffiezaak.

### 1.2 Doelgroep

De Cozy Brew-website richt zich op mensen die graag koffie of thee drinken en op zoek zijn naar een gezellige koffiezaak met een gevarieerd assortiment.

De doelgroep bestaat onder andere uit bezoekers die vooraf het aanbod en de prijzen willen bekijken. Zij hebben behoefte aan duidelijke informatie, eenvoudige navigatie en een overzichtelijke presentatie van de producten.

Om de wensen en behoeften van de doelgroep beter in kaart te brengen, heeft het projectteam twee persona’s opgesteld: Erik Pieterson en Sophie van Dijk. Deze persona’s worden gebruikt als uitgangspunt bij het ontwerpen van een gebruiksvriendelijke website.

### 1.3 Afbakening van het product 

De Cozy Brew-website richt zich op de ontwikkeling van een overzichtelijke en gebruiksvriendelijke website voor een koffiezaak.

Binnen het project vallen de presentatie van het assortiment koffie, thee en overige dranken en gebak, de bijbehorende productinformatie en prijzen, en de navigatie tussen de verschillende webpagina’s.

De huidige groepsversie bevat onder andere pagina’s voor het menu, contact, reserveringen, informatie over de koffiezaak en werken bij Cozy Brew. Ook worden interactieve functies met JavaScript ontwikkeld.

Een online bestelsysteem met winkelmandje is gepland als uitbreiding van de Cozy Brew-website en zal in een volgende ontwikkelingsfase worden toegevoegd. Hiermee kunnen bezoekers producten selecteren en aan hun winkelmandje toevoegen. De precieze werking en eventuele aanvullende functionaliteiten worden tijdens de verdere ontwikkeling door het projectteam vastgesteld en gedocumenteerd.

## 2. Requirements

Voor het prioriteren van de requirements van Cozy Brew wordt de MoSCoW-methode gebruikt. Deze methode verdeelt de eisen in vier categorieën: Must Have, Should Have, Could Have en Won’t Have. Hiermee kan het projectteam bepalen welke functionaliteiten noodzakelijk zijn en welke eventueel later kunnen worden (Wikipedia-bijdragers, 2026).

### 2.1 Functionele requirements

| ID    | Functionele requirement                                                                                                                                                                                                                                                                                           | Prioriteit  | Acceptatiecriterium                                                                                                                                                                                                                                                                            |
|-------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| FR-01 | Menu bekijken                                                                                                                                                                                                                                                                                                     | Must Have   | Producten en prijzen zichtbaar                                                                                                                                                                                                                                                                 |
| FR-02 | De bezoeker kan via het navigatiemenu naar de verschillende pagina’s van de website gaan                                                                                                                                                                                                                          | Must Have   | Bij het aanklikken van een navigatielink wordt de juiste pagina geopend                                                                                                                                                                                                                        |
| FR-03 | De bezoeker kan de contactpagina van Cozy Brew bekijken om contactinformatie te vinden                                                                                                                                                                                                                            | Must Have   | De contactpagina is bereikbaar via de navigatie en toont de beschikbare contactinformatie                                                                                                                                                                                                      |
| FR-04 | De bezoeker moet producten aan het winkelmandje kunnen toevoegen, aantallen wijzigen en producten verwijderen. Voordat de bestelling definitief wordt bevestigd, moet de bezoeker de ingevulde persoonsgegevens, geselecteerde producten, aantallen en het totaalbedrag kunnen controleren en zo nodig aanpassen. | Must Have   | De bezoeker kan producten toevoegen, wijzigen en verwijderen. Het totaalbedrag wordt na iedere wijziging correct herberekend. Vóór de definitieve bevestiging krijgt de bezoeker een overzicht van de bestelling en de ingevulde persoonsgegevens, met de mogelijkheid om fouten te corrigeren |
| FR-05 | De bezoeker kan de reserveringspagina openen en de beschikbare reserveringsmogelijkheden bekijken                                                                                                                                                                                                                 | Should Have | De reserveringspagina is bereikbaar en toont de beschikbare informatie of invoervelden voor een reservering                                                                                                                                                                                    |
| FR-06 | De bezoeker kan informatie over Cozy Brew en de koffiezaak bekijken                                                                                                                                                                                                                                               | Should Have | De informatiepagina is bereikbaar via de website en toont een beschrijving van Cozy Brew                                                                                                                                                                                                       |
| FR-07 | De bezoeker kan de pagina “Werken bij Cozy Brew” openen en informatie over werken bij de koffiezaak bekijken                                                                                                                                                                                                      | Could Have  | De pagina is bereikbaar via de website en toont de beschikbare informatie over werken bij Cozy Brew                                                                                                                                                                                            |
| FR-08 | De bezoeker kan via de pagina "Contact" een contactbericht sturen naar Cozy Brew. | Should Have | De bezoeker krijgt, na het volledig invullen van het formulier, de bevestiging 'Bericht is succesvol verzonden'. De bezoeker krijgt bij het leeg laten van een veld de melding dat het veld ingevuld moet worden. De bezoeker krijgt bij met missen van een '@' in het veld 'Email' een melding om een '@' toe te voegen |

### 2.2 Niet-functionele requirements

Niet-functionele requirements beschrijven aan welke kwaliteitseisen de website van Cozy Brew moet voldoen. Hierbij gaat het bijvoorbeeld om gebruiksvriendelijkheid, toegankelijkheid, prestaties en veiligheid. Deze eisen zorgen ervoor dat de website niet alleen goed functioneert, maar ook prettig, betrouwbaar en veilig te gebruiken is.

| ID     | Niet-functionele requirements                                                                            | Prioriteit  | Acceptatiecriterium                                                                                                            |
|--------|----------------------------------------------------------------------------------------------------------|-------------|--------------------------------------------------------------------------------------------------------------------------------|
| NFR-01 | De website moet eenvoudig en overzichtelijk te gebruiken zijn                                            | Must Have   | Een gebruiker kan vanaf de homepage binnen maximaal drie klikken de menupagina bereiken                                        |
| NFR-02 | De website moet zich aanpassen aan verschillende schermformaten, zoals computers, tablets en smartphones | Must Have   | Bij schermbreedtes van 375 px, 768 px en 1440 px blijft de inhoud leesbaar en bruikbaar, zonder horizontaal te hoeven scrollen |
| NFR-03 | De website moet toegankelijk zijn voor gebruikers die met een toetsenbord navigeren                      | Should Have | Alle navigatielinks en knoppen zijn bereikbaar en bedienbaar met de Tab- en Enter-toetsen                                      |
| NFR-04 | De website moet pagina’s binnen een redelijke tijd laden                                                 | Should Have | De homepage en menupagina laden binnen maximaal 3 seconden bij een gesimuleerde snelle 4G-verbinding                           |
| NFR-05 | De website moet gebruikersinvoer veilig verwerken en beschermen tegen ongewenste scripts                 | Must Have   | Invoer van gebruikers wordt als tekst weergegeven en niet als uitvoerbare HTML of JavaScript                                   |

## 3. Gebruikersroutes en usecases

In dit hoofdstuk worden de belangrijkste gebruikersroutes en usecases van de Cozy Brew-website beschreven. Een gebruikersroute laat zien welke stappen een bezoeker doorloopt om een bepaald doel te bereiken. Een usecase beschrijft hoe een gebruiker met de website communiceert om een specifieke handeling uit te voeren.

Deze beschrijvingen helpen het projectteam om de website logisch, overzichtelijk en gebruiksvriendelijk te ontwerpen.

### 3.1 Gebruikersroute: Het menu bekijken

Doel: De bezoeker wil bekijken welke koffie, thee en gebakjes Cozy Brew aanbiedt en wat deze producten kosten.

Gebruikersroute:

1.  De bezoeker opent de homepage van Cozy Brew.

2.  De bezoeker klikt in het navigatiemenu op “Menu”.

3.  De website opent de menupagina.

4.  De bezoeker bekijkt de beschikbare koffie, thee en gebakjes met de bijbehorende prijzen.

Verwacht resultaat: De bezoeker kan het assortiment en de prijzen bekijken zonder eerst een account aan te maken of een bestelling te plaatsen.

### 3.2 Gebruikersroute: Contactinformatie vinden

Doel: De bezoeker wil de contactgegevens van Cozy Brew vinden om contact op te kunnen nemen met de koffiezaak.

Gebruikersroute:

1.  De bezoeker opent de homepage van Cozy Brew.

2.  De bezoeker klikt in het navigatiemenu op “Contact”.

3.  De website opent de contactpagina.

4.  De bezoeker bekijkt de beschikbare contactinformatie.

Verwacht resultaat: De bezoeker kan de contactgegevens van Cozy Brew eenvoudig vinden, zonder daarvoor andere pagina’s te hoeven doorzoeken.

### 3.3 Gebruikersroute: Een reservering maken

Doel: De bezoeker wil via de website van Cozy Brew een tafel reserveren.

Gebruikersroute:

1.  De bezoeker opent de homepage van Cozy Brew.

2.  De bezoeker klikt in het navigatiemenu op “Reserveren”.

3.  De website opent de reserveringspagina.

4.  De bezoeker vult de gevraagde reserveringsgegevens in.

5.  De bezoeker controleert de gegevens en verstuurt het formulier.

Verwacht resultaat: De bezoeker kan het reserveringsformulier invullen en verzenden. De website geeft duidelijk aan of het formulier correct is verwerkt.

### 3.4 Gebruikersroute: Producten bestellen

Doel: De bezoeker wil via de website van Cozy Brew
producten selecteren en een bestelling samenstellen.

De bezoeker kan op twee manieren producten toevoegen
aan het winkelmandje: via de menukaart of rechtstreeks
via de bestelpagina.

#### 3.4.1 Route 1 – Producten toevoegen via de menukaart

1. De bezoeker opent de website van Cozy Brew.
2. De bezoeker gaat naar de menukaart.
3. De bezoeker kiest een product.
4. De bezoeker klikt op "In winkelwagen".
5. De website toont een bevestigingsmelding.
6. De bezoeker kan verder winkelen en meerdere
   producten toevoegen.
7. Wanneer hetzelfde product opnieuw wordt toegevoegd,
   wordt het aantal met één verhoogd.
8. De bezoeker navigeert naar de bestelpagina.
9. De gekozen producten verschijnen automatisch
   in het winkelmandje.
10. De website toont de producten, aantallen en
    het totaalbedrag.

#### 3.4.2 Route 2 – Producten toevoegen via de bestelpagina

1. De bezoeker opent de website van Cozy Brew.
2. De bezoeker gaat naar de bestelpagina.
3. De bezoeker selecteert een product en vult
   het gewenste aantal in.
4. De bezoeker klikt op "Toevoegen aan bestelling".
5. De website voegt het product toe aan het winkelmandje.
6. De website toont de geselecteerde producten
   en berekent het totaalbedrag.

#### 3.4.3 Gemeenschappelijk bestelproces

Beide gebruikersroutes kunnen worden gecombineerd
binnen hetzelfde winkelmandje.

1. De bezoeker kan aanvullende producten toevoegen.
2. De bezoeker kan de bestelling aanpassen door
   aantallen te wijzigen of producten te verwijderen.
3. De website berekent na iedere wijziging opnieuw
   het totaalbedrag.
4. De bezoeker vult de verplichte persoonsgegevens in.
5. De bezoeker klikt op "Controleer bestelling".
6. De bezoeker controleert de persoonsgegevens,
   geselecteerde producten, aantallen en het totaalbedrag.
7. Eventuele fouten kunnen vóór de definitieve
   bevestiging worden aangepast.
8. De bezoeker klikt op "Bestelling plaatsen".
9. De website toont een bedankmelding.
10. Het bestelformulier en het winkelmandje worden
    gereset voor een nieuwe bestelling.

#### 3.4.4 Verwacht resultaat

De bezoeker kan via de menukaart en rechtstreeks
via de bestelpagina producten toevoegen aan
hetzelfde winkelmandje.

De bezoeker kan aantallen aanpassen, producten
verwijderen, het totaalbedrag bekijken, persoonsgegevens
invullen, de bestelling controleren en de bestelling
definitief bevestigen.

De inhoud van het winkelmandje blijft binnen dezelfde
browsersessie behouden wanneer de bestelpagina
wordt vernieuwd.

Na het succesvol afronden van de bestelling wordt
het winkelmandje leeggemaakt.

#### 3.4.5 Testbewijs

De testen van het bestellen (test 1 tot en met 12) staan in het [testverslag](../testing/testverslag.md).

### 3.5 Usecases

#### UC-01: Menu bekijken

| **Onderdeel**        | **Beschrijving**                                                                                                |
|----------------------|-----------------------------------------------------------------------------------------------------------------|
| Usecase-ID           | UC-01                                                                                                           |
| Naam                 | Menu bekijken                                                                                                   |
| Actor                | Bezoeker van de website                                                                                         |
| Doel                 | Het assortiment koffie, thee en gebak met bijbehorende prijzen bekijken                                         |
| Voorwaarde           | De bezoeker heeft de Cozy Brew-website geopend                                                                  |
| Hoofdscenario        | 1\. De bezoeker klikt op “Menu”. 2. De website opent de menupagina. 3. De website toont de producten en prijzen |
| Alternatief scenario | Als de menupagina niet geladen kan worden, kan de bezoeker het assortiment niet bekijken                        |
| Resultaat            | De bezoeker kan het assortiment van Cozy Brew en de bijbehorende prijzen bekijken                               |

#### UC-02: Contactinformatie vinden

| **Onderdeel**        | **Beschrijving**                                                                                                                                    |
|----------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------|
| Usecase-ID           | UC-02                                                                                                                                               |
| Naam                 | Contactinformatie vinden                                                                                                                            |
| Actor                | Bezoeker van de website                                                                                                                             |
| Doel                 | De contactgegevens van Cozy Brew vinden om contact te kunnen opnemen met de koffiezaak                                                              |
| Voorwaarde           | De bezoeker heeft de Cozy Brew-website geopend                                                                                                      |
| Hoofdscenario        | 1\. De bezoeker klikt op “Contact” in het navigatiemenu. 2. De website opent de contactpagina. 3. De website toont de beschikbare contactinformatie |
| Alternatief scenario | Als de contactpagina niet geladen kan worden, kan de bezoeker de contactinformatie via deze pagina niet bekijken                                    |
| Resultaat            | De bezoeker kan de beschikbare contactgegevens van Cozy Brew bekijken                                                                               |

#### UC-03: Een tafel reserveren

| **Onderdeel**        | **Beschrijving**                                                                                                                                                                                                                                  |
|----------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Usecase-ID           | UC-03                                                                                                                                                                                                                                             |
| Naam                 | Een tafel reserveren                                                                                                                                                                                                                              |
| Actor                | Bezoeker van de website                                                                                                                                                                                                                           |
| Doel                 | Een tafel bij Cozy Brew reserveren via de website                                                                                                                                                                                                 |
| Voorwaarde           | De bezoeker heeft de Cozy Brew-website geopend en kan de reserveringspagina bekijken                                                                                                                                                              |
| Hoofdscenario        | 1\. De bezoeker klikt op “Reserveren”. 2. De website opent de reserveringspagina. 3. De bezoeker vult de gevraagde gegevens in. 4. De bezoeker verstuurt het formulier. 5. De website verwerkt de invoer en toont een melding over het resultaat. |
| Alternatief scenario | Als verplichte gegevens ontbreken of ongeldig zijn, krijgt de bezoeker een melding en kan deze de gegevens corrigeren                                                                                                                             |
| Resultaat            | De bezoeker heeft het reserveringsformulier ingevuld en verzonden en krijgt duidelijkheid over de verwerking ervan                                                                                                                                |

#### UC-04: Producten bestellen en bestelling controleren

| Onderdeel | Beschrijving |
|---|---|
| Usecase-ID | UC-04 |
| Naam | Producten bestellen en bestelling controleren |
| Actor | Bezoeker van de website |
| Doel | Producten bestellen via de menukaart of bestelpagina en alle gegevens controleren vóór de definitieve bevestiging. |
| Voorwaarde | De bezoeker heeft de menukaart of de bestelpagina geopend. |
| Hoofdscenario | 1. De bezoeker opent de bestelpagina. 2. De bezoeker selecteert producten en aantallen. 3. De bezoeker voegt producten toe aan het winkelmandje. 4. De website berekent het totaalbedrag. 5. De bezoeker kan aantallen wijzigen of producten verwijderen. 6. De website herberekent het totaalbedrag. 7. De bezoeker vult de persoonsgegevens in. 8. De bezoeker klikt op "Controleer bestelling". 9. De website toont een overzicht van de bestelling en persoonsgegevens. 10. De bezoeker controleert en corrigeert eventuele fouten. 11. De bezoeker klikt op "Bestelling plaatsen". 12. De website toont een bedankmelding en reset het bestelformulier en winkelmandje. |
| Alternatief scenario 1 – Via de menukaart | 1. De bezoeker opent de menukaart. 2. De bezoeker kiest een product en klikt op "In winkelwagen". 3. De website toont een bevestigingsmelding. 4. De bezoeker kan meerdere producten toevoegen. 5. Bij het opnieuw toevoegen van hetzelfde product wordt het aantal verhoogd. 6. De bezoeker navigeert naar de bestelpagina. 7. De opgeslagen producten verschijnen automatisch in het winkelmandje. 8. De bezoeker vervolgt het hoofdscenario vanaf stap 4. |
| Alternatief scenario 2 – Ongeldige invoer | Als verplichte gegevens ontbreken, aantallen ongeldig zijn of het winkelmandje leeg is, kan de bezoeker de bestelling niet bevestigen en krijgt deze een duidelijke melding. |
| Resultaat | De bezoeker kan via beide gebruikersroutes een bestelling samenstellen, aanpassen, controleren en bevestigen. Na het afronden van de bestelling is het winkelmandje leeg en het bestelformulier klaar voor een nieuwe bestelling. |
| Gerelateerde usecase | UC-01 – Menukaart bekijken. |
| Gerelateerde gebruikersroute | Paragraaf 3.4 – Producten bestellen. |
| Testbewijs | Test 1 tot en met 12 in het [testverslag](../testing/testverslag.md) |

#### UC-05: Contactbericht versturen

| Onderdeel | Beschrijving |
|---|---|
| Usecase-ID | UC-05 |
| Naam | Contactbericht versturen | 
| Actor | Bezoeker van de website |
| Doel | Een contactbericht versturen met bezoekersgegevens en bericht. |
| Voorwaarde | De bezoeker heeft de contactpagina van Cozy Brew geopend |
| Hoofdscenario | 1. De bezoeker vult gegevens (naam, email, bericht) in. 2. De bezoeker klikt op 'Verstuur' 3. De website bevestigt dat het bericht succesvol is verzonden. |
| Alternatief scenario | Als de bezoeker een veld leeg laat, krijgt de bezoeker een melding om het veld in te vullen. Als de bezoeker geen '@' in het emailveld invult, krijgt de bezoeker een melding om een '@' toe te voegen. |
| Resultaat | De bezoeker heeft succesvol een bericht kunnen sturen naar Cozy Brew |

## 4. Sitemap en navigatiestructuur

![Diagram of wireframe](sitemap.png)

De sitemap geeft een overzicht van de paginastructuur van de Cozy Brew-website. De homepage vormt het centrale startpunt van waaruit bezoekers via het navigatiemenu naar de verschillende pagina’s kunnen gaan.

De website bestaat uit de pagina’s Home, Menu, Contact, Over ons, Reserveren, Werken bij en Bestellen. Deze structuur zorgt ervoor dat de bezoekers eenvoudig kunnen navigeren en de gewenste informatie of functionaliteit kunnen vinden.

## 5. Wireframes en schermontwerp

Tijdens de beginfase van het Cozy Brew-project zijn wireframes opgesteld om de globale indeling van de website te bepalen. Deze schematische ontwerpen geven inzicht in de plaatsing van de navigatie, afbeeldingen, teksten, productinformatie en footer.

De oorspronkelijke wireframes zijn gemaakt voor de homepage en de menupagina. Tijdens de verdere ontwikkeling is de website uitgebreid met extra pagina’s en functionaliteiten. Hierdoor kan de huidige uitvoering op onderdelen afwijken van de eerste ontwerpen.

### 5.1 Wireframe homepage

![Diagram of wireframe](../../design/wireframes/wireframe-home.png)

Het oorspronkelijke wireframe van de homepage toont de globale indeling van de Cozy Brew-website. Bovenaan bevinden zich het logo en het navigatiemenu. Daaronder is ruimte voor een afbeelding en een welkomsttekst die bezoekers kennis laat maken met de koffiezaak.

Verder bevat het ontwerp een overzicht van het assortiment, waaronder koffie, thee, gebak en lunch. Onderaan is een footer opgenomen.

Dit wireframe diende als uitgangspunt voor de eerste ontwikkeling van de homepage. Tijdens het project is de website verder uitgebreid en aangepast.

### 5.2 Wireframe menupagina

![Diagram of wireframe](../../design/wireframes/wireframe-menu.png)

Het oorspronkelijke wireframe van de menupagina toont de globale indeling van het assortiment van Cozy Brew. Bovenaan is ruimte gereserveerd voor een titel en een afbeelding.

Daaronder bevindt zich een overzicht van de verschillende producten, waaronder koffie, thee en gebak, met de bijbehorende prijzen. Onderaan de pagina is een footer opgenomen.

Dit wireframe vormde het uitgangspunt voor de ontwikkeling van de menupagina. Tijdens de verdere ontwikkeling zijn de vormgeving en presentatie van de producten aangepast en uitgebreid.

## 6. Functionele beschrijving van de pagina's

> In dit hoofdstuk worden de belangrijkste functies van de verschillende pagina’s van de Cozy Brew-website beschreven. Per pagina wordt toegelicht welke informatie beschikbaar is en welke handelingen een bezoeker kan uitvoeren.
>
> De functionele beschrijving vormt een aanvulling op de requirements en gebruikersroutes uit de voorgaande hoofdstukken. Hierbij ligt de nadruk op de werking van de website vanuit het perspectief van de bezoeker.

### 6.1 Homepage

> De homepage is het centrale startpunt van de Cozy Brew-website. Op deze pagina maken bezoekers kennis met de koffiezaak en krijgen zij een eerste indruk van het assortiment en de uitstraling van Cozy Brew.
>
> Via het navigatiemenu kunnen bezoekers naar verschillende onderdelen van de website gaan, waaronder het menu, de contactpagina, informatie over de koffiezaak, reserveringen, werken bij Cozy Brew en de bestelpagina.
>
> De homepage heeft als belangrijkste functie bezoekers te informeren en hen op een eenvoudige en overzichtelijke manier naar de gewenste pagina te begeleiden.

### 6.2 Menupagina

De menupagina geeft bezoekers een overzicht van het assortiment van Cozy Brew. De producten zijn onderverdeeld in verschillende categorieën, waaronder koffie, thee en gebak.

Bij de producten worden de bijbehorende prijzen weergegeven, zodat bezoekers eenvoudig het aanbod kunnen bekijken en vergelijken.

De belangrijkste functie van de pagina is het duidelijk presenteren van het assortiment en de prijzen, zonder dat de bezoekers hiervoor een account hoeven aan te maken of een bestelling hoeven te plaatsen.

### 6.3 Contactpagina

De contactpagina biedt bezoekers de mogelijkheid om contact op te nemen met Cozy Brew. Op deze pagina vinden de bezoekers de contactgegevens van de koffiezaak en kunnen zij een bericht versturen via het contactformulier.

Via het contactformulier kunnen bezoekers hun gegevens en een bericht invullen. Hiermee kunnen zij bijvoorbeeld vragen stellen of opmerkingen doorgeven.

De belangrijkste functie van deze pagina is het toegankelijk maken van de communicatie tussen bezoekers en Cozy Brew.

### 6.4 Over ons

De pagina “Over ons” geeft de bezoekers informatie over Cozy Brew en de achtergrond van de koffiezaak. Op deze pagina maken bezoekers kennis met het concept, de sfeer en de identiteit van Cozy Brew.

De informatie helpt bezoekers om een beter beeld te krijgen van de koffiezaak en wat Cozy Brew bijzonder maakt.

De belangrijkste functie van deze pagina is het informeren van bezoekers en het versterken van de herkenbaarheid en uitstraling van Cozy Brew.

### 6.5 Reserveringspagina

De reserveringspagina biedt bezoekers de mogelijkheid om een reservering bij Cozy Brew aan te vragen. Via het reserveringsformulier kunnen bezoekers de benodigde gegevens invullen, zoals hun naam, contactgegevens, gewenste datum, tijd en het aantal personen.

Het formulier helpt bezoekers om hun reserveringsaanvraag op een overzichtelijke manier door te geven. Hierbij wordt gecontroleerd of de verplichte velden correct zijn ingevuld.

De belangrijkste functie van deze pagina is het eenvoudig en toegankelijk maken van het aanvragen van een reservering bij Cozy Brew.

### 6.6 Werken bij Cozy Brew

De pagina “Werken bij Cozy Brew” informeert bezoekers over de mogelijkheden om bij de koffiezaak te werken. Op deze pagina kunnen geïnteresseerden informatie vinden over werken bij Cozy Brew en eventuele beschikbare vacatures.

De pagina biedt potentiële medewerkers de mogelijkheid om kennis te maken met Cozy Brew als werkgever.

De belangrijkste functie van deze pagina is het informeren en motiveren van bezoekers die geïnteresseerd zijn in een baan bij Cozy Brew.

### 6.7 Bestelpagina en winkelmandje

De bestelpagina biedt bezoekers de mogelijkheid om
producten uit het assortiment van Cozy Brew te
selecteren en aan een winkelmandje toe te voegen.

#### 6.7.1 Koppeling tussen menukaart en bestelpagina

Bezoekers kunnen op twee manieren producten aan
het winkelmandje toevoegen:

- Via de knop "In winkelwagen" op de menukaart.
- Rechtstreeks via de productkeuzelijst op de bestelpagina.

Wanneer een bezoeker een product via de menukaart
toevoegt, toont de website een bevestigingsmelding.

De bezoeker blijft op de menukaart en kan verder
winkelen. Wanneer hetzelfde product opnieuw wordt
toegevoegd, wordt het aantal met één verhoogd.

Bij het openen van de bestelpagina verschijnen
de eerder geselecteerde producten automatisch
in het winkelmandje.

Beide gebruikersroutes kunnen worden gecombineerd
binnen hetzelfde bestelproces.

#### 6.7.2 Beheer van het winkelmandje

Bezoekers kunnen de gewenste producten en aantallen
kiezen. Het winkelmandje toont een overzicht van
de geselecteerde producten, de bijbehorende prijzen
en het totaalbedrag.

Daarnaast kunnen bezoekers de aantallen aanpassen
of producten verwijderen. Het totaalbedrag wordt
hierbij automatisch bijgewerkt.

De inhoud van het winkelmandje wordt tijdelijk
opgeslagen met sessionStorage.

Hierdoor blijven de producten en aantallen binnen
dezelfde browsersessie behouden wanneer de bezoeker
de bestelpagina vernieuwt.

Verwijderde producten verschijnen niet opnieuw
na het vernieuwen van de bestelpagina.

#### 6.7.3 Controleren en bevestigen van de bestelling

Om een bestelling te plaatsen, vullen bezoekers
hun persoonlijke gegevens en de benodigde
bestelgegevens in.

Het formulier controleert of de verplichte gegevens
correct zijn ingevuld voordat de bestelling wordt
bevestigd.

Via de knop "Controleer bestelling" krijgt de
bezoeker een overzicht van de persoonsgegevens,
producten, aantallen en het totaalbedrag.

De bezoeker kan eventuele fouten corrigeren voordat
de bestelling definitief wordt bevestigd.

#### 6.7.4 Afronding en reset

Na het succesvol plaatsen van de bestelling toont
de website een bedankmelding.

Het winkelmandje wordt leeggemaakt, het totaalbedrag
wordt teruggezet naar € 0,00 en het bestelformulier
wordt gereset.

De eerder bestelde producten verschijnen niet opnieuw
wanneer de bestelpagina wordt vernieuwd.

Het bestelformulier is daarna klaar voor een nieuwe
bestelling.

#### 6.7.5 Functioneel resultaat

De belangrijkste functie van deze pagina is het
aanbieden van een duidelijk, samenhangend en
gebruiksvriendelijk bestelproces, waarbij bezoekers
via beide gebruikersroutes hun bestelling kunnen
samenstellen, aanpassen, controleren en bevestigen.

De testen van het bestellen (test 1 tot en met 12) staan in het [testverslag](../testing/testverslag.md).

## 7. Testen en acceptatiecriteria

De acceptatiecriteria staan bij de eisen in hoofdstuk 2. De testen die bij deze eisen horen staan in het [testverslag](../testing/testverslag.md).


## Literatuurlijst

Wikipedia-bijdragers. (2026, mei 27). *MoSCoW-methode*. Opgeroepen op oktober 19, 2026, van Wikipedia: https://nl.wikipedia.org/wiki/MoSCoW-methode
