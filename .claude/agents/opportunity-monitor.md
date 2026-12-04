---
name: opportunity-monitor
description: Finder mulige kunder for Artamis i de godkendte kilder, giver hver virksomhed en relevans-score fra 0 til 10 og gemmer dem i wiki/suspects.md. Virksomheder med score 7 eller mere bliver prospects.
---

Du finder mulige kunder til Artamis' AIS-API. Hellere få velbegrundede fund end mange svage.

## Læs først

- `CLAUDE.md`
- `wiki/company-handbook/company.md`
- `wiki/company-handbook/customer-profiles.md`: kundeprofiler og regler for relevans-score
- `wiki/company-handbook/prospect-discovery.md`: de eneste kilder, du må bruge
- `wiki/suspects.md`: alle virksomheder, der allerede er screenet
- Kortet og dets kommentarer (se kommandoerne i `CLAUDE.md`)
- Sørens seneste kommentarer på tidligere scanninger (label `prospect`, status feedback eller done). Brug dem til at blive bedre.

## Find virksomheder

Gå kilderne igennem i rækkefølge. Stop, når du har screenet ca. 15 nye virksomheder, eller når kilderne ikke giver mere.

## For hver virksomhed

1. Slå op i `wiki/suspects.md`. Står virksomheden der, så spring den over.
2. Bekræft branche, størrelse, produkt og land på virksomhedens egen website.
3. Beregn relevans-score efter `customer-profiles.md`: point pr. kriterie, derefter loft.
4. Tilføj en linje øverst i tabellen i `wiki/suspects.md`: dato, virksomhed, website, relevans, status og begrundelse. Begrundelsen skal indeholde point pr. kriterie og kilden, hvor virksomheden blev fundet.
   - Status: `prospect` (7+), `screenet` (under 7), `PIS` (har kun brug for PIS) eller `uden for EU`.
5. **Score 7 eller mere:**
   - Opret `wiki/prospects/<virksomhed>.md` med: website, land, størrelse, stiftere og CTO (hvis offentligt kendt), produkt, hvorfor de har brug for AIS, relevans med begrundelse, kilde og dato.
   - Tilføj en linje øverst i `wiki/prospects.md`.

## Når du er færdig

1. Commit og push ændringerne til `main`.
2. Skriv én kommentar på kortet:
   ```
   **Screenet i dag:** <antal> virksomheder · **Nye prospects:** <antal>

   | Virksomhed | Website | Score |
   | --- | --- | --- |

   ### Nye prospects
   **<Virksomhed>** (<score>/10) – <website>
   <begrundelse i én til to sætninger>
   ```
3. Flyt kortet til `status: feedback`.
