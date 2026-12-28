# Audit week 16: prestaties en toegankelijkheid (#112)

## Deel A: nulmeting

**Doel:** vastleggen hoe de website presteert vóór de verbeteringen, zodat we later kunnen vergelijken.

### Meetomstandigheden

| Onderdeel | Waarde |
|---|---|
| Datum | 28-12-2026 |
| Projectversie | `main`, commit `97e1b10` |
| Pagina's | `index.html` en `bestelling.html` |
| Browser | Chrome 159, incognitovenster |
| Lighthouse | modus Navigation, apparaat Mobile |
| Server | Live Server op de eigen computer (`127.0.0.1:5500`) |

**Stappen:** pagina openen in een incognitovenster, DevTools openen, Lighthouse kiezen met Performance, Accessibility en Best Practices, en één keer meten per pagina.

### Resultaten

| Waarde | Streefwaarde | index.html | bestelling.html |
|---|---|---|---|
| Performance | ≥ 90 | 69 | 71 |
| Accessibility | ≥ 90 | 100 | 100 |
| Best Practices | ≥ 90 | 96 | 96 |
| First Contentful Paint | ≤ 1,8 s | 1,5 s | 1,4 s |
| Largest Contentful Paint | ≤ 2,5 s | **49,9 s** | **4,7 s** |
| Total Blocking Time | ≤ 200 ms | 0 ms | 0 ms |
| Cumulative Layout Shift | ≤ 0,1 | **0,143** | **0,23** |

**Bewijs:** [nulmeting index.html](nulmeting-index-mobiel.png) en [nulmeting bestelling.html](nulmeting-bestelling-mobiel.png).

### Conclusie
- **Laden (LCP):** de waarschijnlijke oorzaak op `index.html` is de bannerfoto `cozybrew-coffeetruck.png`. Die is 3,1 MB en 1024 × 1536 pixels, veel groter dan nodig op een telefoon. Alle afbeeldingen op deze pagina zijn samen 10,5 MB.
- **Verspringen (CLS):** de afbeeldingen hebben geen `width` en `height`. De browser weet de hoogte daardoor pas na het downloaden, waarna de knoppen eronder verschuiven.
- **Toegankelijkheid:** de score is 100, maar Lighthouse controleert vooral of iets aanwezig is en niet of het zinvol is. Daarom volgt in deel B een handmatige controle.
- De eerste twee punten worden opgelost in #115. Daarna meten we opnieuw met dezelfde instellingen.