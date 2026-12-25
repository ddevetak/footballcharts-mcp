#!/usr/bin/env node
// MCP server for football-charts.com — stdio transport (npx / Claude Desktop).
//
// 10 read-only tools (9 data + 1 orientation) over the developer API (/api/v1/).
// A key is OPTIONAL since 0.4.0: without one the API serves 50 calls/day per
// client (20/min; 2026-11-10); FC_API_KEY lifts that to 200/day. All 100 leagues, current
// + previous season, no betting odds. FC publishes probabilities and a settled
// track record, not tips.
//
// Tool definitions live in ./tools.js, shared with the hosted HTTP server
// (./http.js) so the two doors can never expose different tools.

import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { buildServer } from './tools.js';

const server = buildServer({ apiKey: process.env.FC_API_KEY || '', transport: 'stdio' });

const transport = new StdioServerTransport();
await server.connect(transport);
console.error('football-charts MCP server running (stdio)');
