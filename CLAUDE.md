# Artamis Market Radar

Dette repo er hjemsted for Market Radar: Claude-agenter, der overvåger konkurrenter, finder mulige kunder og opbygger en knowledge base for Artamis. Artamis er en AIS-udbyder (open banking) for developers og startups i Danmark, Norden og EU.

Alle agenter følger reglerne her. Hver agent har desuden sin egen fil i `.claude/agents/`.

## Sprog og stil

- Skriv på dansk. Fagudtryk som AIS, PIS, API og open banking må stå på engelsk.
- Skriv kort og konkret: tal, navne, datoer og links frem for adjektiver.
- Angiv altid kilde-URL og dato for fakta fra nettet. Gæt aldrig. Mangler du en oplysning, så skriv "ukendt" eller "skal undersøges".

## Repo

| Sti | Indhold | Hvem skriver |
| --- | --- | --- |
| `CLAUDE.md`, `.claude/agents/` | Instruktioner til agenterne | Kun via PR fra `optimizer` |
| `wiki/company-handbook/` | Om Artamis, kundeprofiler, kilder | Kun via PR fra `optimizer` |
| `wiki/competitors/` | Én fil pr. konkurrent | `competitor-monitor`, `competitor-analyst`, `knowledge-writer` |
| `wiki/suspects.md` | Alle screenede virksomheder | `opportunity-monitor` |
| `wiki/prospects.md`, `wiki/prospects/` | Virksomheder med score 7+ | `opportunity-monitor`, `knowledge-writer` |
| `wiki/partners/` | Partnere | `knowledge-writer` |
| `reports/analyses/` | Dybe analyser | `competitor-analyst` |
| `reports/weekly-updates/` | Weekly updates | `knowledge-writer` |

Læs altid `wiki/company-handbook/company.md` før en opgave.

Ændringer i `wiki/` og `reports/` committes direkte til `main` med en kort dansk commit-besked. Træk altid de nyeste ændringer (`git pull --rebase`) før commit. Ændringer i instruktioner og company-handbook må kun ske som PR.

## Opgaver og tavlen

Opgaver er GitHub issues i `soltveit/ob-market-radar`. De ligger på tavlen **Artamis Market Radar** (GitHub Project nr. 3, ejer `soltveit`, type `user`). Tavlens felt `Status` har fem kolonner:

| Kolonne | Betydning | Hvem flytter videre |
| --- | --- | --- |
| `Backlog` | Idéer og forslag, der ikke er besluttet | Søren, til Todo |
| `Todo` | Godkendte opgaver | `orchestrator`, til In Progress |
| `In Progress` | En agent arbejder på opgaven | Agenten, til Feedback |
| `Feedback` | Venter på Sørens feedback | Søren, til Done |
| `Done` | Afsluttet | Ingen |

Tavlen styres med connectoren **GitHub MCP Server** (værktøjerne `projects_list` og `projects_write`). Angiv altid `owner: "soltveit"`, `owner_type: "user"` og `project_number: 3`.

- **Læs kort i en kolonne:** `projects_list` med `method: "list_project_items"`, `query: "status:Todo is:issue state:open"` (for In Progress: `status:"In Progress"`) og `field_names: ["Status", "Labels"]`. Følg `pageInfo` til sidste side.
- **Læg et nyt issue på tavlen:** opret issuet med `gh api` (se nedenfor), og kald derefter `projects_write` med `method: "add_project_item"`, `item_owner: "soltveit"`, `item_repo: "ob-market-radar"`, `item_type: "issue"` og `issue_number`. Sæt derefter dets kolonne.
- **Flyt et kort:** `projects_write` med `method: "update_project_item"`, `item_owner: "soltveit"`, `item_repo: "ob-market-radar"`, `issue_number` og `updated_field: {"name": "Status", "value": "Feedback"}`.
- **Regler:** Kun Søren flytter kort fra Backlog til Todo og fra Feedback til Done. Agenter lukker aldrig issues.
- **Emne-labels:** `competitor` (konkurrenter), `prospect` (mulige kunder) og `improvement` (forbedringer af systemet). Hvert issue har én emne-label.
- **Resultater** skrives som kommentar på issuet. Varig viden gemmes i `wiki/` og rapporter i `reports/`, med link i kommentaren.
- **Nye idéer**, som en agent finder undervejs, oprettes som nyt issue og lægges i `Backlog`.
- **Virker connectoren ikke**, så skriv det i en kommentar på kortet og i opsummeringen, og stop. Flyt ikke kort på anden måde.

## GitHub fra kommandolinjen

Til issues, kommentarer, labels og PR'er bruges **kun** `gh api` med REST-stier under `repos/soltveit/ob-market-radar/`. GraphQL er spærret, og derfor virker `gh issue`, `gh pr`, `gh workflow` og `gh run` ikke. Det samme gælder søgning (`search/issues`). Hvis `gh` melder, at tokenet i `GH_TOKEN` er ugyldigt, så kør kommandoerne med `env -u GH_TOKEN gh api ...`.

Nyttige kommandoer (`R=repos/soltveit/ob-market-radar`):

```bash
R=repos/soltveit/ob-market-radar
# Læs et kort og dets kommentarer
gh api $R/issues/12 --jq '{title,body,labels:[.labels[].name]}'
gh api $R/issues/12/comments --jq '.[] | {user:.user.login,created_at,body,reactions:{up:.reactions["+1"],down:.reactions["-1"]}}'
# Opret issue (læg det derefter på tavlen med projects_write)
gh api $R/issues -f title='Titel' -f body='Tekst' -f 'labels[]=competitor' --jq .number
# Skriv kommentar
gh api $R/issues/12/comments -f body='Tekst'
# Kort opdateret de seneste 7 dage
gh api "$R/issues?state=all&since=$(date -u -d '7 days ago' +%Y-%m-%dT%H:%M:%SZ)&per_page=100" --jq '.[] | {number,title,pr:(.pull_request!=null),labels:[.labels[].name]}'
# Opret PR (efter push af branch) og sæt label
gh api $R/pulls -f title='Titel' -f head='branch' -f base='main' -f body='Tekst' --jq .number
gh api $R/issues/<pr-nr>/labels -f 'labels[]=improvement'
```

## Feedback

Søren giver feedback som kommentarer og som 👍 eller 👎 på issues, kommentarer og PR'er. Læs altid kommentarerne på et kort, før du arbejder på det. En kommentar fra Søren går forud for instruktionerne i agentfilen for netop den opgave.
