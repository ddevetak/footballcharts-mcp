# Connect Football Charts

Choose **hosted** for the charts shown in the [examples](examples.md). Choose **local** to run the MCP process on your own machine. Both read data from Football Charts over HTTPS. Neither needs a Football Charts key to get started.

## Hosted server

For clients that accept a Streamable HTTP URL, use this address.

```text
https://mcp.football-charts.com/mcp
```

Once connected, ask *“Use Football Charts to show the last five results in Sweden’s Superettan, including half-time scores.”* You should see finished matches and a source link. If your client can list tools, check for `list_leagues` and `get_results`.

### ChatGPT

Open [Football Charts in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6abd101a8358819189ff5cfd10b600e2), connect it and mention Football Charts in your question. The [Premier League recording](examples.md#premier-league) used a personal app connected to the hosted server. OpenAI reviews updates to the listed app separately, so it may give you the same data in a table. To reproduce the analysis without chart support, ask for points and expected points side by side.

### Claude on the web and mobile

Open the [Claude connector](https://claude.ai/directory/connectors/football-charts). To configure it manually, use **Settings → Connectors → Add custom connector** and paste the hosted URL. The available connector options depend on your Claude account and workspace.

### Claude Desktop

Open the `.mcpb` file from the [latest desktop release](https://github.com/ddevetak/footballcharts-mcp/releases/latest) and leave the API key field empty. The extension has its own release cycle. To run the npm package instead, put the [local configuration](#local-server) in `claude_desktop_config.json` and restart Claude Desktop.

### Claude Code

Connect directly to the hosted server.

```sh
claude mcp add --transport http football-charts https://mcp.football-charts.com/mcp
```

Alternatively, use the npm package over stdio.

```sh
claude mcp add football-charts -- npx -y footballcharts-mcp
```

To use the plugin with the `football-data` skill, register this repository as a marketplace in Claude Code and install the plugin from it. Choose one setup to avoid duplicate server entries.

```text
/plugin marketplace add ddevetak/footballcharts-mcp
/plugin install football-charts@football-charts
```

### Cursor

[Install in Cursor](https://cursor.com/en/install-mcp?name=football-charts&config=eyJ1cmwiOiJodHRwczovL21jcC5mb290YmFsbC1jaGFydHMuY29tL21jcCJ9) or add this entry to `.cursor/mcp.json`.

```json
{
  "mcpServers": {
    "football-charts": {
      "url": "https://mcp.football-charts.com/mcp"
    }
  }
}
```

For the local plugin and its `football-data` skill, copy the repository to `~/.cursor/plugins/local/football-charts`, reload Cursor and check **Customize** for the server and skill. The [plugin manifest](https://github.com/ddevetak/footballcharts-mcp/blob/main/.cursor-plugin/plugin.json) identifies the skill directory.

### VS Code

[Install in VS Code](https://vscode.dev/redirect/mcp/install?name=football-charts&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//mcp.football-charts.com/mcp%22%7D) or merge this entry into `.vscode/mcp.json`. VS Code uses a top-level `servers` object.

```json
{
  "servers": {
    "football-charts": {
      "type": "http",
      "url": "https://mcp.football-charts.com/mcp"
    }
  }
}
```

### Inspect the tools

Browse the [Glama listing](https://glama.ai/mcp/servers/ddevetak/footballcharts-mcp) or test the public URL in [MCP Inspector](https://glama.ai/mcp/inspector). Use the keyless URL for third-party tools.

## Local server

The [npm package](https://www.npmjs.com/package/footballcharts-mcp) requires Node.js 18 or newer. A local MCP client starts the process and communicates over standard input and output. For clients that read `mcpServers`, use this configuration.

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

For local development in a clone with dependencies installed, run `node src/index.js` for stdio or `node src/http.js` for HTTP. Run `node --test test/unit.test.mjs` for the offline unit tests.

| Environment variable | Default | Purpose |
| --- | --- | --- |
| `FC_API_KEY` | Unset | Pass your key to the local process through the client's private environment settings. |
| `FC_API_BASE` | `https://api.football-charts.com/api/v1` | Override the upstream API for testing or self-hosting. Use a trusted endpoint. |

## Keys and limits

Both free options cover the current and previous season of each league. Check the [developer page](https://www.football-charts.com/developers) for current limits and historical access.

| Access | Daily allowance | Per minute |
| --- | --- | --- |
| No key | 50 per client | 20 |
| Free personal key | 100 before email confirmation, 200 after | 60 |

Keys registered to the same email address share the daily allowance. A tool can make more than one API request. With an HTTP 429 response, wait for the limit to reset before retrying.

[Request a free key](https://www.football-charts.com/developers#key) or replace the example address below with your own. This POST registers a key and triggers an email. Save the returned key privately and follow the confirmation link.

```sh
curl -X POST https://api.football-charts.com/api/v1/keys/register/ \
  -H 'Content-Type: application/json' \
  -d '{"email":"you@example.com"}'
```

For HTTP clients, prefer an `Authorization: Bearer fc_your_key_here` header on requests to the hosted URL. A connector with only a URL field can use `https://mcp.football-charts.com/fc_your_key_here/mcp`. Treat the entire URL as a secret. Keep keys out of prompts, screenshots, shared settings and version control.

## Privacy

The server sends tool arguments such as league keys, team names and seasons to the Football Charts API. It does not need your full conversation. Keyless rate limiting uses the client IP. With a key, usage counts against the address that registered it. See the [privacy policy](https://www.football-charts.com/privacy) for data retention and deletion requests.

## Terms

The [MIT license](https://github.com/ddevetak/footballcharts-mcp/blob/main/LICENSE) covers the server code. Football Charts data has [separate terms](https://www.football-charts.com/terms). Credit **Data by football-charts.com** for permitted personal and research use. Do not resell raw data. For a public app, bot or channel, check the [commercial display rules](https://www.football-charts.com/developers#pricing) or [contact Football Charts](mailto:contact@football-charts.com).
