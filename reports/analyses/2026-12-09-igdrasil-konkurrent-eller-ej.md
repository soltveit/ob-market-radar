# Analyse: Igdrasil (reel konkurrent?)

- **Kort:** [#19 Undersøg Igdrasil](https://github.com/soltveit/ob-market-radar/issues/19)
- **Dato:** 2026-12-09
- **Agent:** competitor-analyst

## 1. Konklusion

Igdrasil er **ikke en konkurrent**. Det er et svensk AI-bogføringsprogram for små virksomheder og revisorer, stiftet i 2026 af Edith Wolff og Philip Eriksson, bootstrapped og 1–10 ansatte. De sælger ikke bankdata eller et AIS-API til developers. De **køber** selv bankadgang: bankforbindelse og bankafstemning er en betalt tilføjelse i produktet, og hvilken udbyder de bruger, er ukendt.

**Anbefaling:** Behandl Igdrasil som **mulig kunde**. De matcher Artamis' kundeprofil præcist: regnskabssoftware, tidlig fase, Norden og prisfølsomme (25 SEK/md. plus forbrug). Artamis' startup-priser og hurtige onboarding passer til et team på 1–10 personer. Næste skridt: lad `opportunity-monitor` screene Igdrasil og finde ud af, hvilken AIS-udbyder de bruger i dag. Der er oprettet et kort i Backlog til det.

## 2. Produkt og dækning

- **Produkt:** AI-bogføring for svenske virksomheder: indbakke for kvitteringer og fakturaer (e-mail, bank, Fortnox, mobilkamera), AI-forslag til posteringer, fakturering, bankafstemning, løn (AGI), moms og årsregnskab. Svensk hovedbog efter BAS-kontoplanen og Bokföringslagen ([The Hub](https://thehub.io/startups/igdrasil)).
- **Andet:** MCP-server, så kunder kan koble deres egne AI-agenter på, Fortnox-synkronisering, engelsk og svensk ([G2](https://www.g2.com/products/igdrasil/reviews)). Bot til kvitteringer via WhatsApp og Telegram, Slack-version under udvikling ([Product Hunt](https://www.producthunt.com/posts/igdrasil)).
- **AIS:** Igdrasil bruger AIS, men sælger det ikke. Produktet "forbinder til brugerens bank, Skatteverket, BankID" m.fl. ([Product Hunt](https://www.producthunt.com/posts/igdrasil)). Bankforbindelser er en betalt tilføjelse uden for den gratis kerne ([Balans, 3. nov. 2026](https://www.faronline.se/dokument/balans/2026/november/balans_2026110301/)).
- **AIS-udbyder:** ukendt. Hverken G2, Capterra, Product Hunt eller Balans nævner Tink, Enable Banking, GoCardless eller andre.
- **PIS:** ukendt, intet fundet.
- **Licens:** ukendt, intet tyder på egen AISP-licens.
- **Lande:** Sverige. Danmark, Norge og Finland: intet fundet.
- **Antal banker:** ukendt.

## 3. Priser og vilkår

- **Gratis kerne:** hovedbog, rapporter, SIE-import og -eksport, indbakke, modtagne fakturaer via e-mail, moms og årsafslutning er gratis ([Balans, 3. nov. 2026](https://www.faronline.se/dokument/balans/2026/november/balans_2026110301/), [The Hub](https://thehub.io/startups/igdrasil)).
- **Betalt:** modulære tilføjelser, bl.a. tolkning af bilag, påmindelser og bankforbindelser ([Balans](https://www.faronline.se/dokument/balans/2026/november/balans_2026110301/)).
- **Plan "First 100 users":** fra $2,80 pr. måned, forbrugsbaseret: 25 SEK pr. måned plus 10 % tillæg på AI-tokenforbrug ([Capterra](https://www.capterra.com/p/10047993/Igdrasil/), [G2](https://www.g2.com/products/igdrasil/reviews)).
- **Minimumsforpligtelser og kontrakt:** ukendt.
- **Relevans for Artamis:** de tager betaling for bankforbindelsen, så AIS-omkostningen pr. kunde skal være lav for at give margin ved 25 SEK/md. Det taler for Artamis' startup-venlige priser.

## 4. Onboarding

Igdrasil har intet developer-produkt, så punktet om signup til første API-kald i produktion er ikke relevant. For slutkunder: ved lanceringen på Product Hunt tilbød stifterne gratis prøveperiode og personlig onboarding ([Product Hunt](https://www.producthunt.com/posts/igdrasil)). Selvbetjent signup og tidsforbrug: ukendt (egen website kunne ikke hentes, se Usikkerheder).

## 5. Målgruppe og kunder

- **Målgruppe:** svenske små og mellemstore virksomheder og revisionsfirmaer. Revisorer kan automatisere tilbagevendende arbejde for alle deres klienter ([The Hub](https://thehub.io/startups/igdrasil)).
- **Kendte kunder:** ukendt. Ingen anmeldelser på G2 eller Capterra.
- **Virksomhed:** stiftet 2026 i Sverige, 1–10 ansatte, bootstrapped, B2B. Stiftere: Edith Wolff (business lead) og Philip Eriksson ([The Hub](https://thehub.io/startups/igdrasil), [Balans](https://www.faronline.se/dokument/balans/2026/november/balans_2026110301/)). Juridisk enhed og org.nr.: ukendt.

## 6. Retning (seneste 12 måneder)

| Dato | Hændelse | Kilde |
| --- | --- | --- |
| Tidligt 2026 | Igdrasil starter | [Balans](https://www.faronline.se/dokument/balans/2026/november/balans_2026110301/) |
| Ca. juli 2026 | Lancering på Product Hunt ("Launched 5mo ago" pr. dec. 2026, præcis dato ukendt) | [Product Hunt](https://www.producthunt.com/posts/igdrasil) |
| 2026-10-19 | Profil på Capterra med planen "First 100 users" | [Capterra](https://www.capterra.com/p/10047993/Igdrasil/) |
| 2026-11-03 | Artikel i Balans (FAR) om den gratis kerne og betalte moduler | [Balans](https://www.faronline.se/dokument/balans/2026/november/balans_2026110301/) |

- **Funding:** bootstrapped ([The Hub](https://thehub.io/startups/igdrasil)).
- **Jobopslag:** ingen fundet.
- Retningen er mere automatisering og AI-agenter (MCP, chatbots), ikke salg af bankdata.

## 7. Artamis vs. Igdrasil

Igdrasil konkurrerer ikke på Artamis' tre styrker, fordi de ikke sælger AIS. Tabellen viser i stedet, hvorfor de tre styrker gør Artamis relevant som Igdrasils leverandør.

| Artamis' styrke | Vinder | Hvorfor |
| --- | --- | --- |
| Nemmest at komme i gang | Ikke relevant (ingen konkurrence) | Igdrasil har intet AIS-API. Som et lille team, der bygger med Claude Code og AWS, har de brug for en udbyder, de kan integrere uden salgsproces |
| Ingen ventetid | Ikke relevant (ingen konkurrence) | Igdrasil leverer hurtigt (lanceret samme år som stiftelsen). Ventetid hos en AIS-udbyder ville bremse dem |
| Startup-venlige priser | Ikke relevant (ingen konkurrence) | Bootstrapped, og slutprisen er 25 SEK/md. Bankforbindelsen er et betalt modul, så AIS-prisen pr. forbindelse afgør deres margin |

## 8. Konkurrent eller kunde?

| Spørgsmål | Svar |
| --- | --- |
| Sælger Igdrasil AIS eller bankdata til developers? | Nej |
| Har Igdrasil egen bankadgang (licens)? | Ukendt, intet tyder på det |
| Køber Igdrasil AIS hos andre? | Ja, bankforbindelse er et produktmodul. Udbyder ukendt |
| Passer Igdrasil til Artamis' kundeprofil? | Ja: regnskabssoftware, startup i tidlig fase, Norden |

**Svar:** Ikke en konkurrent. Mulig kunde. Kort [#20](https://github.com/soltveit/ob-market-radar/issues/20) oprettet i Backlog, så `opportunity-monitor` kan screene dem.

## 9. Usikkerheder

- **Igdrasils egen website kunne ikke hentes** (https://igdrasil.se/en/: anmodningen om adgang blev ikke besvaret i tide). Analysen bygger derfor på The Hub, G2, Capterra, Product Hunt og Balans. Prisside, dokumentation og en evt. nævnt bankpartner på egen website skal tjekkes manuelt.
- AIS-udbyder, antal banker og lande uden for Sverige er ukendte.
- The Hub og Balans ligger ikke på listen i `competitor-sources.md`. G2, Capterra og Product Hunt er anmeldelses- og launch-sider.

## 10. Kilder

Alle hentet 2026-12-09, medmindre andet er angivet.

- https://igdrasil.se/en/ (kunne ikke hentes)
- https://thehub.io/startups/igdrasil (gemt kopi fra 2026-12-08)
- https://www.g2.com/products/igdrasil/reviews (gemt kopi fra 2026-12-08)
- https://www.capterra.com/p/10047993/Igdrasil/ (side dateret 2026-10-19)
- https://www.producthunt.com/posts/igdrasil
- https://www.faronline.se/dokument/balans/2026/november/balans_2026110301/ (artikel dateret 2026-11-03)
- https://www.goodfirms.co/software/igdrasil (kunne ikke hentes)
