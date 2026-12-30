# ![Football Charts MCP — Arsenal and Manchester City were level after 33 games in 2025/26. Arsenal finished seven points ahead.](docs/images/football-charts-mcp.svg)

<p align="center">
  <strong>101 football leagues · 46 countries</strong> · No&nbsp;API&nbsp;key&nbsp;needed
</p>
<p align="center">
  <a href="https://chatgpt.com/plugins/plugin_asdk_app_6abd101a8358819189ff5cfd10b600e2"><strong>ChatGPT</strong></a> &nbsp;·&nbsp;
  <a href="https://claude.ai/directory/connectors/football-charts"><strong>Claude</strong></a> &nbsp;·&nbsp;
  <a href="#connect">Setup</a> &nbsp;·&nbsp;
  <a href="README.zh-CN.md">简体中文</a>
</p>

> Show a chart of the 2025/26 Premier League table with points and expected points. Use Football Charts.

<p align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/chatgpt-premier-league.png">
  <img src="docs/images/chatgpt-premier-league.gif" alt="ChatGPT calls Football Charts and plots points against expected points. Sunderland earned 54 points against 38.9 expected, the largest positive gap in the league.">
</picture>
</p>

**Arsenal won by seven points.** On expected points, the gap to Manchester City was just **1.8**.

*Personal ChatGPT app on the hosted server. The listed app may show a table.* [Still image](docs/images/chatgpt-premier-league.png) · [Check the numbers](docs/examples.md#premier-league)

## Try a question

The [Football Charts MCP server](https://www.football-charts.com/mcp) connects AI assistants to football (soccer) data through the Model Context Protocol. The tools return a source link with the data.

| Explore | Ask Football Charts |
| --- | --- |
| Expected points | Which Championship clubs would climb the most if we ranked them by expected points? |
| Season projections | Which Bundesliga teams face the highest risk of finishing in the bottom three? |
| Goal timing | When does Flamengo score most often? Show me the 15-minute breakdown. |
| Lower divisions | Who leads Sweden’s Superettan, and what were their last five results? |
| Model accuracy | How often did home teams win when the model gave them about a 60% chance? |

[See a Claude example](docs/examples.md#claude) · [Reproduce a 2. Bundesliga analysis](docs/examples.md#bundesliga) · [Check xG coverage](docs/examples.md#xg-coverage)

## Connect

For a client that supports Streamable HTTP, paste this hosted server URL.

```text
https://mcp.football-charts.com/mcp
```

<details>
<summary><strong>ChatGPT</strong></summary>

Open [Football Charts in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6abd101a8358819189ff5cfd10b600e2), select **Connect** if prompted, then try one of the questions above. Mention Football Charts in the prompt. [Chart availability](docs/tools.md#charts) depends on the app and client.

</details>

<details>
<summary><strong>Claude</strong> · web, mobile and desktop</summary>

Open the [Claude connector](https://claude.ai/directory/connectors/football-charts) or add the hosted URL in **Settings → Connectors → Add custom connector**. For Claude Desktop, open the `.mcpb` file from [Releases](https://github.com/ddevetak/footballcharts-mcp/releases/latest) or use the [manual configuration](docs/setup.md#claude-desktop).

</details>

<details>
<summary><strong>Claude Code</strong></summary>

```sh
claude mcp add football-charts -- npx -y footballcharts-mcp
```

For the hosted server and the `football-data` skill together, see the [Claude Code plugin](docs/setup.md#claude-code).

</details>

<details>
<summary><strong>Cursor</strong></summary>

[Install the hosted server in Cursor](https://cursor.com/en/install-mcp?name=football-charts&config=eyJ1cmwiOiJodHRwczovL21jcC5mb290YmFsbC1jaGFydHMuY29tL21jcCJ9) or use the [Cursor plugin](docs/setup.md#cursor) for the server and the `football-data` skill.

</details>

<details>
<summary><strong>VS Code</strong></summary>

[Install the hosted server in VS Code](https://vscode.dev/redirect/mcp/install?name=football-charts&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//mcp.football-charts.com/mcp%22%7D) or [add it manually](docs/setup.md#vs-code).

</details>

<details>
<summary><strong>Local server</strong> · Node.js 18 or newer</summary>

```sh
npx -y footballcharts-mcp
```

This starts a local stdio server. It still fetches data from Football Charts. See the [client configuration](docs/setup.md#local-server) and [npm package](https://www.npmjs.com/package/footballcharts-mcp).

</details>

[Setup guide](docs/setup.md) · [Keys and limits](docs/setup.md#keys-and-limits) · [REST API and CSV](https://www.football-charts.com/developers)

## Coverage and tools

Explore the current and previous seasons across women’s leagues, men’s leagues and lower divisions for free. Team expected goals (xG) and expected points (xPts) vary by competition and season. The hosted server also offers charts and daily projections from 10,000 simulations.

<details>
<summary><strong>Browse the ten read-only data tools</strong></summary>

| Task | Tools |
| --- | --- |
| Find competitions and seasons | `about_football_charts` · `list_leagues` |
| Compare teams | `get_league_table` · `get_team` |
| Check scores and schedules | `get_results` · `get_fixtures` · `get_match` |
| Study scoring patterns | `get_goal_timing` |
| Explore projections and accuracy | `get_season_projection` · `get_track_record` |

</details>

[Tool reference](docs/tools.md) · [Hosted charts](docs/tools.md#charts) · [Data coverage](docs/tools.md#coverage) · [Changelog](CHANGELOG.md)

---

[MIT license](LICENSE) for the server code. For personal research, credit “Data by [football-charts.com](https://www.football-charts.com)”. No resale of data. [Terms](https://www.football-charts.com/terms) · [Privacy](docs/setup.md#privacy) · [Report an issue](https://github.com/ddevetak/footballcharts-mcp/issues)

If Football Charts helped your project, [star the repository](https://github.com/ddevetak/footballcharts-mcp) to help other developers find it.
