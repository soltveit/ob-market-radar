# Analyse: Lunch Flow (konkurrent eller kunde?)

- **Kort:** [#4 Analyser https://www.lunchflow.app/](https://github.com/soltveit/ob-market-radar/issues/4)
- **Dato:** 2026-12-04
- **Agent:** competitor-analyst

## 1. Konklusion

Lunch Flow er først og fremmest en **mulig kunde**, ikke en direkte konkurrent. Det er en lille, founder-drevet britisk tjeneste (Amr Awad), der sender bankdata til budget-apps som Lunch Money, YNAB, Actual Budget og Google Sheets. Den har ingen kendt egen AISP-licens og henter bankdata fra andre aggregatorer: GoCardless i UK og EU, MX og Finicity i USA, SnapTrade, Pluggy og Akahu. Den har også et Platform API til developers, som ligner Artamis' produkt, men nye developer-apps er sat på pause, og prisen er "Custom" bag en venteliste.

**Anbefaling:** Behandl Lunch Flow som prospect. Lunch Flow er afhængig af GoCardless i Europa, og GoCardless lukkede sin gratis tier for nye brugere i 2025 (ifølge Lunch Flows egen changelog). Artamis kan tilbyde en nordisk og europæisk rute til Lunch Flows "best aggregator in each region"-model. Hold samtidig øje med Platform API'et: åbner det igen med offentlige priser, bliver Lunch Flow en konkurrent om indie-developers.

## 2. Produkt og dækning

- **Produkt:** Kun AIS (læseadgang til konti, saldi, transaktioner og investeringsbeholdninger). Ingen PIS ("cannot move money") ([lunchflow.app](https://www.lunchflow.app/), [Open Banking Tracker](https://openbankingtracker.com/api-aggregators/lunchflow)).
- **To produkter:**
  - **Til forbrugere:** synkroniserer dagligt bankdata til Lunch Money, YNAB, Actual Budget, Google Sheets, Sure, SimpleFIN Bridge, CSV/OFX og en MCP-server til AI-assistenter som Claude og ChatGPT ([lunchflow.app](https://www.lunchflow.app/), [changelog](https://www.lunchflow.app/changelog)).
  - **Platform API til developers:** REST-API med OAuth connect-flow (`POST /v1/users`, `GET /v1/accounts`, transaktioner, saldo, holdings). Ét normaliseret skema på tværs af underliggende udbydere ([API-dokumentation](https://www.lunchflow.app/docs/api/platform-api-overview)).
- **Underliggende udbydere:** GoCardless, SnapTrade, MX, Finicity og Pluggy ([API-dokumentation](https://www.lunchflow.app/docs/api/platform-api-overview)). Forsiden nævner også Akahu (New Zealand), og changelog nævner Finverse ([lunchflow.app](https://www.lunchflow.app/), [Featurebase changelog](https://lunchflow.featurebase.app/changelog)). Get started-guiden angiver GoCardless for "UK & EU" ([docs](https://www.lunchflow.app/docs/guides/get-started/welcome)).
- **Licens:** ukendt. Hverken forsiden, vilkår, privatlivspolitik eller Open Banking Tracker angiver en licens eller juridisk enhed. Open Banking Tracker skriver, at forbindelserne går "through other aggregators".
- **Dækning ifølge Lunch Flow:** "25,000+ banks, brokerages, and credit unions across 40+ countries" ([coverage](https://www.lunchflow.app/coverage)). Forsiden siger 30+ lande.
- **Dækning ifølge Open Banking Tracker:** 2.400+ institutioner i 52 lande. **Danmark 67, Sverige 35, Norge 110.** Finland: ukendt (ikke i top 12). Island: ukendt ([Open Banking Tracker](https://openbankingtracker.com/api-aggregators/lunchflow)). Danske eksempler: Spar Nord, Danske Bank Business, Nordfyns Bank, Møns Bank ([Open Banking Tracker](https://openbankingtracker.com/lunchflow/spar-nord-bank)). Hvilken udbyder der dækker de nordiske banker: ukendt, men sandsynligvis GoCardless, da det er den eneste nævnte EU-udbyder. Skal bekræftes.

## 3. Priser og vilkår

- **Forbrugere:** $34,99 pr. år (svarer til $2,92 pr. måned, "-47 %" mod månedlig betaling). 2 bankforbindelser inkluderet, $10 pr. ekstra forbindelse. Ubegrænsede destinationer. 7 dages gratis prøve. Betaling i GBP, USD eller EUR ([lunchflow.app](https://www.lunchflow.app/#pricing)). Månedspris ved månedlig betaling: ukendt.
- **Developers og teams:** "Custom". Ingen offentlige priser. Modellen er enten "pay per usage" eller at slutbrugeren selv betaler abonnementet via et checkout-flow ([lunchflow.app](https://www.lunchflow.app/), [API-dokumentation](https://www.lunchflow.app/docs/api/platform-api-overview)). Changelog fra 12. aug. 2026 nævner valgfrie forbindelsesgebyrer til slutbrugere og affiliate-indtjening ([Featurebase changelog](https://lunchflow.featurebase.app/changelog)).
- **Gratis tier:** nej, kun 7 dages prøve.
- **Minimumsforpligtelser og kontrakt:** ukendt.

## 4. Onboarding

- **Forbrugere:** signup, vælg bank, log ind i bankens eget login, vælg destination. Lunch Flow lover "syncing your bank transactions in under 5 minutes" ([docs](https://www.lunchflow.app/docs/guides/get-started/welcome)).
- **Developers:** **lukket.** "New Platform apps are paused for now while we focus on our existing customers." Man kan skrive sig på en venteliste (4 trin, under 1 minut) og angive, hvor ens brugere er. Der er ingen dato for genåbning ([developers/join](https://www.lunchflow.app/developers/join), [API-dokumentation](https://www.lunchflow.app/docs/api/platform-api-overview)).
- **For eksisterende apps:** `client_id` og `client_secret` fra Developer Dashboard, redirect-URI, OAuth-flow. Access tokens udløber efter 1 time ([API-dokumentation](https://www.lunchflow.app/docs/api/platform-api-overview)).
- **Sandbox:** ukendt (ikke nævnt i dokumentationen).
- **Tid fra signup til første kald i produktion (developer):** ikke muligt i dag.

## 5. Målgruppe og kunder

- **Primært privatpersoner**, der budgetterer i Lunch Money, YNAB, Actual Budget eller regneark og har banker, som Plaid ikke dækker. Lunch Flow startede som en companion-app til Lunch Money for brugere i UK og Europa ([Lunch Money, 20. aug. 2026](https://lunchmoney.app/blog/2026-08-20-community-newsletter)).
- **Sekundært developers og fintech-teams** via Platform API'et (pt. lukket for nye).
- **Brugere:** "over a thousand users in 40+ countries" og "3,000+ users" står begge på samme side ([story](https://www.lunchflow.app/story)). Over 35 % af brugerne er uden for UK og Europa ([Lunch Money, 20. aug. 2026](https://lunchmoney.app/blog/2026-08-20-community-newsletter)).
- **Kendte nordiske kunder:** ukendt.
- **Virksomhed:** founder Amr Awad, staff engineer i fintech, bosat i UK. Open Banking Tracker angiver UK som hovedkontor. Juridisk enhed og stiftelsesår: ukendt ([story](https://www.lunchflow.app/story), [Open Banking Tracker](https://openbankingtracker.com/api-aggregators/lunchflow)).

## 6. Retning (seneste 12 måneder)

| Dato | Hændelse | Kilde |
| --- | --- | --- |
| 2026-08-20 | Lunch Money omtaler Lunch Flow i sit community-nyhedsbrev; Platform API bygget til bredere integrationer | [Lunch Money](https://lunchmoney.app/blog/2026-08-20-community-newsletter) |
| 2026-08-12 | Platform API, SimpleFIN Bridge, institution notes, nyt site og docs | [Changelog](https://www.lunchflow.app/changelog) |
| 2026-04-06 | Integrations Directory, remote MCP-server med scoped adgang, API-nøgler pr. konto. En operations manager er ansat | [Featurebase changelog](https://lunchflow.featurebase.app/changelog) |
| 2025-12-20 | SnapTrade (mæglere globalt, beta) og YNAB-integration | [Changelog](https://www.lunchflow.app/changelog) |
| 2025-12-06 | Pending transactions i API'et, investeringsdata, forslag til nye årsplaner | [Changelog](https://www.lunchflow.app/changelog) |
| Ukendt (2026) | Nye Platform-apps sat på pause, venteliste åbnet | [developers/join](https://www.lunchflow.app/developers/join) |

- **Funding:** ukendt. Intet fundet.
- **Jobopslag:** ingen karriereside fundet.
- **Baggrund:** I changelog fra 28. sep. 2025 skriver Lunch Flow, at "GoCardless stopped offering its free tier to new users" ([Featurebase changelog](https://lunchflow.featurebase.app/changelog/actual-budget-support-and-new-website-pages-dart)). Det viser, at Lunch Flow er udsat for GoCardless' prisændringer i Europa.

Retningen er bredere dækning (USA, mæglere, New Zealand), flere destinationer og AI (MCP). Intet tyder på et særligt fokus på Norden.

## 7. Artamis vs. Lunch Flow

| Artamis' styrke | Vinder | Hvorfor |
| --- | --- | --- |
| Nemmest at komme i gang | Artamis | Lunch Flows Platform API er lukket for nye developers. Ingen sandbox nævnt. For forbrugere er Lunch Flow nem (under 5 minutter), men det er ikke Artamis' marked |
| Ingen ventetid | Artamis | Developers kan kun skrive sig på en venteliste uden dato |
| Startup-venlige priser | Artamis (foreløbig) | Developer-prisen er "Custom" uden tal. Forbrugerprisen er lav ($34,99/år), og modellen "slutbrugeren betaler" kan blive attraktiv for indie-developers, hvis API'et åbner igen |

**Hvor Lunch Flow er stærkere:** global dækning via mange aggregatorer (USA, Canada, Brasilien, New Zealand), investeringsdata, færdige integrationer til budget-apps og en MCP-server til AI-assistenter. Det er ikke Artamis' kernemarked.

## 8. Konkurrent eller kunde?

| Spørgsmål | Svar |
| --- | --- |
| Har Lunch Flow egen bankadgang (licens)? | Ukendt, intet tyder på det. Data går via andre aggregatorer |
| Køber Lunch Flow AIS hos andre? | Ja, bl.a. GoCardless i UK og EU |
| Sælger Lunch Flow AIS til developers? | Ja, men lukket for nye kunder |
| Passer Lunch Flow til Artamis' kundeprofil? | Ja: en lille fintech, der bygger en app til privatøkonomi og har brug for bankdata i EU og Norden |

**Svar:** Primært mulig kunde. Sekundært en lille, indirekte konkurrent, hvis Platform API'et genåbner. Næste skridt: lad `opportunity-monitor` screene Lunch Flow og vurdere, om Artamis kan blive Lunch Flows udbyder i Norden og EU.

## 9. Usikkerheder

- Hvilken udbyder Lunch Flow bruger til danske, svenske og norske banker er ikke bekræftet.
- Antal brugere: to forskellige tal på samme side (1.000+ og 3.000+).
- Juridisk enhed, licens og funding er ikke offentliggjort.
- Open Banking Tracker ligger ikke på listen i `competitor-sources.md`, men blev også brugt i Salt Edge-analysen. Tallene for Danmark, Sverige og Norge bør tjekkes i Lunch Flows egen søgning på [coverage](https://www.lunchflow.app/coverage), som ikke kunne læses automatisk.

## 10. Kilder

Alle hentet 2026-12-04.

- https://www.lunchflow.app/
- https://www.lunchflow.app/#pricing
- https://www.lunchflow.app/coverage
- https://www.lunchflow.app/story
- https://www.lunchflow.app/changelog
- https://www.lunchflow.app/developers/join
- https://www.lunchflow.app/docs/api/platform-api-overview
- https://www.lunchflow.app/docs/guides/get-started/welcome
- https://www.lunchflow.app/gocardless-alternative
- https://www.lunchflow.app/terms
- https://www.lunchflow.app/privacy
- https://lunchflow.featurebase.app/changelog
- https://lunchflow.featurebase.app/changelog/actual-budget-support-and-new-website-pages-dart
- https://lunchmoney.app/blog/2026-08-20-community-newsletter
- https://openbankingtracker.com/api-aggregators/lunchflow
- https://openbankingtracker.com/lunchflow/spar-nord-bank
