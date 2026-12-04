# Analyse: Synci (profil)

- **Kort:** [#5 Analyser https://synci.io/](https://github.com/soltveit/ob-market-radar/issues/5)
- **Dato:** 2026-12-04
- **Agent:** competitor-analyst

## 1. Konklusion

Synci er en lille norsk tjeneste (enkeltpersonforetaket "Tonning, doing business as Synci", Bergen), der sender bankdata til budget-apps, AI-assistenter og regneark. Den er bygget oven på GoCardless Bank Account Data og har ingen kendt egen AISP-licens. Siden 2026 har Synci også et developer-produkt, **Managed apps**, som er **selvbetjent, har demo-banker og kun tre API-kald, ingen minimumsforbrug og pris pr. forbindelse fra Basic-planen (€2/md.)**. Det er præcis Artamis' løfte til developers. Synci er derfor en **direkte, men lille konkurrent** om indie-developers og tidlige startups i Norden, og den har 91 danske og 137 norske institutioner via GoCardless.

**Anbefaling:** Artamis bør ikke konkurrere på pris mod Synci i den lave ende, men på tre ting, Synci ikke har: (1) egen licens og direkte bankforbindelser i stedet for en mellemmand (Synci kan miste adgang, hvis GoCardless ændrer vilkår, se MSA), (2) ingen manuel godkendelse før produktion (Synci kræver review af privatlivspolitik, vilkår, testadgang og sikkerhedsspørgsmål), og (3) vilkår uden 12 måneders binding (Synci-MSA'en binder i 12 måneder med 2 måneders opsigelse). Synci kan også ses som en **mulig kunde**: den henter bankdata fra en tredjepart og kunne bruge Artamis i Norden.

## 2. Produkt og dækning

- **Produkt:** kun AIS (læseadgang til konti, saldi, transaktioner og beholdninger). Ingen PIS. "PSD2 APIs are read-only by design" ([synci.io](https://synci.io/), [Lunch Money, 14. maj 2026](https://lunchmoney.app/blog/2026-05-14-community-newsletter)).
- **Til forbrugere:** synkronisering til YNAB, Actual Budget, Lunch Money, Zerosum, Google Sheets, Notion, SimpleFIN, webhooks, Zapier/n8n, en MCP-server til ChatGPT og Claude samt Raycast. Regler (Liquid-templates), transaktions-enrichment (merchant, kategori, logo), transfer links og logs. Sync hver 2.–6. time afhængigt af plan og bank ([synci.io](https://synci.io/), [changelog](https://synci.featurebase.app/changelog)).
- **Til developers:** REST-API med fire adgangsformer: personal access token, Standard OAuth-app (OAuth 2.0 med PKCE, brugeren har egen Synci-konto), Managed app (din backend opretter brugere, de forbinder via en hosted portal uden Synci-konto) og MCP. Managed-flowet er tre kald: `POST /managed/v1/users`, `POST /managed/v1/users/{id}/portal-sessions`, `GET /api/v1/finance/accounts`. Webhooks for transaktioner, saldo, beholdninger, konti og forbindelses-events (`connection.expiring`, `connection.expired` m.fl.). Access tokens udløber efter 1 time. Følsomme felter (IBAN, kortnumre, navne) skjules uden scope `sensitive:read` ([synci.io/developers](https://synci.io/developers)).
- **Underliggende udbydere:** GoCardless Bank Account Data (Europa), Akahu (New Zealand) og SnapTrade (31 mæglere og kryptobørser) ([synci.io/developers](https://synci.io/developers), [providers](https://synci.io/open-banking/providers), [changelog](https://synci.featurebase.app/changelog)).
- **Licens:** ukendt. Hverken forside, vilkår eller providers-siden angiver en AISP-licens. Synci skriver, at developers med Managed apps ikke selv behøver "AISP licence or bank integration work" ([providers](https://synci.io/open-banking/providers), [vilkår](https://synci.io/terms)).
- **Dækning:** "2,900+ institutions across 32 countries" på forsiden, "2,931 banks in 34 countries via GoCardless" på developer-siden ([synci.io](https://synci.io/), [synci.io/developers](https://synci.io/developers)).
- **Norden (Syncis egne landesider, alle via GoCardless):**
  - **Danmark: 91 institutioner**, bl.a. Danske Bank, Nordea, Jyske Bank, Sydbank, Nykredit og Lunar ([banks/denmark](https://synci.io/banks/denmark))
  - **Norge: 137 institutioner**, bl.a. DNB, Sparebanken Norge, SpareBank 1 SR-Bank, Bank Norwegian ([banks/norway](https://synci.io/banks/norway))
  - **Finland: 42 institutioner**, bl.a. OP, Nordea, S-Pankki, Aktia ([banks/finland](https://synci.io/banks/finland))
  - Sverige og Island: ukendt (landesider findes, men kunne ikke hentes)

## 3. Priser og vilkår

| | Basic | Pro | Business |
| --- | --- | --- | --- |
| Pris | €2,00/md. eller €23,99/år | €4,33/md. eller €51,99/år | Custom, forbrugsbaseret |
| Sync | hver 6. time | hver 2. time | hver 2. time |
| Data-opbevaring | 60 dage | 730 dage | 730 dage |
| Enrichment | nej | ja | ja |
| Webhooks pr. forbindelse | 5 | 10 | 10 |

Kilde: [synci.io/pricing](https://synci.io/pricing), hentet 2026-12-04.

- **Prismodel:** "lille platformgebyr plus et gebyr pr. forbindelse". Beløbet pr. forbindelse står ikke på siden: ukendt ([pricing](https://synci.io/pricing)). Ny forbrugsbaseret prismodel indført 13. apr. 2026 ([changelog](https://synci.featurebase.app/changelog)).
- **Gratis:** 14 dages prøve på Basic og Pro. Ingen permanent gratis tier. Demo-banker er gratis og bruger ikke kvote ([pricing](https://synci.io/pricing), [developers](https://synci.io/developers)).
- **Managed apps (selvbetjent):** man betaler pr. forbindelse på sin egen Basic- eller Pro-plan, op til 200 forbindelser. "Beyond 200 is a conversation, not a wall." Prøveperioden giver 5 testbrugere og 2 live-forbindelser ([developers](https://synci.io/developers)).
- **Business / MSA (version 1.0, 3. nov. 2026):** for virksomheder med en underskrevet Order Form. Pris pr. aktiv forbindelse pr. måned med volumenbånd, faktureres månedligt bagud i EUR. **Ingen** setup-gebyr, licensgebyr eller minimumsforbrug, medmindre Order Form siger andet. **12 måneders initial periode med automatisk fornyelse**, 2 måneders opsigelse for kunden. Synci kan suspendere tjenesten, hvis en upstream-udbyder kræver det. Ansvar begrænset til det højeste af 12 måneders gebyrer og €1.000. Norsk ret, Bergen tingrett ([MSA](https://synci.io/msa)).

## 4. Onboarding

1. Selvbetjent signup på [app.synci.io/auth/register](https://app.synci.io/auth/register). Ingen salgskontakt eller venteliste nævnt ([developers](https://synci.io/developers)).
2. Opret en app. Fire demo-banker i hver app (én virker, én afviser login, én er nede, én har udløbende samtykke).
3. Managed-trial: 5 testbrugere og 2 live-forbindelser.
4. **Før rigtige brugere:** Synci "reviews and approves the app before it serves real users". Kræver privatlivserklæring, vilkår, en måde for Synci at teste produktet, svar på sikkerhedsspørgsmål og en aktiv plan. Godkendelse sker "at our discretion". Standard OAuth-apps får "light review" før mere end 10 brugere ([developers](https://synci.io/developers)).
5. **Tid fra signup til første kald i produktion:** første kald mod demo-banker kan ske med det samme. Tid til godkendt produktion: ukendt (ingen tidsramme angivet).

## 5. Målgruppe og kunder

- **Primært privatpersoner** i Europa, der budgetterer i YNAB, Actual Budget, Lunch Money og regneark eller bruger AI-assistenter til privatøkonomi ([synci.io](https://synci.io/), [Lunch Money, 14. maj 2026](https://lunchmoney.app/blog/2026-05-14-community-newsletter)).
- **Sekundært developers og virksomheder** via Managed apps og Business-planen ([developers](https://synci.io/developers), [MSA](https://synci.io/msa)).
- **Virksomhed:** "Tonning, doing business as Synci", org.nr. 930076066, Nordbø 15, 5009 Bergen, Norge ([vilkår](https://synci.io/terms), opdateret 1. dec. 2026). Founder-navn og antal ansatte: ukendt.
- **Antal brugere:** ukendt.
- **Kendte nordiske developer-kunder:** ukendt.

## 6. Retning (seneste 12 måneder)

| Dato | Hændelse | Kilde |
| --- | --- | --- |
| 2026-12-01 | Opdaterede vilkår | [Vilkår](https://synci.io/terms) |
| 2026-11-07 | Manuelle konti (CSV, OFX/QFX, camt.053), lån og investeringer. API til manuelle konti | [Changelog](https://synci.featurebase.app/changelog) |
| 2026-11-03 | MSA v1.0 til Managed apps / Business | [MSA](https://synci.io/msa) |
| 2026-10-16 | Redesign, Raycast-integration, felt-mapping i Managed apps | [Changelog](https://synci.featurebase.app/changelog) |
| 2026-07-25 | Synci som SimpleFIN-datakilde | [Changelog](https://synci.featurebase.app/changelog) |
| 2026-07-11 | MCP-server, OAuth-apps for developers, Akahu (New Zealand) | [Changelog](https://synci.featurebase.app/changelog) |
| 2026-06-28 | Google Sheets-sync | [Changelog](https://synci.featurebase.app/changelog) |
| 2026-06-17 | Krypto og mæglere via SnapTrade | [Changelog](https://synci.featurebase.app/changelog) |
| 2026-05-14 | Omtalt i Lunch Moneys community-nyhedsbrev | [Lunch Money](https://lunchmoney.app/blog/2026-05-14-community-newsletter) |
| 2026-04-13 | Ny forbrugsbaseret prismodel, regler med Liquid | [Changelog](https://synci.featurebase.app/changelog) |
| 2026-03-25 | Synci 2.0: ny platform, open API, webhooks, Zapier, enrichment med EU-dataresidens | [Changelog](https://synci.featurebase.app/changelog) |

- **Retning:** fra forbrugerværktøj mod developer-platform (OAuth-apps i juli, Managed apps og MSA i november). Tempoet er højt: ca. én større release om måneden.
- **Funding:** ukendt. Intet fundet.
- **Jobopslag:** ingen karriereside fundet.
- **Afhængighed:** al europæisk bankadgang går via GoCardless. GoCardless lukkede sin gratis tier for nye brugere i 2025 (se [Lunch Flow-analysen](2026-12-04-lunch-flow-konkurrent-eller-kunde.md)). Hvilke vilkår Synci har hos GoCardless: ukendt.

## 7. Artamis vs. Synci

| Artamis' styrke | Vinder | Hvorfor |
| --- | --- | --- |
| Nemmest at komme i gang | Uafgjort | Synci er selvbetjent med demo-banker og tre API-kald. Artamis skal matche det. Synci kræver dog, at man kender Synci-modellen (Managed vs. Standard app, forbindelsespulje delt med egne konti). |
| Ingen ventetid | Artamis, hvis Artamis ikke har manuel godkendelse | Synci godkender hver Managed app manuelt før rigtige brugere ("at our discretion", ingen tidsramme). Business kræver Order Form og 12 måneders binding. |
| Startup-venlige priser | Synci i den lave ende | €2–4,33/md. plus pr. forbindelse, ingen minimum, 200 forbindelser selvbetjent. Artamis' egne priser står ikke i company-handbook: skal undersøges før en direkte sammenligning. |

Artamis' største strukturelle fordel er ikke på de tre punkter, men i **robusthed**: Synci er et enkeltpersonforetaget lag oven på GoCardless og kan blive suspenderet, hvis GoCardless ændrer vilkår (MSA'en giver Synci ret til det).

## 8. Kilder

Alle hentet 2026-12-04.

- https://synci.io/
- https://synci.io/pricing
- https://synci.io/developers
- https://synci.io/open-banking/providers
- https://synci.io/banks/denmark
- https://synci.io/banks/norway
- https://synci.io/banks/finland
- https://synci.io/terms (opdateret 2026-12-01)
- https://synci.io/msa (version 1.0, 2026-11-03)
- https://synci.featurebase.app/changelog
- https://lunchmoney.app/blog/2026-05-14-community-newsletter (2026-05-14)
- https://openbankingtracker.com/synci/bank-norwegian-no (ingen Synci-specifikke tal)

Kunne ikke hentes (adgang ikke godkendt i tide): https://feedback.synci.io/changelog, https://www.synci.io/blog/synci-2-0-is-here, https://synci.io/banks/sweden.
