# ![Football Charts MCP — 2025/26 赛季英超阿森纳与曼城的积分差](docs/images/football-charts-mcp.svg)

[English](README.md) · **简体中文** · [在 ChatGPT 中试用](https://chatgpt.com/plugins/plugin_asdk_app_6abd101a8358819189ff5cfd10b600e2) · [在 Claude 中试用](https://claude.ai/directory/connectors/football-charts)

通过 Football Charts 查询 **46 个国家和地区的 101 个足球联赛**，包括中超、女足和低级别联赛。还可查询欧冠。无需 API 密钥即可试用。

> 请用 Football Charts 比较 2025/26 赛季英超各队的实际积分与预期积分。

<p align="center">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/chatgpt-premier-league.png">
  <img src="docs/images/chatgpt-premier-league.gif" alt="ChatGPT 调用 Football Charts，对比英超各队的实际积分与预期积分。">
</picture>
</p>

阿森纳领先曼城 7 分，两队的预期积分只差 1.8 分。演示使用连接托管服务器的个人版 ChatGPT 应用，应用目录中的版本可能以表格显示结果。[查看静态图](docs/images/chatgpt-premier-league.png) · [复现分析（英文）](docs/examples.md#premier-league)

- **中文接口文档（含 Python 示例与 CSV 样例）：** [https://www.football-charts.com/zh-cn/developers?ref=github](https://www.football-charts.com/zh-cn/developers?ref=github)
- **开放数据集（92 个联赛补时进球占比排名，CC BY 4.0）：** [https://www.football-charts.com/zh-cn/dataset?ref=github](https://www.football-charts.com/zh-cn/dataset?ref=github)
- **完整历史赛季 API 与学术申请（中文）：** [https://www.football-charts.com/zh-cn/pricing?ref=github](https://www.football-charts.com/zh-cn/pricing?ref=github)

点击 [GitHub 仓库](https://github.com/ddevetak/footballcharts-mcp)中的 **Star**，即可收藏这些示例。

## 1. 免安装、免密钥直接连接（Streamable HTTP 托管端点）

无需在本地安装 Node.js，也无需申请 API 密钥（托管端点不用密钥时每个客户端每天 50 次调用；在[中文开发者页面](https://www.football-charts.com/zh-cn/developers?ref=github)用邮箱注册免费密钥后，确认邮箱前每天 100 次，确认后每天 200 次，供个人使用，同一邮箱的所有密钥合计）：

```json
{
  "mcpServers": {
    "football-charts": {
      "url": "https://mcp.football-charts.com/mcp"
    }
  }
}
```

如果已有免费密钥（`fc_...`），可将 URL 设为 `https://mcp.football-charts.com/fc_你的密钥/mcp`。

## 2. 本地通过 `npx` 运行

```json
{
  "mcpServers": {
    "football-charts": {
      "command": "npx",
      "args": ["-y", "footballcharts-mcp"]
    }
  }
}
```

国内网络可配合 npm 镜像源：

```bash
npx --registry=https://registry.npmmirror.com -y footballcharts-mcp
```

## 3. 工具列表（全部只读）

| 工具名 | 说明 |
|---|---|
| `about_football_charts` | 数据覆盖范围、赛季字符串写法与免费额度说明 |
| `list_leagues` | 101 个联赛和欧冠的代码与可查询赛季 |
| `get_results` | 已完赛比赛：全场比分、半场比分、首个进球分钟数 |
| `get_goal_timing` | 每 15 分钟进球分布（含 `45+` 与 `90+` 补时阶段） |
| `get_league_table` | 联赛积分榜：积分、胜平负、进失球、近期状态 |
| `get_team` | 单支球队单赛季：积分榜位置、比赛记录、进球时间统计 |
| `get_fixtures` | 未来赛程 |
| `get_match` | 单场比赛详情、球队评分与赛果概率 |
| `get_season_projection` | 赛季排名蒙特卡洛模拟（每天 10,000 次模拟更新） |
| `get_track_record` | 模型预测记录、命中率和校准情况 |

托管服务器还提供 `show_chart`。支持 MCP Apps 的客户端可以直接显示图表。[工具与数据覆盖范围（英文）](docs/tools.md) · [安装指南（英文）](docs/setup.md) · [更新记录](CHANGELOG.md)

## 许可证

代码采用 MIT 许可证开源；接口与开放数据集返回的数据归 football-charts.com 所有，遵循 [中文开发者文档](https://www.football-charts.com/zh-cn/developers?ref=github) 中的署名要求（`"Data by football-charts.com"`）。
