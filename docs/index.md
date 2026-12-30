# Football Charts MCP and API

Ask an AI assistant about football results, expected points, scoring patterns and season projections. The [Football Charts](https://www.football-charts.com) hosted MCP server supports **101 leagues across 46 countries** and the UEFA Champions League. You can try it without a key.

## Start here

| Goal | Guide |
| --- | --- |
| Connect an assistant or run a local server | [Setup, keys and limits](setup.md) |
| Choose a data tool or draw a chart | [Tool reference and coverage](tools.md) |
| Reproduce a title race or check a season | [Worked examples](examples.md) |

## Hosted Keyless MCP Endpoint

Use this URL in clients that support Streamable HTTP.

```text
https://mcp.football-charts.com/mcp
```

[Client-specific configurations](setup.md#hosted-server) · [Source and demo](https://github.com/ddevetak/footballcharts-mcp) · [Release history](https://github.com/ddevetak/footballcharts-mcp/blob/main/CHANGELOG.md)

## Overview

The API provides results, standings, 15-minute scoring patterns, Dixon–Coles probabilities and daily season projections from 10,000 simulations. [Historical odds archives](https://www.football-charts.com/data) are available separately.

- **Homepage:** [https://www.football-charts.com](https://www.football-charts.com)
- **Daily Match Predictions:** [https://www.football-charts.com/predictions](https://www.football-charts.com/predictions)
- **Global Team Attack/Defence Rankings:** [https://www.football-charts.com/rankings](https://www.football-charts.com/rankings)
- **Developer & API Hub:** [https://www.football-charts.com/developers](https://www.football-charts.com/developers)
- **Simplified Chinese API Docs (中文接口文档):** [https://www.football-charts.com/zh-cn/developers](https://www.football-charts.com/zh-cn/developers)
- **Simplified Chinese Stoppage-Time Open Dataset (中文开放数据集):** [https://www.football-charts.com/zh-cn/dataset](https://www.football-charts.com/zh-cn/dataset)
- **Open dataset (results and goal timing, CC BY 4.0, DOI):** [https://doi.org/10.5281/zenodo.22295583](https://doi.org/10.5281/zenodo.22295583)
- **Interactive Dixon–Coles & Shot-xG Calculator:** [https://www.football-charts.com/tools/dixon-coles-calculator](https://www.football-charts.com/tools/dixon-coles-calculator)
- **Public Calibration Track Record:** [https://www.football-charts.com/track-record](https://www.football-charts.com/track-record)
