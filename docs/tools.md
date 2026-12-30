# Football data tools

Use `list_leagues` to find league keys and available seasons. For example, the Premier League uses `premier` and a season such as `2025-2026`. A calendar-year competition such as Brazil’s Série A uses `brazil1` and `2026`. Omit the season for the current one.

## Data tools

These ten read-only tools are available in the hosted server and the 0.8.0 npm package. The examples show the JSON arguments for each MCP tool. For a full workflow, see the [season check](examples.md#bundesliga).

| Tool | Example arguments | Result |
| --- | --- | --- |
| `about_football_charts` | `{}` | Coverage, exclusions, formats, model notes and access limits. |
| `list_leagues` | `{}` | Keys, countries, seasons, competition types and model availability. |
| `get_league_table` | `{"league":"premier","view":"luck"}` | Standings, form, points and expected points. Order by `classic`, `luck` or `goals`. |
| `get_results` | `{"league":"germany2","season":"2025-2026","last":4}` | Finished games in chronological order. Includes full-time and half-time scores and first-goal minute. Filter by team name or keep the latest 1–500 matches. |
| `get_fixtures` | `{"league":"sweden2"}` | Upcoming matches, kick-off times, slugs and model probabilities where available. |
| `get_match` | `{"slug":"<fixture slug>"}` | Use the exact slug from `get_fixtures` for match probabilities, team ratings and scoring patterns. |
| `get_team` | `{"league":"premier","team":"arsenal"}` | Season record, match log, timing, first goals and available statistical averages. Use a lowercase team slug with hyphens. |
| `get_goal_timing` | `{"league":"brazil1","team":"Flamengo"}` | Goals by 15-minute period. Omit the team to see the whole league. |
| `get_season_projection` | `{"league":"premier"}` | Daily estimates of title, top-four and bottom-three chances and points ranges from 10,000 simulations. |
| `get_track_record` | `{"days":90}` | Settled predictions, hit rate, Brier score and calibration buckets for a 1–365 day window. |

Successful calls include structured data and a source link. Tool schemas describe the output fields. Check missing values before calculating a total. A score such as `"1:0"` is a string, a date uses ISO format, and a missing statistic can be `null`.

## Charts

The **hosted server** adds `show_chart` in version 0.9.0. The 0.8.0 release on GitHub and npm provides the ten data tools above. Check your client's tool list if its release differs. A client with MCP Apps support can display the interactive chart. Other clients can use the returned rows.

To recreate the [README demo](examples.md#premier-league), call `show_chart` with these arguments.

```json
{
  "chart": "league_table",
  "league": "premier",
  "season": "2025-2026"
}
```

| Chart | What you see |
| --- | --- |
| `league_table` | Points as bars and expected points as marks on the same scale. |
| `season_projection` | Title, top-four and bottom-three probabilities. |
| `goal_timing` | The league’s scoring pattern or up to three teams side by side. |
| `match_probabilities` | Home win, draw and away win probabilities for upcoming matches. |
| `calibration` | Published probabilities compared with observed outcomes. |

The server fetches the underlying values directly. The `teams` filter takes team name substrings. Use `limit` for the number of rows or `days` for the calibration window. A regular data lookup does not automatically open a chart.

## Coverage

The hosted catalogue on 30 December 2026 listed **101 leagues in 46 countries**, including women’s competitions and lower divisions, plus the UEFA Champions League. The current catalogue is available through `list_leagues` or the [leagues endpoint](https://api.football-charts.com/api/v1/leagues/).

- **Champions League** uses `ucl` and type `cup`. Its table covers the league phase. Results also include qualifying and knockout matches. It has no model probabilities or season projection.
- **Expected goals (xG)** are team-level statistics. The source covers 68 leagues in recent seasons, with gaps. Consult the [coverage CSV](https://www.football-charts.com/xg-data/coverage.csv) before training a model. Per-match shots and xG require appropriate API access. [Free xG tables](https://www.football-charts.com/xg-tables) are available on the website.
- **Expected points (xPts)** estimate the points a team’s performances suggest. Subtract xPts from actual points to measure the gap. This difference alone cannot identify the cause.
- **Timing** can be incomplete. Compare `total` with `goals_scored` and check `unassigned_goals`. When goals are unassigned, report the coverage and avoid ranking the team’s peak. Keep tied peak periods together.
- **Scope** is team and match data. These tools exclude player xG, shot coordinates, live feeds, lineups and bookmaker odds. The [historical archive](https://www.football-charts.com/data) offers a separate sample and downloadable opening and closing odds by bookmaker.

### Reading the model

Football Charts publishes Dixon–Coles baseline probabilities before kickoff and scores them after the match. Use the calibrated probabilities when available. For home and away win probabilities expressed as fractions, the draw probability is `1 − home − away`. For a calibrated forecast, a group of predictions around 60% should happen roughly six times in ten over a large sample. Look at the size of each bucket. Lower Brier scores indicate better probability forecasts.

This baseline does not beat the bookmaker market. Football Charts publishes probabilities for analysis and provides no betting advice. An unavailable projection includes a note. Use the [public record](https://www.football-charts.com/track-record) to evaluate the results.

### REST, CSV and spreadsheets

For an [Understat](https://www.football-charts.com/alternatives/understat) or [FBref](https://www.football-charts.com/alternatives/fbref) alternative at team level, the [REST API](https://www.football-charts.com/developers) offers JSON and CSV without scraping. Check the [OpenAPI specification](https://api.football-charts.com/api/v1/openapi.json) for parameters.

CSV exports of tables, results and fixtures **require a key**. Add `?format=csv` to the endpoint or `&format=csv` after an existing query parameter. With `FC_API_KEY` set privately, you can download the current Premier League table.

```sh
curl -f -H "Authorization: Bearer $FC_API_KEY" \
  'https://api.football-charts.com/api/v1/leagues/premier/table/?format=csv'
```

To try Google Sheets without putting a key in a spreadsheet, import the public xG coverage report.

```text
=IMPORTDATA("https://www.football-charts.com/xg-data/coverage.csv")
```

For historical seasons and plan limits, see [keys and limits](setup.md#keys-and-limits).
