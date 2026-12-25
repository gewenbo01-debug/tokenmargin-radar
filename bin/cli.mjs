#!/usr/bin/env node
/**
 * Local stdio MCP server & zero-dependency CLI for TokenMargin Radar.
 */
import readline from "node:readline";
import { handleMcpRequest } from "../src/mcp.js";
import { estimateAllModels } from "../src/models.js";

const DEFAULT_BASE_URL = "https://tokenmargin.psyverse.fun";

function runStdioMcp() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let body;
    try {
      body = JSON.parse(trimmed);
    } catch {
      process.stdout.write(
        JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n"
      );
      return;
    }
    if (body && typeof body.method === "string" && body.method.startsWith("notifications/") && body.id === undefined) {
      return;
    }
    const out = await handleMcpRequest({ body, headers: {}, baseUrl: DEFAULT_BASE_URL });
    if (body && body.id !== undefined) {
      process.stdout.write(JSON.stringify(out.body) + "\n");
    }
  });
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--stdio") || (args.length === 0 && !process.stdin.isTTY)) {
    runStdioMcp();
    return;
  }

  if (args.includes("--estimate")) {
    const idx = args.indexOf("--estimate");
    const inputTokens = Number(args[idx + 1] ?? 10000);
    const outputTokens = Number(args[idx + 2] ?? 1500);
    const callsPerDay = Number(args[idx + 3] ?? 500);
    const cachedRatio = Number(args[idx + 4] ?? 0.5);
    const windowMode = args[idx + 5] || "off-peak";
    console.log(
      JSON.stringify(
        estimateAllModels({ inputTokens, outputTokens, callsPerDay, cachedRatio, batch: false, window: windowMode }),
        null,
        2
      )
    );
    return;
  }

  console.log(
    `TokenMargin Radar CLI\n` +
      `Usage:\n` +
      `  npx -y github:gewenbo01-debug/tokenmargin-radar --stdio\n` +
      `  npx -y github:gewenbo01-debug/tokenmargin-radar --estimate 10000 1500 500 0.5\n` +
      `Live Simulator: ${DEFAULT_BASE_URL}\n`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
