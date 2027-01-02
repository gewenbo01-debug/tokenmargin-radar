import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PRICING } from "../src/config.js";
import { estimateAllModels, isDeepSeekPeakUtc, LLM_MODELS, optimizeModelRoute } from "../src/models.js";
import { handleNodeRequest } from "../src/router.js";
import { buildZipBuffer, issueKitToken, parseUsdcTransfersFromReceipt, verifyKitToken } from "../src/txVerifier.js";

console.log("1) Unit test: LLM pricing math & 3-tier route optimizer...");
assert.equal(LLM_MODELS.length, 15);
const est = estimateAllModels({ inputTokens: 10000, outputTokens: 1500, callsPerDay: 500, cachedRatio: 0.5, batch: false });
assert.equal(est.models.length, 15);
const g38 = est.models.find((m) => m.id === "gemini-3.8-flash");
assert.equal(g38.pricingRatesPer1M.input, 1.5);
assert.equal(g38.pricingRatesPer1M.output, 7.5);
const gLite = est.models.find((m) => m.id === "gemini-3.5-flash-lite");
assert.equal(gLite.pricingRatesPer1M.input, 0.3);
assert.equal(gLite.pricingRatesPer1M.output, 2.5);
assert.ok(est.summary.maxMonthlySavingsVsGpt4oUsd > 0);
const batchEst = estimateAllModels({ inputTokens: 10000, outputTokens: 1500, callsPerDay: 500, cachedRatio: 0, batch: true });
const opusBatch = batchEst.models.find((m) => m.id === "claude-opus-4");
const opusStd = estimateAllModels({ inputTokens: 10000, outputTokens: 1500, callsPerDay: 500, cachedRatio: 0, batch: false }).models.find((m) => m.id === "claude-opus-4");
assert.ok(opusBatch.monthlyCostUsd < opusStd.monthlyCostUsd * 0.55);

const routePlan = optimizeModelRoute({ task: "coding", monthlyBudgetUsd: 100, inputTokens: 8000, outputTokens: 1500 });
assert.ok(routePlan.recommendedTiers.tier1_fastRouter.id);
assert.ok(routePlan.economics.capacityMultiplier >= 1);

assert.equal(isDeepSeekPeakUtc(new Date("2026-12-25T02:00:00Z")), true);
assert.equal(isDeepSeekPeakUtc(new Date("2026-12-25T05:00:00Z")), false);
assert.equal(isDeepSeekPeakUtc(new Date("2026-12-26T02:00:00Z")), false);
const dsOffPeak = estimateAllModels({ inputTokens: 1000000, outputTokens: 1000000, callsPerDay: 1, cachedRatio: 0, window: "off-peak" }).models.find((m) => m.id === "deepseek-flash");
const dsPeak = estimateAllModels({ inputTokens: 1000000, outputTokens: 1000000, callsPerDay: 1, cachedRatio: 0, window: "peak" }).models.find((m) => m.id === "deepseek-flash");
assert.equal(dsOffPeak.costPerCallUsd, 0.75);
assert.equal(dsPeak.costPerCallUsd, 1.5);

console.log("2) Unit test: ZIP archive structure, HMAC license & USDC transfer log parser...");
const zipBuf = buildZipBuffer();
assert.equal(zipBuf.readUInt32LE(0), 0x04034b50);
assert.ok(zipBuf.includes("tokenmargin-pro-kit/node/cost-guard.mjs"));
assert.ok(zipBuf.includes("tokenmargin-pro-kit/python/cost_guard.py"));
assert.equal(zipBuf.readUInt32LE(zipBuf.length - 22), 0x06054b50);

const tok = issueKitToken({ payer: "0xabc", chain: "base", txHash: "0x" + "1".repeat(64), amountUsdc: PRICING.kitUsd });
assert.equal(verifyKitToken(tok).valid, true);
assert.equal(verifyKitToken(tok + "x").valid, false);

const parsed = parseUsdcTransfersFromReceipt(
  {
    status: "0x1",
    logs: [
      {
        address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
        topics: [
          "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",
          "0x0000000000000000000000001111111111111111111111111111111111111111",
          "0x000000000000000000000000240C74A953Fc04Fe8cD713c68b53e94d9b449F8C",
        ],
        data: "0x" + (19000000).toString(16),
      },
    ],
  },
  "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  "0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C"
);
assert.equal(parsed.length, 1);
assert.equal(parsed[0].amountUsdc, 19);

console.log("3) Integration test: HTTP routes, HEAD, 402-first, ZIP download & MCP...");
const server = http.createServer((req, res) => handleNodeRequest(req, res));
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

