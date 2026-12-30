# Football Charts MCP changelog

This history covers the server in this repository. The [hosted server](docs/tools.md#charts) and the [desktop extension](https://github.com/ddevetak/footballcharts-mcp/releases) can be on different versions.

## 0.8.0

- Expanded to 100 leagues in 46 countries, plus the UEFA Champions League as a cup (`ucl`). No change to the ten tools.
- `about_football_charts` distinguishes data available through other products, including paid REST access to live scores and closing odds.
- `get_goal_timing` returns `goals_scored` and `unassigned_goals` when filtering by team. It only credits goals that can be attributed to that team.
- A missing cup projection carries the API's explanation. Local installs link to plans when a season is outside the free window or the daily limit is reached.

## 0.7.0

- Updated the keyless allowance to 50 calls per client per day. Previously local installs had 100 per IP and hosted users shared a budget.
- The hosted server passes client information to the API for separate counting. Limit messages explain how to get a free key for 200 daily calls. No tool changes.

## 0.6.0

- Added `source_url` to link each response to its source page. Updated `get_track_record` to return hit rates, Brier scores and reliability buckets. The total remained ten tools with the same arguments.
- Moved titles into `annotations.title` as well. Descriptions explain outputs without instructions to the model.
- Dropped website-only `roi_*`, `profit_*` and `gates` fields. Missing season projections now include an explanation instead of failing validation.

## 0.5.0

- Added `outputSchema` and `structuredContent` to every tool. Rewrote descriptions around purpose, related tools and a worked example. Removed storage internals from `get_match`.
- Schemas increased the tool list from roughly 3,000 to 6,000 tokens. Kept `list_leagues` as an enumeration tool and `league` as a free string. Enumerating the 93 keys in schemas would have added about 700 tokens.
- Kept leaf types flexible for unexpected nulls. The API returns numbers for counts and probabilities, ISO dates and score strings such as `1:0`.

## 0.4.1

- Declared hosted `remotes` in the registry entry for connector directories. Clarified chronological result ordering and `last=N`.

## 0.4.0

- Made keys optional. The original keyless allowance was 300 requests per IP per day and 20 per minute. See the [current limits](docs/setup.md#keys-and-limits).
- Updated HTTP 429 guidance, source information and league discovery. Added an MCPB desktop bundle with a manifest and icon. Marked `FC_API_KEY` optional in the registry.

## 0.3.0

- Reworked descriptions for model use. Added keyless `about_football_charts`, folded `get_rankings` into `get_league_table` via `view`, and added the `team` filter and `peak_bins` guidance to goal timing.
- Added one structured stderr entry per tool call with tool name, success, latency and key prefix. Arguments are omitted.

## 0.2.0

- Added hosted Streamable HTTP and read-only annotations. Registry gateways could pass a key in a header, path or query.
