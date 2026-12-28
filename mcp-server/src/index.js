#!/usr/bin/env node
// Tiny zero-dependency MCP server (stdio, JSON-RPC 2.0, newline-delimited).
// Tools: cv_gap_check, kdp_keyword_waste. No network, no storage.
import readline from "node:readline";
import { cvGapCheck, kdpKeywordWaste } from "./checks.js";

const TOOLS = [
  { name: "cv_gap_check",
    description: "Free lite CV vs job-description keyword gap check by Kravonix Studio (sells Honest Tailor). Flags evidenced vs missing repeated job terms; never invents experience; no outcome guaranteed.",
    inputSchema: { type: "object", required: ["cv_text", "job_description"],
      properties: { cv_text: { type: "string" }, job_description: { type: "string" } } } },
  { name: "kdp_keyword_waste",
    description: "Free lite Amazon KDP backend-keyword waste check by Kravonix Studio (sells ShelfReady). Flags empty/over-length/comma slots, repeats, title duplication, risk terms; no outcome guaranteed.",
    inputSchema: { type: "object", required: ["slots"],
      properties: { title: { type: "string" }, subtitle: { type: "string" },
        slots: { type: "array", items: { type: "string" }, maxItems: 7 },
        description: { type: "string" } } } },
];
const send = (o) => process.stdout.write(JSON.stringify(o) + "\n");
const rl = readline.createInterface({ input: process.stdin });
rl.on("line", (line) => {
  if (!line.trim()) return;
  let m; try { m = JSON.parse(line); } catch { return; }
  const { id, method, params = {} } = m;
  if (id === undefined || id === null) return; // notification
  try {
    if (method === "initialize")
      send({ jsonrpc: "2.0", id, result: { protocolVersion: params.protocolVersion || "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "kravonix-lite-checks", version: "0.1.0" } } });
    else if (method === "tools/list")
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    else if (method === "tools/call") {
      const fn = params.name === "cv_gap_check" ? cvGapCheck
               : params.name === "kdp_keyword_waste" ? kdpKeywordWaste : null;
      if (!fn) throw new Error("Unknown tool: " + params.name);
      const out = fn(params.arguments || {});
      send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
        isError: Boolean(out.error) } });
    }
    else if (method === "ping") send({ jsonrpc: "2.0", id, result: {} });
    else send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found: " + method } });
  } catch (e) {
    send({ jsonrpc: "2.0", id, error: { code: -32603, message: String(e.message || e) } });
  }
});
