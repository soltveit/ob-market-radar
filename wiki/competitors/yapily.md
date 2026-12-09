# Yapily

- **Website:** https://www.yapily.com
- **Hovedkontor:** London, UK
- **Stifter og CEO:** Stefano Vaccino
- **Sidst opdateret:** 2026-12-09

## Produkt

Open banking-infrastruktur med kontodata (AIS), betalinger (PIS) inkl. VRP og cVRP samt kontoverifikation. Forbinder til over 2.000 banker i 19 europæiske lande. Fokuserer i 2026 især på betalinger, PSP'er, lån og verifikation.

## Priser

Ingen offentlig prisliste. Pricing-siden siger "Tailored pricing for every business" og "No hidden fees", og alle knapper fører til kontakt med salg ([yapily.com/pricing](https://www.yapily.com/pricing), set 2026-12-09). Metabeskrivelsen siger "You can even get started for free!", men uden at forklare hvad det dækker.

- G2 angiver ingen gratis prøveperiode og at prisen forhandles med Yapily ([G2](https://g2.com/products/yapily/pricing), december 2026).
- Finexer (konkurrent, ikke neutral) beskriver modellen som grundbeløb plus forbrugsbaseret betaling, og produktionspris kun via salgsdialog ([Finexer](https://blog.finexer.com/open-banking-sandbox/), 2026-06-20).
- Konkrete beløb: ukendt.

## Onboarding

- **Sandbox:** selvbetjent. Man opretter en konto i Yapily Console og kan straks bruge "preconfigured sandboxes" uden registrering eller bankspecifik opsætning ([docs.yapily.com](https://docs.yapily.com/resources/sandbox/overview), set 2026-12-09; [Finexer](https://blog.finexer.com/open-banking-sandbox/), 2026-06-20).
- **Produktion:** kræver salgsdialog og aftale (samme kilder). Tid fra signup til live: ukendt.
- **Uden egen licens:** uregulerede virksomheder kan bruge "Yapily Connect" (delegeret registrering under Yapilys licens) ([docs.yapily.com](https://docs.yapily.com/institution-configurations/index.md), set 2026-12-09).
- **Med egen licens:** man skal selv uploade eIDAS-certifikater (QWAC og QSEAL) og registrere hver bank i Console. For BankData-banker skal man først udfylde BankDatas egen formular ([BankData-side](https://docs.yapily.com/institution-configurations/nordics/BankData.md), set 2026-12-09).

## Nordisk dækning

Coverage-siden nævner Danmark, Sverige, Norge, Finland og Island (17 lande navngivet, selvom siden siger 19). Ca. 2.000 banker i alt, flest i UK og Tyskland. Ingen opdeling pr. land eller pr. AIS/PIS ([yapily.com/coverage](https://www.yapily.com/coverage/), set 2026-12-09).

Fundet i Yapilys dokumentation (set 2026-12-09), AIS = konti og transaktioner:

| Land | Banker | AIS | PIS | Kilde |
| --- | --- | --- | --- | --- |
| Danmark | Danske Bank | Ja | Ja | [docs](https://docs.yapily.com/institution-configurations/nordics/Danske-Bank-Denmark.md) |
| Danmark | BEC-gruppen (22 banker, bl.a. Nykredit, Arbejdernes Landsbank, Vestjysk, Spar Nord, Merkur, Lægernes, Coop) | Ja | Ja | [docs](https://docs.yapily.com/institution-configurations/nordics/BEC) |
| Danmark | BankData (8 banker: Jyske, Sydbank, Ringkjøbing Landbobank, Sparekassen Sjælland-Fyn, Skjern, Djurslands, Kreditbanken, Nordfyns) | Ja, inkl. saldi | Ja (enkelt og planlagt) | [docs](https://docs.yapily.com/institution-configurations/nordics/BankData.md) |
| Norge | DNB | Ja (restricted) | Delvist, ingen internationale | [docs](https://docs.yapily.com/institution-configurations/nordics/DNB.md) |
| Norge | Danske Bank | skal undersøges | skal undersøges | [docs](https://docs.yapily.com/institution-configurations/nordics/Danske-Bank-Norway.md) |
| Sverige | Danske Bank | skal undersøges | skal undersøges | [docs](https://docs.yapily.com/institution-configurations/nordics/Danske-Bank-Sweden.md) |
| Finland | Danske Bank | skal undersøges | skal undersøges | [docs](https://docs.yapily.com/institution-configurations/finland/Danske-Bank-Finland.md) |
| Island | ukendt | ukendt | ukendt | coverage-siden |

Ikke fundet i dokumentationen: Nordea, SEB, Swedbank, Handelsbanken (SE), OP, Lunar og islandske banker. Skal undersøges i Yapily Console.

## Sammenlignet med Artamis

- **Nemt at komme i gang:** delvist. Sandbox er selvbetjent og straks tilgængelig. Rigtige banker kræver enten Yapily Connect eller egne eIDAS-certifikater og registrering pr. bank.
- **Ingen ventetid:** nej. Produktion kræver salgsdialog og aftale. Openbankingcompare beskriver Yapily som "Popular with enterprise clients" ([openbankingcompare.com](https://www.openbankingcompare.com/providers/yapily), 2026).
- **Startup-priser:** nej, ingen offentlig pris og ingen gratis prøveperiode ifølge G2. Grundbeløb plus forbrug ifølge Finexer.
- **Norden:** god dækning i Danmark (Danske Bank, BEC og BankData). Svag eller uklar i resten af Norden: kun DNB og Danske Bank fundet.

## Nyheder

| Dato | Nyhed | Kilde |
| --- | --- | --- |
| 2026-10 | CEO siger, at Yapily vil blive på sidelinjen i konsolideringen af markedet. Yapily har tjent penge siden 2025 | [tech.eu](https://tech.eu/2026/10/02/we-prefer-to-remain-on-the-sidelines-says-yapily-boss-amid-open-banking-consolidation/) |
| 2026-09 | Partnerskab med Mifundo om kreditvurdering på tværs af landegrænser | [FF News](https://ffnews.com/companies/yapily) |
| 2026-07 | Leverer kontoverifikation til Google Cloud-kunder i 11 europæiske markeder | [Open Banking Expo](https://www.openbankingexpo.com/news/yapily-provides-bank-account-verification-to-google-cloud-customers-in-europe/) |

### finAPI-opkøbet

- **2022-05-09:** Yapily annoncerer aftale om at købe finAPI fra SCHUFA ([TechCrunch](https://techcrunch.com/2022/05/09/yapily-to-acquire-finapi-in-open-banking-consolidation-move/), [Yapily](https://yapily.com/blog/agrees-to-acquire-finapi)).
- **2023-01-31:** Fristen for myndighedsgodkendelse udløber uden godkendelse, og handlen falder. SCHUFA søger derefter en ny køber ([FinTech Futures](https://www.fintechfutures.com/m-a/open-finance-fintech-fabrick-to-acquire-finapi-from-germany-s-schufa), dato for artiklen ukendt). Hvorfor godkendelsen ikke kom: skal undersøges.
- **2025-06-18:** Fabrick gennemfører købet af 75 % af finAPI fra SCHUFA. De to stiftere beholder 25 % ([finAPI](https://www.finapi.io/en/fabrick-acquires-finapi/), [The Paypers](https://thepaypers.com/fintech/news/fabrick-to-acquire-finapi-from-schufa-and-enter-german-market)).

Status: Yapily ejer ikke finAPI.

## Kilder

- https://www.yapily.com/blog/what-are-the-best-open-banking-providers-for-psps/
- https://docs.yapily.com/resources/changelog.md
- https://www.yapily.com/pricing
- https://www.yapily.com/coverage/
- https://docs.yapily.com/resources/sandbox/overview
- https://blog.finexer.com/open-banking-sandbox/
- https://g2.com/products/yapily/pricing
- https://www.openbankingcompare.com/providers/yapily
- https://www.finapi.io/en/fabrick-acquires-finapi/
- https://www.fintechfutures.com/m-a/open-finance-fintech-fabrick-to-acquire-finapi-from-germany-s-schufa
