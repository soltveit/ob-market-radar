# Analyse: Salt Edge (profil)

- **Kort:** [#3 Analyse af saltedge.com](https://github.com/soltveit/ob-market-radar/issues/3)
- **Dato:** 2026-12-04
- **Agent:** competitor-analyst

## 1. Konklusion

Salt Edge er en bred open banking-gateway med fokus på banker, långivere og enterprise. Den er stærk på global dækning og i Central- og Østeuropa, men svag i Danmark: kun 4 danske institutioner er registreret. Produktion kræver salgsdialog, verifikation og en aftalt pris. På alle tre af Artamis' styrker vinder Artamis over for startups i Norden.

**Anbefaling:** Behandl Salt Edge som en sekundær konkurrent. Overvåg deres nordiske partnerskaber, f.eks. NoCFO i Finland, og brug "ingen ventetid og åbne priser" mod dem, når en prospect nævner dem.

## 2. Produkt og dækning

- **Produkter:** AIS, PIS, data enrichment, AML-transaktionsovervågning og compliance-løsninger til banker (PSD2-API'er for ASPSP'er) ([apis.io](https://apis.io/providers/salt-edge/)).
- **Partners API:** Giver kunder uden egen AISP-licens adgang til bankdata via Salt Edges licens ([docs](https://docs.saltedge.com/partners)).
- **Dækning ifølge Salt Edge:** over 5.000 banker globalt via ét API ([saltedge.com](https://saltedge.com/products/spectre)).
- **Dækning ifølge Open Banking Tracker:** 1.586 verificerede banker i 34 lande. Heraf Tyskland 925, Italien 378, UK 89 og **Danmark 4**. Sverige, Norge og Finland er ikke i top 12 ([Open Banking Tracker](https://openbankingtracker.com/api-aggregators/salt-edge)).
- **Licenser:** AISP under PSD2 og FCA-registreret i UK (FRN 822499) ([Open Banking Tracker](https://openbankingtracker.com/api-aggregators/salt-edge)).

## 3. Priser og vilkår

- Ingen offentlig prisliste. Prisen er forbrugsbaseret og aftales med salg ([finexer, 2026](https://blog.finexer.com/salt-edge-pricing/), [rfp.wiki](https://www.rfp.wiki/financial-services-banking-fintech/open-banking-platforms/finexer/salt-edge)).
- Modulær pris, hvor AIS, PIS og enrichment sælges hver for sig ([finexer](https://blog.finexer.com/budget-friendly-open-banking-solutions/)).
- Gratis sandbox, men ingen gratis produktionsplan ([Open Banking Tracker](https://openbankingtracker.com/api-aggregators/salt-edge)).
- Minimumsforpligtelser: ukendt.

## 4. Onboarding

- **Statusser:** En ny klient starter i status Test eller Pending og har kun adgang til falske banker, med et loft over antal forbindelser ([docs](https://docs.saltedge.com/account_information/v5/)).
- **Vejen til Live:** En Salt Edge-medarbejder verificerer integrationen, før kontoen opgraderes til Live. Kunden skal bl.a. give en testkonto, håndtere falske banker korrekt, slå 2FA til og angive en e-mail til hændelser ([docs](https://docs.saltedge.com/account_information/v5/)).
- **Tid fra signup til produktion:** ukendt. Kræver mindst en manuel gennemgang og en prisaftale.

## 5. Målgruppe og kunder

- **Målgruppe:** primært banker, långivere og finansielle virksomheder ([finexer](https://blog.finexer.com/budget-friendly-open-banking-solutions/)). Én oversigt beskriver dem som "historisk mid-market" og sjældent det første valg for EU-indie-udviklere ([dev.to, 2026](https://dev.to/johnfrandsen/the-cheapest-open-banking-apis-for-small-businesses-and-indie-builders-in-2026-5cab)).
- **Kendte kunder:** Odoo, Mollie, Raisin, KBC, UniCredit, Western Union og Tesco Bank ([Open Banking Tracker](https://openbankingtracker.com/api-aggregators/salt-edge)).
- **Norden:** NoCFO (Finland, ca. 3.000 kunder) bruger Salt Edge til Pay by Bank ([Salt Edge, feb. 2026](https://blog.saltedge.com/salt-edge-nocfo-pay-by-bank-for-entrepreneurs-finland-and-germany/)).

## 6. Retning (seneste 12 måneder)

| Dato | Hændelse | Kilde |
| --- | --- | --- |
| 2026-11-26 | Partnerskab med Neumetria: bankdata på tværs af banker til AI-agenter og långivere | [Open Banking Expo](https://www.openbankingexpo.com/news/salt-edge-and-neumetria-partner-to-give-financial-ai-agents-and-lenders-a-current-cross-bank-view-of-each-customer/) |
| 2026-11-17 | Odoo bruger Salt Edge til bulk-betalinger via open banking | [FF News](https://ffnews.com/companies/saltedge) |
| 2026-08-25 | Rapport om premium-API'er for banker | [Open Banking Expo](https://www.openbankingexpo.com/news/new-salt-edge-report-explores-the-commercial-potential-of-premium-apis/) |
| 2026-07-27 | Investerer i Sientia, en reklameplatform baseret på open banking-data | [Salt Edge](https://blog.saltedge.com/salt-edge-sientia-expand-open-banking/) |
| 2026-06-03 | Lancerer commercial VRP i UK | [Salt Edge](https://blog.saltedge.com/category/press-releases/) |
| 2026-02-24 | Partnerskab med Bankfeed (EU og UK) | [Salt Edge](https://blog.saltedge.com/bankfeed-and-salt-edge-to-simplify-multi-bank-operations/) |
| 2026-02-18 | Partnerskab med NoCFO (Finland og Tyskland) | [Salt Edge](https://blog.saltedge.com/salt-edge-nocfo-pay-by-bank-for-entrepreneurs-finland-and-germany/) |

Fokus ligger på betalinger (VRP og Pay by Bank), compliance-salg til banker og data til långivere. Developers og startups er ikke i fokus.

## 7. Artamis vs. Salt Edge

| Artamis' styrke | Vinder | Hvorfor |
| --- | --- | --- |
| Nemmest at komme i gang | Artamis | Salt Edge har en gratis sandbox, men kun med falske banker, og produktion kræver en manuel gennemgang |
| Ingen ventetid | Artamis | Salt Edge kræver verifikation af en medarbejder og en prisaftale med salg |
| Startup-venlige priser | Artamis | Salt Edge har ingen offentlige priser, ingen gratis produktionsplan og sælger modulerne hver for sig |

**Hvor Salt Edge er stærkere:** global dækning (34–73 lande afhængigt af kilde) og compliance-produkter til banker. Det er ikke Artamis' marked.

## 8. Usikkerheder

- **Hovedkontor:** Kilderne er uenige. Open Banking Tracker angiver Spanien, CB Insights angiver Ottawa i Canada, og den britiske enhed Salt Edge Limited er registreret i England. Stiftet 2013, CEO Garri Galanter.
- **Dækning i Danmark og Norden:** Open Banking Tracker viser kun 4 danske institutioner. Salt Edges egen bankliste bør tjekkes, før tallet bruges i salg.
