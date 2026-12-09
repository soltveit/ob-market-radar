# Analyse: GoCardless Bank Account Data (tidl. Nordigen): konkurrent?

- **Kort:** [#12 Ny konkurrent: GoCardless Bank Account Data (tidl. Nordigen)?](https://github.com/soltveit/ob-market-radar/issues/12)
- **Dato:** 2026-12-09
- **Agent:** competitor-analyst

## 1. Konklusion

GoCardless Bank Account Data er **ikke længere en aktiv konkurrent om nye kunder**. Produktet har ikke taget imod nye kunder siden juli 2025. Eksisterende kunder kører videre, men der er ingen offentlig slutdato. GoCardless er nu en del af Mollie (handlen blev annonceret 2025-12-12 og var gennemført 2026-09-01). Mollie og GoCardless satser på betalinger (Pay by Bank, VRP), ikke på at sælge kontodata til developers.

**Det betyder for Artamis:** Nordigens gratis AIS-API var tidligere det nemmeste og billigste valg i Europa. Nu er det lukket, og den position står tom. Tredjepartskilder anbefaler i dag Enable Banking som den tætteste selvbetjente afløser. Kunderne på GoCardless er et marked, Artamis kan vinde, f.eks. Synci, Lunch Flow, NoCFO (tidligere) og brugere af Actual Budget. De ved, at de skal skifte, men kender ikke datoen.

**Anbefaling:**
1. Opret ikke GoCardless som almindelig konkurrent. Den er registreret i wiki med status "lukket for nye kunder", så `competitor-monitor` holder øje med slutdato og eventuel genåbning.
2. Gå efter migrationen. Lav en "GoCardless / Nordigen-alternativ"-side og en migrationsguide til Norden, der fremhæver selvbetjent signup og ingen KYB-ventetid. Det er netop der, Enable Banking er svagest. Kort [#21](https://github.com/soltveit/ob-market-radar/issues/21) er oprettet i Backlog til at finde kunder på GoCardless.

## 2. Produkt og dækning

- **Produkt:** AIS-API (konti, saldi, transaktioner, kontooplysninger) via PSD2. Det stammer fra Nordigen, som GoCardless købte i 2022 ([gocardless.com/bank-account-data](https://gocardless.com/bank-account-data), hentet 2026-12-08; [openbankingtracker.com, best providers 2026](https://www.openbankingtracker.com/blog/best-open-banking-api-providers-developers-2026), opdateret 2026-12-04).
- **Status:** lukket for nye kunder fra juli 2025. "From July 2025 onwards, GoCardless has stopped accepting new Bank Account Data accounts", og eksisterende brugere "should continue to work" ([Actual Budget docs](https://actualbudget.org/docs/advanced/bank-sync/gocardless/), hentet 2026-12-09). GoCardless har en officiel side om det på https://bankaccountdata.gocardless.com/new-signups-disabled, men den kunne ikke hentes (robots). Open Banking Tracker skriver "closed to new signups and being wound down" ([Free & Indie Open Banking APIs](https://www.openbankingtracker.com/guides/free-open-banking-apis), gennemgået 2026-06-08).
- **Eksisterende kunder:** ifølge en bruger på Actual Budgets GitHub kunne en eksisterende kunde ikke tilføje en ny bankkonto til sit login. Support skrev, at "the service is no longer being offered" ([actualbudget/actual#5505](https://github.com/actualbudget/actual/issues/5505), gemt kopi 2026-09-27). Det er ikke bekræftet af GoCardless.
- **Slutdato for eksisterende kunder:** ukendt. Ingen kilde nævner en dato.
- **Driften kører stadig:** statussiden viser aktive hændelser pr. december 2026, bl.a. vedligehold på "Nordea Business Norway" og nedbrud hos Libra Bank siden 2026-12-05. Oppetid for Danmark, Finland, Island, Norge og Sverige er 99,94 % ([status.accountdata.gocardless.com](https://status.accountdata.gocardless.com/), hentet 2026-12-09).
- **Lande:** alle EØS-lande under PSD2 plus UK ([synci.io/open-banking/providers/gocardless](https://synci.io/open-banking/providers/gocardless), verificeret 2026-09-25). Open Banking Tracker angiver GoCardless til 54 lande og 2.229 institutioner ([gocardless vs nordigen](https://openbankingtracker.com/api-aggregators/gocardless/vs/nordigen), gemt kopi 2026-10-30).
- **Norden:** Synci, som kører på GoCardless, angiver 2.931 banker i 34 lande. Heraf er der 91 i Danmark, 137 i Norge og 42 i Finland (se [Synci-analysen](2026-12-04-synci-profil.md)). Sverige og Island: ukendt.
- **Begrænsninger:** banker kan begrænse til 4 kald pr. dag pr. konto ([Synci](https://synci.io/open-banking/providers/gocardless)). Samtykke gælder i 90 dage ([own-dashboard#64](https://github.com/lukaskourilcz/own-dashboard/issues/64), 2026-09-16).
- **PIS:** ikke i Bank Account Data. GoCardless sælger PIS separat som Pay by Bank i 38 lande ([fintech.global, 2026-09-01](https://fintech.global/2026/09/01/mollie-completes-gocardless-acquisition-to-expand-payments-offering/)).
- **Andet:** GoCardless bruger open banking-data internt, bl.a. til "Account Verification (Early Access)", der bekræfter kontoejerskab via bankens app ([Rewind 2026](https://gocardless.com/blog/rewind-2026-enterprise), redigeret dec. 2026). Det er et tillæg til betalinger, ikke et data-API til developers.

## 3. Priser og vilkår

- **Historisk:** gratis AIS-tier med op til 50 bankforbindelser pr. måned og op til 4 synkroniseringer pr. bank pr. dag ([Actual Budget docs](https://actualbudget.org/docs/advanced/bank-sync/gocardless/)). Betalt premium og avanceret data ([Open Banking Tracker](https://openbankingtracker.com/api-aggregators/gocardless/vs/nordigen)).
- **Gratis tier lukket:** Lunch Flow skrev 2025-09-28, at "GoCardless stopped offering its free tier to new users" (se [Lunch Flow-analysen](2026-12-04-lunch-flow-konkurrent-eller-kunde.md)).
- **Pris i dag:** ingen offentlig pris for Bank Account Data. Produktsiden nævner ingen priser ([gocardless.com/bank-account-data](https://gocardless.com/bank-account-data)). G2's prisside har ingen planer (hentet 2026-12-07).
- **Minimumsforpligtelser og kontrakt for eksisterende kunder:** ukendt.

## 4. Onboarding

Det er ikke muligt for nye kunder. Den tidligere selvbetjente signup er lukket ([Actual Budget docs](https://actualbudget.org/docs/advanced/bank-sync/gocardless/), [openbankingtracker.com](https://www.openbankingtracker.com/blog/best-open-banking-api-providers-developers-2026)). GoCardless' generelle "Sign up" på produktsiden fører til betalingskontoen (manage.gocardless.com), og om den giver AIS-adgang, er ukendt. Desuden er nordigen.com nu en landingsside med "Request a live demo" for en kategoriseringsmotor. Hvem der driver den, er ukendt ([nordigen.com](https://nordigen.com), gemt kopi).

## 5. Målgruppe og kunder

- **Tidligere:** developers, indie-builders, budget-apps og fintech-startups i Europa. Det er præcis Artamis' målgruppe.
- **I dag (GoCardless/Mollie):** forretninger og platforme, der tager imod betalinger. 35.000+ virksomheder har brugt GoCardless til open banking-betalinger ([Rewind 2026](https://gocardless.com/blog/rewind-2026-enterprise)).
- **Kendte (tidligere eller nuværende) brugere af Bank Account Data i Norden og blandt vores registrerede virksomheder:**
  - Synci (NO) bruger det til al europæisk bankdata ([Synci-analysen](2026-12-04-synci-profil.md))
  - Lunch Flow (UK) bruger det i UK og EU ([Lunch Flow-analysen](2026-12-04-lunch-flow-konkurrent-eller-kunde.md))
  - NoCFO (FI) valgte tidligere Nordigen ([wiki/prospects/nocfo.md](../../wiki/prospects/nocfo.md))
  - Actual Budget (open source, global) understøtter det, og brugerne foreslår Enable Banking som afløser ([actualbudget/actual#5505](https://github.com/actualbudget/actual/issues/5505))

## 6. Retning (seneste 12 måneder)

| Dato | Hændelse | Kilde |
| --- | --- | --- |
| 2025-12-12 | Mollie annoncerer opkøb af GoCardless (ca. $1,1 mia. ifølge FT). Begrundelsen er betalinger, og AIS nævnes ikke | [fintech.global](https://fintech.global/2025/12/12/mollie-acquires-gocardless-to-build-unified-eu-payments-hub/), [FinTech Futures](https://www.fintechfutures.com/m-a/mollie-acquires-gocardless) |
| 2026-03 | GoCardless melder om vækst i open banking-betalinger | [Crowdfund Insider](https://www.crowdfundinsider.com/2026/03/267478-fintech-gocardless-reports-surge-in-open-banking-usage-across-platform/) (kun set i søgeresultat) |
| 2026-09-01 | Opkøbet er gennemført. "GoCardless, a Mollie company", Hiroki Takeuchi fortsætter som leder. Ingen umiddelbare ændringer for eksisterende kunder | [fintech.global](https://fintech.global/2026/09/01/mollie-completes-gocardless-acquisition-to-expand-payments-offering/) |
| 2026-12 | Rewind 2026: Account Verification (Early Access), Payer Name Verification (SEPA), MCP-server og Recurring Pay by Bank. Bank Account Data nævnes ikke | [gocardless.com/blog/rewind-2026-enterprise](https://gocardless.com/blog/rewind-2026-enterprise) |

- **Jobopslag:** ikke undersøgt. Karrieresiden blev ikke hentet. Skal undersøges, om der er stillinger inden for "account information" eller "data".
- **Funding:** ikke relevant efter opkøbet.
- **Retning:** al kommunikation handler om betalinger. Bank Account Data nævnes ikke i nyheder fra 2026.

## 7. Artamis vs. GoCardless Bank Account Data

| Artamis' styrke | Vinder | Hvorfor |
| --- | --- | --- |
| Nemmest at komme i gang | Artamis | Nye kunder kan ikke oprette sig hos GoCardless BAD. Før juli 2025 var GoCardless markedets benchmark for selvbetjening |
| Ingen ventetid | Artamis | Ingen adgang for nye kunder. Eksisterende kunder kan ikke se en slutdato, så de har en reel risiko |
| Startup-venlige priser | Artamis (for nye kunder) | Gratis tier lukket 2025, ingen offentlig pris i dag. Eksisterende kunder med gamle vilkår: ukendt |

Den reelle konkurrent om GoCardless' tidligere kunder er **Enable Banking**, som tredjepartskilder kalder "the closest self-serve replacement" ([openbankingtracker.com](https://www.openbankingtracker.com/guides/free-open-banking-apis)). Enable Banking kræver kontrakt og KYB før go-live og har ingen offentlige priser (se [wiki/competitors/enable-banking.md](../../wiki/competitors/enable-banking.md)). Artamis kan vinde her med en offentlig pris og go-live uden ventetid.

## 8. Usikkerheder

- GoCardless' egen side om lukningen (https://bankaccountdata.gocardless.com/new-signups-disabled) kunne ikke hentes (robots). Lukningen i juli 2025 bygger på Actual Budget, Lunch Flow, Synci og Open Banking Tracker.
- https://gocardless.com/bank-account-data/announcement siger, at "the product you are trying to access was discontinued on the 18th of December 2023". Det ser ud til at gælde en ældre variant, men det er uklart hvilken.
- Lunch Flows changelog (https://lunchflow.featurebase.app/changelog/actual-budget-support-and-new-website-pages-dart) kunne ikke hentes igen i dag. Citatet stammer fra analysen 2026-12-04.
- Finextra (https://www.finextra.com/pressarticle/110784/mollie-completes-acquisition-of-gocardless) kunne ikke hentes.
- Der er ingen kilde til slutdato, antal eksisterende kunder eller vilkår for eksisterende kunder.
- Actual Budget-, GitHub-, Synci- og dev.to-sider ligger ikke på listen i `competitor-sources.md`. De er brugt, fordi GoCardless' egen side var blokeret.

## 9. Kilder

Alle hentet 2026-12-09, medmindre andet er angivet.

- https://bankaccountdata.gocardless.com/new-signups-disabled (kunne ikke hentes)
- https://gocardless.com/bank-account-data (gemt kopi 2026-12-08)
- https://gocardless.com/bank-account-data/announcement
- https://gocardless.com/blog/rewind-2026-enterprise (redigeret dec. 2026)
- https://status.accountdata.gocardless.com/
- https://actualbudget.org/docs/advanced/bank-sync/gocardless/
- https://github.com/actualbudget/actual/issues/5505 (gemt kopi 2026-09-27)
- https://github.com/lukaskourilcz/own-dashboard/issues/64 (oprettet 2026-09-16)
- https://synci.io/open-banking/providers/gocardless (verificeret 2026-09-25)
- https://www.openbankingtracker.com/guides/free-open-banking-apis (gennemgået 2026-06-08)
- https://www.openbankingtracker.com/blog/best-open-banking-api-providers-developers-2026 (opdateret 2026-12-04)
- https://openbankingtracker.com/api-aggregators/gocardless/vs/nordigen (gemt kopi 2026-10-30)
- https://g2.com/products/gocardless-bank-account-data/pricing (opdateret 2026-12-04)
- https://fintech.global/2025/12/12/mollie-acquires-gocardless-to-build-unified-eu-payments-hub/ (2025-12-12)
- https://fintech.global/2026/09/01/mollie-completes-gocardless-acquisition-to-expand-payments-offering/ (2026-09-01)
- https://www.fintechfutures.com/m-a/mollie-acquires-gocardless (dato ukendt)
- https://www.crowdfundinsider.com/2026/03/267478-fintech-gocardless-reports-surge-in-open-banking-usage-across-platform/ (kun set i søgeresultat)
- https://nordigen.com (gemt kopi, dato ukendt)
- https://www.finextra.com/pressarticle/110784/mollie-completes-acquisition-of-gocardless (kunne ikke hentes)
