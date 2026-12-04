# Kundeprofiler og relevans-score

`opportunity-monitor` bruger denne fil til at vurdere mulige kunder. Hver virksomhed får en relevans-score fra 0 til 10. Ved en score på 7 eller mere er den en prospect.

## Den ideelle kunde

En startup med færre end 10 ansatte, der selv bygger et finansielt produkt og har brug for kontodata (AIS) fra brugernes banker fra starten. Den tekniske stifter eller CTO'en vælger leverandør og vil hurtigt i gang uden salgsmøder og lange kontrakter.

## Brancher

- Regnskab og bogføring
- Privatøkonomi og budget-apps
- Lån og kreditvurdering
- ERP og fakturering
- Proptech
- Andre fintechs, der har brug for bankdata

## Typisk køber

Teknisk stifter eller CTO.

## Relevans-score (0–10)

Læg point sammen fra de fem kriterier, og brug derefter loftet under dem.

| Kriterie | Point | Sådan gives point |
| --- | --- | --- |
| Behov for kontodata (AIS) | 0–3 | 3: bankdata er kernen i produktet. 2: tydeligt behov for en vigtig funktion. 1: muligt behov. 0: intet behov. |
| Branche | 0–2 | 2: en af brancherne ovenfor. 1: tilstødende branche. 0: uden for fintech. |
| Størrelse | 0–2 | 2: under 10 ansatte. 1: 10–50 ansatte. 0: over 50 ansatte. |
| Bygger selv og vil hurtigt i gang | 0–2 | 2: eget udviklingsteam, tidlig fase, tegn på at de bygger nu (f.eks. jobopslag eller beta). 1: delvist. 0: køber færdige løsninger. |
| Marked | 0–1 | 1: base eller kunder i EU (Danmark og Norden tæller ikke højere end resten af EU). 0: uden for EU. |

### Loft over scoren

- **Uden for EU:** højst 3, uanset point.
- **Store banker og enterprise med lange indkøbsforløb:** højst 3.
- **Har kun brug for betalinger (PIS) og ikke kontodata:** højst 3. Artamis har ikke PIS på hylden næste år. Sæt status `PIS`, så virksomheden kan genbesøges, hvis det ændrer sig.

## Kendetegn

**Gode kunder**

- Bygger selv produktet med eget udviklingsteam.
- Har brug for bankdata fra starten.
- Vil hurtigt i gang og har ikke tid til lange onboarding-forløb.

**Dårlige kunder**

- Store banker og enterprise med lange indkøbsforløb.
- Har kun brug for betalinger (PIS) og ikke kontodata.
- Virksomheder uden for EU.

## Begrundelse

Skriv altid en kort begrundelse sammen med scoren: point pr. kriterie og eventuelt loft, f.eks. `AIS 3, branche 2, størrelse 2, bygger 2, marked 1 = 10`.
