# GoCardless Bank Account Data (tidl. Nordigen)

- **Website:** https://gocardless.com/bank-account-data
- **Hovedkontor:** London, UK (GoCardless). Nordigen var lettisk (FCMC, Letland)
- **Ejer:** Mollie. Opkøbet blev gennemført 2026-09-01, og GoCardless hedder nu "GoCardless, a Mollie company" ([fintech.global](https://fintech.global/2026/09/01/mollie-completes-gocardless-acquisition-to-expand-payments-offering/))
- **Licens:** FCA (GoCardless) og PSD2 AISP under FCMC, Letland (Nordigen) ifølge [Open Banking Tracker](https://openbankingtracker.com/api-aggregators/gocardless/vs/nordigen) (gemt kopi 2026-10-30)
- **Status:** **lukket for nye kunder siden juli 2025.** Eksisterende kunder kører videre, men der er ingen offentlig slutdato
- **Rolle for Artamis:** ikke en aktiv konkurrent om nye kunder. Datakilde for Synci og Lunch Flow. Kunderne på GoCardless kan blive Artamis-kunder, når de migrerer (se [analysen](../../reports/analyses/2026-12-09-gocardless-konkurrent-eller-ej.md))
- **Kendte kunder i wiki'en:** [Synci](synci.md), [Lunch Flow](lunch-flow.md) og prospects [Trya](../prospects/trya.md) (FR), [Bilance](../prospects/bilance.md) (EE) og [re:cap](../prospects/re-cap.md) (DE)
- **Sidst opdateret:** 2026-12-18

## Produkt

Kun AIS (konti, saldi, transaktioner) via PSD2 i alle EØS-lande og UK. Open Banking Tracker angiver 54 lande og 2.229 institutioner. Via Synci: 91 banker i Danmark, 137 i Norge og 42 i Finland. Sverige og Island: ukendt. Banker kan begrænse til 4 kald pr. dag pr. konto, og samtykke gælder i 90 dage. PIS sælges separat som Pay by Bank i 38 lande. Statussiden er aktiv, og den nordiske oppetid er 99,94 % ([status](https://status.accountdata.gocardless.com/), 2026-12-09).

## Priser

Tidligere en gratis tier med op til 50 bankforbindelser pr. måned. Den blev lukket for nye brugere i 2025. I dag er der ingen offentlig pris ([produktside](https://gocardless.com/bank-account-data), 2026-12-08). Vilkår for eksisterende kunder: ukendt.

## Onboarding

Ikke muligt for nye kunder siden juli 2025 ([Actual Budget docs](https://actualbudget.org/docs/advanced/bank-sync/gocardless/), 2026-12-09). GoCardless' officielle side: https://bankaccountdata.gocardless.com/new-signups-disabled (kunne ikke hentes).

## Sammenlignet med Artamis

- **Nemt at komme i gang:** Artamis vinder. GoCardless tager ikke imod nye kunder.
- **Ingen ventetid:** Artamis vinder. Eksisterende kunder har ingen slutdato at planlægge efter.
- **Startup-priser:** Artamis vinder for nye kunder. Den gratis tier er lukket, og der er ingen offentlig pris.
- Den reelle konkurrent om de tidligere GoCardless-kunder er Enable Banking ("closest self-serve replacement" ifølge [Open Banking Tracker](https://www.openbankingtracker.com/guides/free-open-banking-apis)).

## Nyheder

| Dato | Nyhed | Kilde |
| --- | --- | --- |
| 2026-12 | Rewind 2026: Account Verification (Early Access), Payer Name Verification (SEPA), MCP og Recurring Pay by Bank. Bank Account Data nævnes ikke | [GoCardless blog](https://gocardless.com/blog/rewind-2026-enterprise) |
| 2026-12-05 | Nedbrud hos Libra Bank, og vedligehold på Nordea Business Norway er i gang | [Status](https://status.accountdata.gocardless.com/) |
| 2026-09-01 | Mollie har gennemført opkøbet. Ingen umiddelbare ændringer for eksisterende kunder | [fintech.global](https://fintech.global/2026/09/01/mollie-completes-gocardless-acquisition-to-expand-payments-offering/) |
| 2025-12-12 | Mollie annoncerer opkøb af GoCardless (ca. $1,1 mia.) | [fintech.global](https://fintech.global/2025/12/12/mollie-acquires-gocardless-to-build-unified-eu-payments-hub/) |
| 2025-07 | Stopper for nye Bank Account Data-konti | [Actual Budget docs](https://actualbudget.org/docs/advanced/bank-sync/gocardless/) |

## Kilder

- https://gocardless.com/bank-account-data
- https://bankaccountdata.gocardless.com/new-signups-disabled
- https://status.accountdata.gocardless.com/
- https://actualbudget.org/docs/advanced/bank-sync/gocardless/
- https://openbankingtracker.com/api-aggregators/gocardless/vs/nordigen
- https://www.openbankingtracker.com/guides/free-open-banking-apis
