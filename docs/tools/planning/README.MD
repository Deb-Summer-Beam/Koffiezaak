# Planningsoverzicht uit git

Dit script maakt uit de git-geschiedenis een overzicht per projectweek: hoeveel commits iedereen heeft gemaakt en welke pull requests zijn gemerged. Het resultaat staat in [planning-overzicht.md](planning-overzicht.md).

## Gebruik

Voer dit uit vanuit de hoofdmap van de repository:

```powershell
git fetch
powershell -NoProfile -ExecutionPolicy Bypass -File docs/tools/planning/planning.ps1
```

| Optie | Betekenis | Standaard |
|---|---|---|
| `-Start` | maandag van projectweek 1 | `2026-08-31` |
| `-Branch` | branch die wordt gelezen | `origin/main` |
| `-Output` | bestand waarin het resultaat komt | `docs/tools/planning/planning-overzicht.md` |

Een auteur die niet in de namenlijst van het script staat, krijgt "(onbekend)" achter de naam.

## Beperkingen

- Het aantal commits zegt niet hoeveel werk iemand heeft gedaan. Overleg, ontwerp en reviews staan er niet in.
- Alleen werk dat in `main` staat, telt mee.
- Bij een pull request staat wie hem heeft gemerged, niet wie hem heeft gemaakt.
- Vakantieweken tellen mee als projectweek. Na de kerstvakantie loopt de nummering daardoor niet meer gelijk met Brightspace.