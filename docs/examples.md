# Worked examples

## Premier League

**How close was the 2025/26 title race?** Arsenal finished on 85 points and Manchester City on 78. Their expected points totals were 78.8 and 77.0 respectively. That leaves a gap of 1.8 expected points.

[View the complete ChatGPT exchange](images/chatgpt-premier-league.png) · [Watch the demo](images/chatgpt-premier-league.gif) · [Open the league table](https://www.football-charts.com/rankings/england/premier-league/2025-2026/classic)

The recording was made on 30 December 2026 using a personal ChatGPT app connected to the [hosted server](setup.md#hosted-server). The listed ChatGPT app may return a table. Both formats answer the same question.

> Use Football Charts to compare points with expected points for all Premier League clubs in 2025/26. Which teams finished furthest above and below expectations?

| Team | Points | Expected points | Difference |
| --- | ---: | ---: | ---: |
| Sunderland | 54 | 38.9 | +15.1 |
| Arsenal | 85 | 78.8 | +6.2 |
| Manchester City | 78 | 77.0 | 0.0 |
| Chelsea | 52 | 63.4 | −11.4 |
| Wolves | 20 | 32.8 | −12.8 |

These five clubs illustrate the range. Values are rounded to one decimal place. Chelsea finished tenth despite having the fourth-highest expected points total.

### Reproduce the table and banner

1. Call `list_leagues` to check that `premier` includes `2025-2026`.
2. Call `get_league_table` with `{"league":"premier","season":"2025-2026"}`. Subtract `expected_points` from `points` for each club. For the interactive version, use [show_chart](tools.md#charts).
3. For the banner, call `get_results` with the same league and season. Sort all 380 fixtures by kickoff. For each club, award three points for a win, one for a draw and zero for a loss.
4. Subtract Manchester City’s cumulative points from Arsenal’s after the same number of games. The clubs were level on 70 after 33 matches each. After 38 they were seven points apart. The comparison follows games played, so postponed fixtures do not move one club ahead by an extra game.

The free API window rolls forward each season. The saved exchange stays available when the season moves into the archive.

## Claude

On 21 November 2026, Claude used the hosted connector to compare results with expected points early in the 2026/27 season.

> Which Premier League teams are running hot or cold on expected points this season, and what does that mean for the title race?

Claude called `get_league_table(league="premier", view="luck")` and `get_season_projection(league="premier")`.

![Claude's answer built on Football Charts data: Premier League teams running hot (Brighton 22 points vs 14.3 expected, Arsenal 27 vs 21.1) and cold (Manchester United 8 vs 16.7) after 10 games](images/claude-example.png)

The same projection put Arsenal's title chance at 80% after 10 games (10,000 simulations).

## Bundesliga

**Why are there 310 results in a 306-match season?** The 2025/26 German second division is a useful test for anyone building a training set.

Open [Football Charts in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6abd101a8358819189ff5cfd10b600e2) or [Football Charts in Claude](https://claude.ai/directory/connectors/football-charts), connect it and ask the following.

> Use Football Charts for Germany’s 2. Bundesliga in 2025/26 (germany2, 2025-2026). Sum the teams’ games played and divide by two. Now get just the last four results. Which stage are they from, and how many were 0:0 at half-time? Cite the source.

| Call | Check |
| --- | --- |
| `get_league_table` with `{"league":"germany2","season":"2025-2026"}` | The [table](https://api.football-charts.com/api/v1/leagues/germany2/table/?season=2025-2026) has 18 teams with 34 games each. Each game counts twice, so 18 × 34 ÷ 2 gives 306. |
| `get_results` with `{"league":"germany2","season":"2025-2026","last":4}` | The last four [results](https://api.football-charts.com/api/v1/leagues/germany2/results/?season=2025-2026) all have `stage=post`. Two were 0:0 at half-time. |

Use `stage=league` when training a regular-season model. In the full results, 89 of the 306 regular-season matches were scoreless at half-time, compared with two of the four playoff matches.

### Run the check locally

From the repository root, use [check-season.mjs](https://github.com/ddevetak/footballcharts-mcp/blob/main/examples/check-season.mjs) with Node.js 18 or newer. The REST check needs no dependencies or key.

```sh
node examples/check-season.mjs --rest
```

For the hosted MCP check, use the official SDK from the project dependencies. If you have already installed them, run just the second command.

```sh
npm ci
node examples/check-season.mjs
```

The script checks the stage split against the latest coverage file. An updated match count can change the result. Check the snapshot date before comparing two runs.

## xG coverage

**Do all 306 league matches have xG?** The [coverage CSV](https://www.football-charts.com/xg-data/coverage.csv) shows xG for both teams in 306 of the 310 stored results. It cannot identify which four games lack values. Filter by stage and check the fields on each match before using a regular-season sample.

To compare leagues without installing packages, run this command.

```sh
node examples/check-season.mjs --coverage
```

| Snapshot | Leagues with season code `2025-2026` | Complete paired xG | Partial | None |
| --- | ---: | ---: | ---: | ---: |
| 13 December 2026 | 78 | 7 | 43 | 28 |
| 30 December 2026 | 80 | 7 | 48 | 25 |

On 30 December, seven leagues had paired xG for every stored result.

- England’s Championship and League One each had 557 of 557.
- England’s Premier League, Italy’s Serie A and Spain’s LaLiga each had 380 of 380.
- Poland’s Ekstraklasa and Turkey’s Super Lig each had 306 of 306.

These counts exclude calendar-year season codes. Complete coverage of stored results does not establish that every scheduled fixture was stored. The CSV comparison keeps working after 2025/26 leaves the free match window. [Check another league or season](https://www.football-charts.com/xg-data).
