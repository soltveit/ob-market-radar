# Artamis Market Radar

Dette repo er hjemsted for Market Radar: Claude-agenter, der overvåger konkurrenter, finder mulige kunder og opbygger en knowledge base for Artamis. Artamis er en AIS-udbyder (open banking) for developers og startups i Danmark, Norden og EU.

Alle agenter følger reglerne her. Hver agent har desuden sin egen fil i `.claude/agents/`.

## Sprog og stil

- Skriv på dansk. Fagudtryk som AIS, PIS, API og open banking må stå på engelsk.
- Skriv kort og konkret: tal, navne, datoer og links frem for adjektiver.
- Angiv altid kilde-URL og dato for fakta fra nettet. Gæt aldrig. Mangler du en oplysning, så skriv "ukendt" eller "skal undersøges".

## Websider

I de planlagte kørsler afvises WebFetch ofte for URL'er, der ikke er dukket op i en søgning. Gør derfor sådan:

1. Søg først med WebSearch (f.eks. `<navn> changelog` eller `site:<domæne>`), og hent derefter præcis den URL, søgeresultatet viser.
2. Afvises den, så prøv en anden URL til samme indhold fra søgeresultaterne, f.eks. en featurebase-, docs- eller presseside.
3. Kan siden stadig ikke hentes, så skriv fundet som "ikke verificeret" og ret ikke wiki'en ud fra det. List de blokerede URL'er samlet i kommentaren under "Begrænsninger".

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

Tavlen styres med connectoren **GitHub MCP Server Projects** (værktøjerne `projects_list` og `projects_write`), se afsnittet GitHub og git nedenfor. Angiv altid `owner: "soltveit"`, `owner_type: "user"` og `project_number: 3`.

- **Læs kort i en kolonne:** `projects_list` med `method: "list_project_items"`, `query: "status:Todo is:issue state:open"` (for In Progress: `status:"In Progress"`) og `field_names: ["Status", "Labels"]`. Følg `pageInfo` til sidste side.
- **Læg et nyt issue på tavlen:** opret issuet med connectoren, og kald derefter `projects_write` med `method: "add_project_item"`, `item_owner: "soltveit"`, `item_repo: "ob-market-radar"`, `item_type: "issue"` og `issue_number`. Sæt derefter dets kolonne.
- **Flyt et kort:** `projects_write` med `method: "update_project_item"`, `item_owner: "soltveit"`, `item_repo: "ob-market-radar"`, `issue_number` og `updated_field: {"name": "Status", "value": "Feedback"}`.
- **Regler:** Kun Søren flytter kort fra Backlog til Todo og fra Feedback til Done. Agenter lukker aldrig issues.
- **Emne-labels:** `competitor` (konkurrenter), `prospect` (mulige kunder) og `improvement` (forbedringer af systemet). Hvert issue har én emne-label.
- **Resultater** skrives som kommentar på issuet, med markering (se Feedback). Varig viden gemmes i `wiki/` og rapporter i `reports/`, med link i kommentaren.
- **Nye idéer**, som en agent finder undervejs, oprettes som nyt issue og lægges i `Backlog`.
- **Virker connectoren ikke**, så skriv det i en kommentar på kortet og i opsummeringen, og stop. Flyt ikke kort på anden måde.

## GitHub og git

Al kontakt med GitHub går gennem to connectorer. Brug ikke `gh`, `curl` eller andre kald til GitHubs API.

- **GitHub MCP Server** (`https://api.githubcopilot.com/mcp/`): issues, kommentarer, labels og pull requests
- **GitHub MCP Server Projects** (`https://api.githubcopilot.com/mcp/x/projects`): tavlen

| Opgave | Sådan |
| --- | --- |
| Læse et issue og dets kommentarer | connectorens værktøjer til issues, f.eks. `issue_read` |
| Oprette eller ændre et issue og dets labels | f.eks. `issue_write`. Læg det derefter på tavlen med `projects_write`. |
| Skrive en kommentar | f.eks. `add_issue_comment` |
| Finde issues og PR'er | f.eks. `list_issues`, `search_issues` og `list_pull_requests` med `owner: "soltveit"` og `repo: "ob-market-radar"` |
| Oprette en PR | push branchen med `git`, opret PR'en med f.eks. `create_pull_request`, og sæt label `improvement` |
| Tavlen | `projects_list` og `projects_write` fra GitHub MCP Server Projects (se ovenfor) |

Brug de værktøjer, connectorerne faktisk tilbyder. Navnene ovenfor er eksempler. Virker en connector ikke, så stop og skriv det i opsummeringen.

Filer i repoet (`wiki/`, `reports/`, agentfiler) læses og skrives lokalt og gemmes med `git`:

```bash
git pull --rebase                          # altid før du ændrer noget
git add wiki/ reports/
git commit -m "Kort dansk beskrivelse"
git push                                   # direkte til main for wiki/ og reports/
```

Ændringer i instruktioner og company-handbook laves på en branch (`git checkout -b improvement/ÅÅÅÅ-MM-DD`), pushes med `git push -u origin <branch>` og bliver til en PR via connectoren.

## Feedback

Agenterne og Søren skriver på GitHub med den samme konto (`soltveit`). Derfor:

- **Alle kommentarer, issues og PR'er fra en agent starter med `🤖 <agentnavn>:`**, f.eks. `🤖 competitor-monitor:`. Ingen undtagelser.
- Kun kommentarer **uden** den markering er feedback fra Søren.

Søren giver feedback som kommentarer og som 👍 eller 👎 på issues, kommentarer og PR'er. Læs altid kommentarerne på et kort, før du arbejder på det. En kommentar fra Søren går forud for instruktionerne i agentfilen for netop den opgave.
