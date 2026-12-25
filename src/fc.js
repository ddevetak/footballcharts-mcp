// Thin client for the football-charts.com developer API (/api/v1/).
// The MCP layer never talks to the database — only to the keyed public API,
// so the MCP server can be open source while the data stays server-side.
//
// The key is passed IN, not read from the environment: the stdio server has
// one key for its whole life, but the hosted HTTP server serves many callers
// and must bind a key per request. A module-level key would leak one caller's
// quota — or data — into another's session.

import { AsyncLocalStorage } from 'node:async_hooks';

const DEFAULT_BASE = 'https://api.football-charts.com/api/v1';

// Which tool is on the stack, so fcGet can name it to the API in X-FC-Tool.
// AsyncLocalStorage and not a module-level variable: the hosted HTTP server
// handles many callers at once, and a plain variable would attribute one
// caller's request to whichever tool another caller entered last.
const toolContext = new AsyncLocalStorage();

/** Run `fn` with `name` recorded as the tool behind any API call it makes. */
export function withTool(name, fn) {
  return toolContext.run(name, fn);
}

export function makeClient({ apiKey = '', apiBase, client = null, isStdio = false } = {}) {
  const base = (apiBase || process.env.FC_API_BASE || DEFAULT_BASE).replace(/\/$/, '');

  async function fcGet(path, params = {}) {
    const url = new URL(base + path);
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    }
    // No key → no Authorization header: the API serves keyless MCP callers at
    // a small per-client budget (50 calls/day, 20/min; 100/day until
    // 2026-11-10) and its 429 says how to get a free key.
    const headers = { Accept: 'application/json', 'User-Agent': 'footballcharts-mcp/0.7' };
    // Names the tool behind this call so usage can be read per tool rather
    // than as one undifferentiated MCP total. Server-side it is treated as
    // untrusted input: matched against the known tool list, else discarded.
    const tool = toolContext.getStore();
    if (tool) headers['X-FC-Tool'] = tool;
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
    // The hosted server serves every ChatGPT / Claude user from one egress
    // address; without this the API's per-IP keyless budget would be shared
    // by all of them. The secret identifies the service, not a user, so it
    // may come from the environment. Unset → ordinary keyless call.
    //
    // 2026-11-10: with the secret the server also says who it is calling for
    // (the caller's address and which assistant it is), so the API can give
    // each keyless client of the hosted URL its own daily allowance instead
    // of one budget that a single script could use up. The API believes these
    // two headers only together with the secret.
    const serviceSecret = (process.env.FC_MCP_SERVICE_SECRET || '').trim();
    if (!apiKey && serviceSecret) {
      headers['X-FC-MCP-Secret'] = serviceSecret;
      if (client?.ip) headers['X-FC-MCP-Client-IP'] = client.ip;
      if (client?.ref) headers['X-FC-MCP-Client'] = client.ref;
    }
    const res = await fetch(url, {
      headers: {
        ...headers,
      },
    });
    let body;
    try {
      body = await res.json();
    } catch {
      throw new Error(`football-charts API returned ${res.status} with a non-JSON body`);
    }
    if (!res.ok) {
      const err = body?.error || {};
      if (err.code === 'season_gated') {
        const baseMsg = 'That season is outside the free window, which covers the current and previous season of each league. list_leagues shows the exact season strings available.';
        const stdioHint = isStdio
          ? ' Historical seasons back to 2015, per-match xG and closing odds: https://www.football-charts.com/football-api-pricing'
          : '';
        throw new Error(baseMsg + stdioHint);
      }
      const msg = err.message || `football-charts API error ${res.status} (${err.code || 'unknown'})`;
      if (isStdio && res.status === 429 && !msg.includes('football-charts.com')) {
        throw new Error(`${msg} Free keys and plans: https://www.football-charts.com/developers`);
      }
      throw new Error(msg);
    }
    return body;
  }

  // Kept for API compatibility with 0.3 callers; a key is optional since 0.4.
  function requireKey() {}

  return { fcGet, requireKey, base };
}
