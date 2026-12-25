import test from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { makeClient } from '../src/fc.js';
import { buildServer } from '../src/tools.js';

async function withMockFetch(status, payload, fn) {
  const prev = globalThis.fetch;
  globalThis.fetch = async () => ({
    ok: status >= 200 && status < 300,
    status,
    json: async () => payload,
  });
  try {
    return await fn();
  } finally {
    globalThis.fetch = prev;
  }
}

test('hosted MCP season_gated carries no pricing links, while stdio adds the informational pricing page', async () => {
  await withMockFetch(403, { error: { code: 'season_gated', message: 'gated' } }, async () => {
    const hosted = makeClient({ apiBase: 'https://api.football-charts.com/api/v1' });
    await assert.rejects(
      () => hosted.fcGet('/leagues/premier/results/', { season: '2022-2023' }),
      (e) => {
        assert.match(e.message, /outside the free window/);
        assert.doesNotMatch(e.message, /pricing|developers|http/i);
        return true;
      },
    );

    const stdio = makeClient({ apiBase: 'https://api.football-charts.com/api/v1', isStdio: true });
    await assert.rejects(
      () => stdio.fcGet('/leagues/premier/results/', { season: '2022-2023' }),
      (e) => {
        assert.match(e.message, /outside the free window/);
        assert.match(e.message, /https:\/\/www\.football-charts\.com\/football-api-pricing/);
        return true;
      },
    );
  });
});

test('stdio 429 adds informational developers link only when the API message lacks a URL', async () => {
  await withMockFetch(429, { error: { code: 'daily_limit', message: 'Daily limit reached.' } }, async () => {
    const hosted = makeClient({ apiBase: 'https://api.football-charts.com/api/v1' });
    await assert.rejects(() => hosted.fcGet('/leagues/'), (e) => !e.message.includes('football-charts.com'));

    const stdio = makeClient({ apiBase: 'https://api.football-charts.com/api/v1', isStdio: true });
    await assert.rejects(
      () => stdio.fcGet('/leagues/'),
      (e) => e.message.includes('https://www.football-charts.com/developers'),
    );
  });
});

test('about_football_charts reports 64 leagues for xG and keeps live scores and odds under held_outside_these_tools', async () => {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const mcpServer = buildServer({ transport: 'hosted' });
  const client = new Client({ name: 'test-client', version: '0.1.0' });
  await Promise.all([mcpServer.connect(serverTransport), client.connect(clientTransport)]);
  try {
    const res = await client.callTool({ name: 'about_football_charts', arguments: {} });
    const data = JSON.parse(res.content[0].text);
    assert.match(data.what, /64 leagues/);
    assert.ok(data.covers.some((c) => c.includes('64 leagues')));
    assert.equal(data.held_outside_these_tools.length, 2);
  } finally {
    await client.close();
    await mcpServer.close();
  }
});

test('get_goal_timing preserves partial coverage and withholds peaks after a team filter', async () => {
  const row = { team: 'Alpha', total: 1, goals_scored: 2, unassigned_goals: 1,
    bins: { '0-15': 1, '90+': 0 }, peak_goals: null, peak_bins: [], late_share_pct: null, first_half_pct: null };
  const payload = { league: 'premier', season: '2025-2026', note: 'Incomplete timing',
    stats: { total_goals: 4, unassigned_goals: 2 }, data: [row, { ...row, team: 'Beta' }] };
  await withMockFetch(200, payload, async () => {
    const [a, b] = InMemoryTransport.createLinkedPair();
    const server = buildServer({ transport: 'hosted' });
    const client = new Client({ name: 'timing-test', version: '1.0.0' });
    await Promise.all([server.connect(b), client.connect(a)]);
    try {
      const result = await client.callTool({ name: 'get_goal_timing',
        arguments: { league: 'premier', season: '2025-2026', team: 'alpha' } });
      assert.ok(!result.isError, result.content[0].text);
      for (const data of [JSON.parse(result.content[0].text), result.structuredContent]) {
        assert.deepEqual(data.data, [row]);
        assert.equal(data.stats.total_goals, 4);
        assert.equal(data.note, payload.note);
      }
    } finally {
      await client.close();
      await server.close();
    }
  });
});
