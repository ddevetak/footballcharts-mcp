// Node 18+. No credentials, no LLM and no saved match data.
// From this repo, run npm ci && node examples/check-season.mjs
// Or use plain Node without installing anything: node examples/check-season.mjs --rest
// To reproduce the league comparison alone: node examples/check-season.mjs --coverage
import { strict as assert } from 'node:assert';

const league = 'germany2';
const season = '2025-2026';
const csv = 'https://www.football-charts.com/xg-data/coverage.csv';
const rest = 'https://api.football-charts.com/api/v1/leagues/' + league + '/results/?season=' + season;

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(url + ' returned HTTP ' + response.status);
  return response;
}

async function fromMcp() {
  const { Client } = await import('@modelcontextprotocol/sdk/client/index.js');
  const { StreamableHTTPClientTransport } = await import('@modelcontextprotocol/sdk/client/streamableHttp.js');
  const client = new Client({ name: 'football-season-check', version: '1.0.0' });
  try {
    const endpoint = new URL('https://mcp.football-charts.com/mcp');
    await client.connect(new StreamableHTTPClientTransport(endpoint));
    const result = await client.callTool({ name: 'get_results', arguments: { league, season } });
    if (result.isError) throw new Error(result.content[0].text);
    return result.structuredContent;
  } finally {
    await client.close();
  }
}

// Only the suffix after the name is relevant. It contains unquoted codes and
// numbers, so a comma in a display name cannot shift a column we read.
function seasonRows(text) {
  const [header, ...rows] = text.trim().split(/\r?\n/);
  assert.equal(header, 'counted_date,country,league,league_code,season,current_at_count,results,both_xg,closing_1x2,both_xg_and_closing_1x2,missing_either_xg');
  const records = rows.map(row => row.split(',')).filter(fields => fields.at(-7) === season).map(fields => {
    const [results, both, , , missing] = fields.slice(-5).map(Number);
    assert.ok([results, both, missing].every(n => Number.isSafeInteger(n) && n >= 0));
    assert.ok(results > 0);
    assert.equal(both + missing, results);
    return { date: fields[0], code: fields.at(-8), results, both, missing };
  });
  assert.equal(new Set(records.map(r => r.date)).size, 1, 'Expected a single snapshot');
  assert.equal(new Set(records.map(r => r.code)).size, records.length, 'Duplicate league');
  return records;
}

const counts = seasonRows(await (await get(csv)).text());
if (process.argv.includes('--coverage')) {
  const full = counts.filter(r => r.missing === 0);
  const none = counts.filter(r => r.both === 0);
  console.log('Football Charts |', season, '| counted', counts[0].date);
  console.log(full.length, 'of', counts.length, 'leagues have xG for both teams in every stored result');
  for (const r of full) console.log(r.code, r.both, 'of', r.results);
  console.log(counts.length - full.length - none.length, 'with gaps |', none.length, 'without paired xG');
  console.log(csv);
} else {
  await checkMatches();
}

async function checkMatches() {
  const useRest = process.argv.includes('--rest');
  const data = useRest ? await (await get(rest)).json() : await fromMcp();
  assert.equal(data.league, league);
  assert.equal(data.season, season);
  const { matches } = data;
  assert.ok(matches?.length, 'No matches returned. Check the free season window.');
  assert.equal(matches.length, data.count, 'Incomplete results');
  assert.equal(new Set(matches.map(m => m.id)).size, data.count, 'Duplicate match ID');
  const coverage = counts.find(r => r.code === league);
  assert.ok(coverage, 'No coverage record for this league');
  assert.equal(coverage.results, data.count, 'Snapshot and live results differ. Check the count date.');
  console.log('Football Charts | 2. Bundesliga |', season, '|', useRest ? 'REST' : 'MCP');
  console.log(data.count, 'stored results');
  for (const stage of ['league', 'post']) {
    const rows = matches.filter(m => m.stage === stage);
    const known = rows.filter(m => /^\d+:\d+$/.test(m.ht_result));
    const nil = known.filter(m => m.ht_result === '0:0');
    console.log(stage, '|', rows.length, 'matches |', nil.length, 'of', known.length, 'known half-time scores were 0:0');
  }
  assert.ok(matches.every(m => ['league', 'post'].includes(m.stage)), 'Unexpected stage');
  console.log(coverage.date, '| xG for both teams in', coverage.both, 'of', coverage.results, 'results');
  console.log(coverage.missing, 'lack one or both values. The CSV cannot identify those matches.');
  console.log(rest);
  console.log(csv);
}
