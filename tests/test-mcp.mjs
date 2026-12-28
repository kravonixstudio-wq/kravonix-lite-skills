import { spawn } from "node:child_process";
import assert from "node:assert";
const p = spawn("node", ["src/index.js"], { cwd: new URL("../mcp-server/", import.meta.url).pathname });
let buf = ""; const pending = new Map();
p.stdout.on("data", d => { buf += d; let i;
  while ((i = buf.indexOf("\n")) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1);
    if (!line.trim()) continue; const m = JSON.parse(line);
    if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } } });
let id = 0;
const call = (method, params) => new Promise(r => { const my = ++id; pending.set(my, r);
  p.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: my, method, params }) + "\n"); });

const init = await call("initialize", { protocolVersion: "2024-11-05" });
assert.equal(init.result.serverInfo.name, "kravonix-lite-checks");
const list = await call("tools/list", {});
assert.deepEqual(list.result.tools.map(t => t.name), ["cv_gap_check", "kdp_keyword_waste"]);
// Fictional sample data, labelled fictional.
const cv = await call("tools/call", { name: "cv_gap_check", arguments: {
  cv_text: "Fictional Sara: built Excel dashboards, Excel reporting, SQL queries for a student project.",
  job_description: "Need Excel and SQL. Excel reporting, SQL analysis, Python automation, Python scripts." } });
const cvOut = JSON.parse(cv.result.content[0].text);
assert.ok(cvOut.evidenced_terms.includes("excel") && cvOut.evidenced_terms.includes("sql"));
assert.ok(cvOut.missing_terms_add_only_if_true_or_treat_as_gap.includes("python"));
const kdp = await call("tools/call", { name: "kdp_keyword_waste", arguments: {
  title: "Halfway Home", subtitle: "A Sweet Cowboy Romance",
  slots: ["cowboy romance small town", "cowboy romance ranch", "cowboy romance, western", "", "x".repeat(60)] } });
const kOut = JSON.parse(kdp.result.content[0].text);
assert.equal(kOut.slots_used, "4/7");
assert.deepEqual(kOut.empty_slots, [4, 6, 7]);
assert.equal(kOut.over_50_chars.length, 1);
assert.deepEqual(kOut.slots_with_commas, [3]);
assert.ok(kOut.title_subtitle_duplicates_in_backend.includes("cowboy"));
const bad = await call("tools/call", { name: "kdp_keyword_waste", arguments: { slots: [] } });
assert.equal(bad.result.isError, true);
p.kill();
console.log("ALL MCP TESTS PASS");
