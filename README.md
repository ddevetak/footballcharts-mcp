# Football data MCP server — 100 leagues, ~60-league xG & xPTS, lower divisions included (Football Charts)

[![GitHub stars](https://img.shields.io/github/stars/ddevetak/footballcharts-mcp?style=social)](https://github.com/ddevetak/footballcharts-mcp/stargazers) [![npm](https://img.shields.io/npm/v/footballcharts-mcp)](https://www.npmjs.com/package/footballcharts-mcp) [![npm downloads](https://img.shields.io/npm/dm/footballcharts-mcp)](https://www.npmjs.com/package/footballcharts-mcp) [![license](https://img.shields.io/npm/l/footballcharts-mcp)](LICENSE) [![MCP registry](https://img.shields.io/badge/MCP%20registry-io.github.ddevetak%2Ffootballcharts--mcp-blue)](https://registry.modelcontextprotocol.io) [![Glama MCP server](https://glama.ai/mcp/servers/ddevetak/footballcharts-mcp/badges/score.svg)](https://glama.ai/mcp/servers/ddevetak/footballcharts-mcp)

**English** · [简体中文 (Simplified Chinese)](README.zh-CN.md)

Give your AI assistant football (soccer) data for **100 leagues** (across 46 countries) — including the lower divisions and women's leagues other sources skip: **standings & expected points (xPTS)**, **team-level xG (~60 leagues)**, results with half-time scores and first-goal minutes, fixtures with calibrated probabilities, 15-minute goal timing, and **10,000-run Monte Carlo season projections** from [football-charts.com](https://www.football-charts.com).

> **Looking for a reliable [Understat](https://www.football-charts.com/alternatives/understat) or [FBref](https://www.football-charts.com/alternatives/fbref) team-xG alternative?** Zero scraping, always-on hosted MCP & REST API (`https://api.football-charts.com/api/v1`), native `?format=csv` and Google Sheets `=IMPORTDATA`. Team & match grain only (no player xG or shot X/Y coordinates).

FC publishes **probabilities and a public calibration record — not betting tips**. Every model probability is published before kickoff and scored after; the `get_track_record` tool returns that record (hit rate, Brier score, reliability buckets).

## Try the soccer data MCP server in ChatGPT or Claude

Football Charts uses the Model Context Protocol (MCP) to give assistants access to fixtures, results and team statistics from its football data API. Here’s how to check a season in two tool calls.

Open [Football Charts in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6abd101a8358819189ff5cfd10b600e2) or [Football Charts in Claude](https://claude.ai/directory/connectors/football-charts), connect it and ask this question.

> Use Football Charts for Germany’s 2. Bundesliga in 2025/26 (germany2, 2025-2026). Sum the teams’ games played and divide by two. Now get just the last four results. Which stage are they from, and how many were 0:0 at half-time? Cite the source.

**Check the answer.** The [2025/26 table](https://api.football-charts.com/api/v1/leagues/germany2/table/?season=2025-2026) has 18 teams with 34 games each, or **306 league matches**. The last four [results](https://api.football-charts.com/api/v1/leagues/germany2/results/?season=2025-2026) all have `stage=post`. Two were 0:0 at half-time. Training a regular-season model on all 310 rows would include the playoffs.

[Reproduce the stage split in Node 18+](examples/check-season.mjs) from this repository with no API key. Choose either command.

```sh
npm ci && node examples/check-season.mjs   # hosted MCP, using the official SDK
node examples/check-season.mjs --rest      # REST, no packages needed
```

**Can you use all 306 league matches for an xG model?** The [coverage CSV](https://www.football-charts.com/xg-data/coverage.csv) counted both teams’ xG for 306 of 310 results on 13 December 2026. The totals alone cannot tell you which four lack xG. The script reads the latest counts and shows the stage split separately. [See how to check another league or season](https://www.football-charts.com/xg-data).

**Which leagues had xG for every stored result in 2025/26?** The same file shows seven of 78. England’s Championship and League One each had 557 of 557. England’s Premier League, Italy’s Serie A and Spain’s LaLiga each had 380 of 380. Poland’s Ekstraklasa and Turkey’s Super Lig each had 306 of 306. A further 43 leagues had gaps and 28 had no paired values. This compares entries labelled `2025-2026` only. It cannot establish that every scheduled match was stored.

Use `node examples/check-season.mjs --coverage` to reproduce the league comparison with no packages. The match example uses the free current and previous season window. The coverage check keeps working when 2025/26 leaves that window.

## Quick install (one click, no API key needed)

[![Install in Cursor](https://img.shields.io/badge/Cursor-Install%20MCP-000000?style=for-the-badge)](https://cursor.com/en/install-mcp?name=football-charts&config=eyJ1cmwiOiJodHRwczovL21jcC5mb290YmFsbC1jaGFydHMuY29tL21jcCJ9) [![Install in VS Code](https://img.shields.io/badge/VS%20Code-Install%20MCP-007ACC?style=for-the-badge)](https://vscode.dev/redirect/mcp/install?name=football-charts&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//mcp.football-charts.com/mcp%22%7D)

- **claude.ai (web or mobile):** Settings → Connectors → Add custom connector → `https://mcp.football-charts.com/mcp`
- **Claude Code:** `claude mcp add football-charts -- npx -y footballcharts-mcp`
- **REST / CSV API:** `https://api.football-charts.com/api/v1/` ([OpenAPI spec](https://api.football-charts.com/api/v1/openapi.json) · [free xG tables](https://www.football-charts.com/xg-tables))

### Chart demo in ChatGPT · personal app, 2025/26 Premier League

This recording shows a **personal ChatGPT app** connected to the hosted server at `https://mcp.football-charts.com/mcp`, made on 30 December 2026. The chart comes from a tool on the hosted server that is **not in this repository's 0.8.0 code or npm package yet**. The [listed Football Charts app](https://chatgpt.com/plugins/plugin_asdk_app_6abd101a8358819189ff5cfd10b600e2) is updated through OpenAI's review and may answer the same question without a chart.

> Show a chart of the 2025/26 Premier League table with points and expected points. Use Football Charts.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/chatgpt-premier-league.png">
  <img src="docs/images/chatgpt-premier-league.gif" alt="The question is typed into ChatGPT, in dark theme, and sent. A personal ChatGPT app connected to the hosted Football Charts server then draws the 2025/26 Premier League table as a chart: points per club as bars with a mark for expected points. Hovering Sunderland shows 54 points against 38.9 expected. ChatGPT ends with a summary: Arsenal champions on 85 points against 78.8 expected, Sunderland the biggest overperformer at +15.1, Wolves the biggest underperformer at −12.8.">
</picture>

[Question, chart and answer as one image (PNG)](docs/images/chatgpt-premier-league.png) · [Data by football-charts.com](https://www.football-charts.com/rankings/england/premier-league/2025-2026/classic)

In the chart, Arsenal finished on **85 points** against **78.8** expected, and Sunderland took 54 points from an expected 38.9, the largest overperformance in the league.

<details>
<summary>See Claude use the hosted MCP connector directly · 21 November 2026</summary>

> Which Premier League teams are running hot or cold on expected points this season, and what does that mean for the title race?

Claude called `get_league_table(league="premier", view="luck")` and `get_season_projection(league="premier")`.

![Claude's answer built on Football Charts data: Premier League teams running hot (Brighton 22 points vs 14.3 expected, Arsenal 27 vs 21.1) and cold (Manchester United 8 vs 16.7) after 10 games](https://raw.githubusercontent.com/ddevetak/footballcharts-mcp/main/docs/images/claude-example.png)

The same projection put Arsenal's title chance at 80% after 10 games (10,000 simulations).

</details>

## No key needed

Every tool works without an API key at **50 calls/day per client** (20/min),
enough to try it. A free key, for personal use, lifts that to **200/day,
60/min** (all keys on one email address count together) — get one in seconds:

```bash
curl -X POST https://api.football-charts.com/api/v1/keys/register/ \
  -H 'Content-Type: application/json' \
  -d '{"email":"you@example.com"}'
```

The key (`fc_...`) is shown once — store it. Both tiers: all 100 leagues
(top and lower divisions, women's leagues), current + previous season,
model probabilities and daily 10,000-run Monte Carlo projections, **no
betting odds** (the historical odds archive is a paid dataset at
[football-charts.com/data](https://www.football-charts.com/data)).

## Use it on claude.ai (web or mobile) — nothing to install

Settings → Connectors → **Add custom connector**, then paste:

```
https://mcp.football-charts.com/mcp
```

That is the keyless tier. With a key, paste
`https://mcp.football-charts.com/fc_your_key_here/mcp` instead (a connector
field accepts only a URL, so the key travels in it; keys are read-only, free
and replaceable). Clients that can send headers use
`POST https://mcp.football-charts.com/mcp` with `Authorization: Bearer fc_…`.

## Use with Claude Desktop — one-click extension

Download `footballcharts-mcp-<version>.mcpb` from the
[latest release](https://github.com/ddevetak/footballcharts-mcp/releases/latest)
and open it; Claude Desktop installs it. The API key field can stay empty.

## Use with Claude Desktop — manual config

`claude_desktop_config.json` (`FC_API_KEY` is optional since 0.4.0):

```json
{
  "mcpServers": {
    "football-charts": {
      "command": "npx",
      "args": ["-y", "footballcharts-mcp"],
      "env": { "FC_API_KEY": "fc_your_key_here" }
    }
  }
}
```

## Use with Claude Code

```bash
claude mcp add football-charts -e FC_API_KEY=fc_your_key_here -- npx -y footballcharts-mcp
```

## Try it on Glama

The server is listed on [Glama](https://glama.ai/mcp/servers/ddevetak/footballcharts-mcp). There you can browse its tools, check its quality score and test it online with the [MCP Inspector](https://glama.ai/mcp/inspector) before installing anything.

## Tools

Ten read-only tools. Each description says what the tool returns.

| tool | use it for |
|---|---|
| `about_football_charts` | Summary of the source: leagues covered, what it does not hold, league-key and season formats, how to read the probabilities. |
| `list_leagues` | Every league covered (100 across 46 countries) with its key, country and seasons available. |
| `get_league_table` | Standings for one league season with form, expected points and a luck category; `view=luck` or `goals` for alternative rankings. |
| `get_results` | Finished matches of one league season with full-time and half-time scores and first-goal minute; filter by `team`, keep the latest N with `last`. |
| `get_fixtures` | Upcoming matches of one league with the model's calibrated probabilities. |
| `get_match` | One match in full, by slug: model probabilities, team ratings and goal-timing histograms. |
| `get_season_projection` | Title, top-four and bottom-three probabilities and points ranges from 10,000 simulations, refreshed daily. |
| `get_team` | One team's season: table row, match log, goals per 15-minute period and first-goal distribution. |
| `get_goal_timing` | Goals per 15-minute period for every team in a league season, with peak periods and league totals; pass `team` for one team. |
| `get_track_record` | The model's public calibration record: hit rate, Brier score and reliability buckets. |

The model is a public baseline (Dixon-Coles). It is calibrated, and
`get_track_record` shows how well; it does not beat the bookmaker market. These tools
carry no bookmaker odds. Opening and closing odds per bookmaker for 98 leagues,
2020-21 to 2025-26, are a separate paid download with a free sample at
[football-charts.com/data](https://www.football-charts.com/data).

## Changelog

- **0.8.0** — 100 leagues in 46 countries, and the UEFA Champions League as a cup (key `ucl`); `about_football_charts` now lists what the source holds outside these tools (live scores and closing odds are in the REST API on paid plans); `get_goal_timing` for a team returns `goals_scored` and `unassigned_goals`, and a goal is credited to a team only where the data decides it; a cup's empty projection carries the API's own note; a local install adds a link to the plans in the two error messages about an older season and the daily limit. No tool was added or removed.
- **0.7.0** — without a key the allowance is 50 calls/day per client (was 100 per IP for local installs, and one shared budget on the hosted URL): the hosted server now tells the API which client it is calling for, so each keyless client has its own count, and the limit message says how to add a free key (200/day). No tool changed.
- **0.6.0** — every answer links the football-charts.com page with the same data (`source_url`); `get_track_record` returns a calibration record (hit rate, Brier score, reliability buckets); descriptions say what each tool returns, with no instructions to the model, and each tool's title is also in `annotations.title`; outputs drop the site-only fields `roi_*`, `profit_*` and `gates`; `get_season_projection` explains a missing projection instead of failing output validation. Same ten tools and arguments.
- **0.5.0** — every tool has an `outputSchema` and returns `structuredContent`; descriptions rewritten from the consumer side (purpose → when to use a sibling instead → one example); `get_match` drops storage internals. The tool list is ~6k tokens (was ~3k) — the schemas are the cost. Two deliberate choices: `list_leagues` keeps its `list_` prefix because it enumerates everything rather than fetching one thing, and `league` stays a free string rather than an enum of the 93 keys (an enum would add ~700 tokens to every tool; `list_leagues` resolves a name in one call). Schema leaves are untyped so that an unexpected `null` never fails a call; the field types are what the API returns (numbers for counts and probabilities, ISO dates, `'home:away'` score strings).
- **0.4.1** — registry entry declares the hosted endpoint (`remotes`) so connector directories list it; `get_results` ordering wording clarified (chronological, `last=N` keeps the latest N).
- **0.4.0** — a key is optional: the API serves keyless callers at 300/day
  per IP (20/min) and its 429 says how to get a free key; `about` and
  `list_leagues` guidance updated; MCPB desktop-extension bundle
  (`manifest.json`, icon); registry `isRequired: false` for FC_API_KEY.
- **0.3.0** — descriptions rewritten for the model (when / returns / example);
  new `about_football_charts` orientation tool (keyless); `get_rankings`
  folded into `get_league_table` via `view`; `get_goal_timing` gains a
  `team` filter and `peak_bins` guidance; one structured log line per tool
  call on stderr (tool, ok, ms, key prefix — never arguments).
- 0.2.0 — hosted Streamable HTTP transport, read-only annotations, key
  accepted from header, path or query for registry gateways.

## Things to ask

- "Show me the Championship table ordered by expected points (xPTS) — who is running hot or cold?"
- "How does the 2. Bundesliga promotion race look after this weekend's 10,000 simulations?"
- "When does Flamengo usually score — early or late?"
- "Which team in Serie B hasn't conceded in the first 15 minutes?"
- "What is Football Charts' actual prediction track record this season?"

## Configuration

| Env var | Default | Purpose |
|---|---|---|
| `FC_API_KEY` | — (optional) | Your free or paid API key; without one the keyless allowance applies |
| `FC_API_BASE` | FC production API | Override for self-hosted/testing |

## Privacy Policy

This extension sends your tool requests (league keys, team names, seasons —
never your conversation) to football-charts.com's API over HTTPS. Requests
are rate-limited per IP; if you configure an API key, the key identifies
your account and its usage is counted per email address (all keys on one address together). No conversation content is
stored. Football Charts' privacy policy:
<https://www.football-charts.com/privacy>. Questions: contact@football-charts.com.

## Terms

Free for personal and research use with attribution
("Data by football-charts.com"). No resale of the data. Commercial use of the
paid tier: contact@football-charts.com.

## License

MIT (server code only). The data served by the football-charts.com API
remains © football-charts.com, provided under the terms at
https://www.football-charts.com/developers.

## Claude Code plugin

This repository is also a Claude Code plugin (`plugins/football-charts/`). It adds
the hosted MCP server above (no key needed) and the `football-data` skill:

```
/plugin install football-charts --marketplace ddevetak/footballcharts-mcp
```

## Cursor plugin

This repository is also a Cursor plugin (`.cursor-plugin/plugin.json`). It adds the
hosted MCP server above (no key needed) and a `football-data` skill that explains
the tools and the REST API. To try it locally, copy the repository to
`~/.cursor/plugins/local/football-charts`, reload Cursor, and check Customize for
the Football Charts MCP server and skill.

---

If `footballcharts-mcp` saves you time building football analysis or models, a ⭐ on [GitHub](https://github.com/ddevetak/footballcharts-mcp) helps other developers find it.