try {
  const headHome = await fetch(`${base}/`, { method: "HEAD" });
  assert.equal(headHome.status, 200);

  const headMcp = await fetch(`${base}/.well-known/mcp.json`, { method: "HEAD" });
  assert.equal(headMcp.status, 200);
  const mcpManifest = await (await fetch(`${base}/.well-known/mcp.json`)).json();
  assert.equal(mcpManifest.name, "io.github.gewenbo01-debug/tokenmargin-radar");
  assert.equal(mcpManifest.version, "1.0.2");
  const serverCard = await fetch(`${base}/.well-known/mcp/server-card.json`);
  assert.equal(serverCard.status, 200);
  const apiCat = await fetch(`${base}/.well-known/api-catalog`);
  assert.equal(apiCat.status, 200);

  const home = await fetch(`${base}/`);
  assert.equal(home.status, 200);
  const homeHtml = await home.text();
  assert.ok(homeHtml.includes("glama.ai/mcp/connectors/io.github.gewenbo01-debug/tokenmargin-radar"));

  for (const slug of [
    "claude-sonnet-4-vs-gpt-4o",
    "deepseek-v3-vs-claude-haiku",
    "deepseek-peak-vs-off-peak",
    "gemini-2-5-pro-vs-claude-opus-4",
    "prompt-caching-vs-standard",
    "batch-api-50pct-savings",
    "openai-skydive-vs-kalino-tokenmargin",
    "gemini-flash-2027-price-hike-alternatives",
    "avoid-ai-vendor-lock-in",
  ]) {
    const seo = await fetch(`${base}/compare/${slug}`);
    assert.equal(seo.status, 200);
    const seoHtml = await seo.text();
    assert.ok(seoHtml.includes("FAQPage"));
    assert.ok(seoHtml.includes("SoftwareApplication"));
    assert.ok(seoHtml.includes("recalcCompare()"));
  }

  const sitemap = await fetch(`${base}/sitemap.xml`);
  assert.equal(sitemap.status, 200);
  const sitemapXml = await sitemap.text();
  assert.ok(sitemapXml.includes("/compare/batch-api-50pct-savings"));
  assert.ok(sitemapXml.includes("/compare/deepseek-peak-vs-off-peak"));
  assert.ok(sitemapXml.includes("/compare/openai-skydive-vs-kalino-tokenmargin"));
  assert.ok(sitemapXml.includes("/compare/gemini-flash-2027-price-hike-alternatives"));
  assert.ok(sitemapXml.includes("/compare/avoid-ai-vendor-lock-in"));

  const paid402 = await fetch(`${base}/api/route-optimize`);
  assert.equal(paid402.status, 402);
  assert.ok(paid402.headers.get("payment-required"));

  const dlDenied = await fetch(`${base}/api/download-kit`);
  assert.equal(dlDenied.status, 402);

  const dlOk = await fetch(`${base}/api/download-kit?token=${encodeURIComponent(tok)}`);
  assert.equal(dlOk.status, 200);
  const dlBuf = Buffer.from(await dlOk.arrayBuffer());
  assert.equal(dlBuf.readUInt32LE(0), 0x04034b50);

  const mcpInit = await fetch(`${base}/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
  });
  assert.equal(mcpInit.status, 200);
  assert.equal((await mcpInit.json()).result.serverInfo.name, "tokenmargin-radar");

  const mcpList = await fetch(`${base}/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
  });
  const listJson = await mcpList.json();
  assert.equal(listJson.result.tools.length, 3);
  assert.equal(listJson.result.tools[0].annotations.readOnlyHint, true);

  const mcpCall = await fetch(`${base}/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "estimate_llm_cost", arguments: { inputTokens: 5000, outputTokens: 1000, callsPerDay: 100 } },
    }),
  });
  const callJson = await mcpCall.json();
  assert.equal(callJson.result.structuredContent.models.length, 15);

  console.log("4) CLI & stdio MCP roundtrip test...");
  const cliPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../bin/cli.mjs");
  const stdioOut = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [cliPath, "--stdio"], { stdio: ["pipe", "pipe", "pipe"] });
    let out = "";
    child.stdout.on("data", (d) => {
      out += d.toString("utf8");
      if (out.split("\n").filter(Boolean).length >= 2) child.kill();
    });
    child.on("error", reject);
    child.on("close", () => resolve(out));
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize" }) + "\n");
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }) + "\n");
  });
  const stdioLines = stdioOut.trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(stdioLines[0].result.serverInfo.name, "tokenmargin-radar");
  assert.equal(stdioLines[1].result.tools.length, 3);

  console.log("ALL TOKENMARGIN-RADAR TESTS PASSED!");
} finally {
  server.close();
}
