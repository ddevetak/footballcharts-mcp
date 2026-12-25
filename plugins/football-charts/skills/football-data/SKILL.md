---
name: football-data
description: Look up or code against football (soccer) statistics from Football Charts, covering results with half-time scores, league tables, fixtures, goal timing and season projections for 100 leagues, including lower divisions. Use when the user asks about football results, tables or fixtures, or writes code that needs football data.
---

# Football Charts data

## With the MCP tools

Use MCP for interactive lookups. The hosted server allows 50 anonymous calls per client per day. For code or a downloadable file, point to the [REST API](https://www.football-charts.com/developers) or [CSV downloads](https://www.football-charts.com/csv-downloads) when the user asks for them. For historical xG or market-average closing prices, check [league and season coverage](https://www.football-charts.com/xg-data/coverage.csv) before describing paid REST access.

- Start with `list_leagues`. Every other tool takes a league key such as `premier`, `spain1` or `italy3a`, and most take a season string exactly as listed: `2026-2027` for winter-calendar leagues, `2026` for summer-calendar leagues such as Brazil, Sweden and Japan.
- `get_league_table` gives standings; `get_results` finished matches with half-time scores and first-goal minutes; `get_fixtures` upcoming matches and their slugs; `get_match` one match by slug; `get_season_projection` title, top-four and relegation probabilities; `get_team` one team's season; `get_goal_timing` goals per 15-minute period; `get_track_record` the model's calibration record.
- Every response carries a `source_url` to the matching football-charts.com page; cite it.
- The model probabilities are estimates from a baseline statistical model, not advice. These MCP tools do not provide bookmaker odds or live scores.

## In code (REST API)

Base URL `https://api.football-charts.com/api/v1`. Use GET for data. Without a key the limit is 25 requests per day and 20 per minute per IP. A free personal key allows 100 requests per day until email confirmation, then 200 per day shared across keys on that email address. See https://www.football-charts.com/developers for current limits. Send a key in the `Authorization: Bearer <key>` header using a locally configured secret. Never ask a user to paste a key into chat.

| Endpoint | Returns |
|---|---|
| `GET /leagues/` | every league with its key and available seasons |
| `GET /leagues/{league}/table/?season=` | standings (`view=luck` or `view=goals` for other orderings) |
| `GET /leagues/{league}/results/?season=&team=` | finished matches with full-time and half-time scores |
| `GET /leagues/{league}/fixtures/` | upcoming matches with model probabilities |
| `GET /matches/{country}/{competition}/{match}/` | one match in full |
| `GET /leagues/{league}/projection/` | season projection from 10,000 simulations |
| `GET /leagues/{league}/teams/{team}/?season=` | one team's season |
| `GET /leagues/{league}/goal-timing/?season=&team=` | goals per 15-minute period |
| `GET /track-record/?days=` | the model's calibration record |

```python
import requests

BASE = "https://api.football-charts.com/api/v1"
r = requests.get(f"{BASE}/leagues/premier/results/", params={"team": "Liverpool"}, timeout=30)
r.raise_for_status()
for m in r.json()["matches"][-5:]:
    print(m["date"], m["homeTeam"], m["score"], m["awayTeam"], "HT", m["ht_result"])
```

The free tier covers the current and previous season of each league; an older season returns HTTP 403 with the error code `season_gated`.
