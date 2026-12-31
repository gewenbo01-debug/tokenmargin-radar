/**
 * Streamable HTTP MCP Server (JSON-RPC 2.0) for TokenMargin Radar.
 */

import { PRICING, SERVICE_ID, SERVICE_VERSION } from "./config.js";
import { estimateAllModels, LLM_MODELS, optimizeModelRoute } from "./models.js";
import { buildPaymentRequiredBody, extractPaymentHeader, verifyAndSettleX402 } from "./x402.js";

export const MCP_TOOLS = [
  {
    name: "compare_llm_models",
    description:
      "FREE. Return the live pricing matrix (input, cached input, output, batch discount, context window) for 15 frontier & efficiency LLM models (incl. Jan 1 2027 Gemini 3.8/3.6 Flash 2x rates).",
    annotations: {
      title: "Compare 15 LLM Model Pricing Rates",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "estimate_llm_cost",
    description:
      "FREE. Calculate per-call, daily, and monthly USD costs across 15 LLMs given inputTokens, outputTokens, callsPerDay, cachedRatio, and batch mode.",
    annotations: {
      title: "Estimate Monthly LLM API Cost",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        inputTokens: { type: "number", description: "Average prompt input tokens per call" },
        outputTokens: { type: "number", description: "Average completion output tokens per call" },
        callsPerDay: { type: "number", description: "Daily API call volume" },
        cachedRatio: { type: "number", description: "Fraction of input tokens hitting prompt cache (0-0.95)" },
        batch: { type: "boolean", description: "Apply async 50% batch discount where supported" },
        window: { type: "string", description: "DeepSeek UTC time-of-use window: off-peak (default), peak, or auto" },
      },
      additionalProperties: false,
    },
  },
  {
    name: "optimize_model_route",
    description:
      "PAID ($0.005 USDC on Base via x402). Compute a 3-tier primary/fallback/escalation LLM routing policy and budget capacity multiplier.",
    annotations: {
      title: "Optimize 3-Tier LLM Routing Policy",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        task: { type: "string", description: "coding, reasoning, extraction, or chat" },
        monthlyBudgetUsd: { type: "number", description: "Target monthly LLM budget in USD" },
        inputTokens: { type: "number", description: "Average input tokens per call" },
        outputTokens: { type: "number", description: "Average output tokens per call" },
        latencyPriority: { type: "string", description: "balanced or fast" },
        window: { type: "string", description: "DeepSeek UTC window: off-peak (default), peak, or auto" },
      },
      additionalProperties: false,
    },
  },
];

function okJsonRpc(id, result) {
  return { status: 200, body: { jsonrpc: "2.0", id: id ?? null, result } };
}

function errJsonRpc(id, code, message, data = undefined, httpStatus = 200) {
  return {
    status: httpStatus,
    body: {
      jsonrpc: "2.0",
      id: id ?? null,
      error: { code, message, ...(data !== undefined ? { data } : {}) },
    },
  };
}

export async function handleMcpRequest({ body, headers, baseUrl }) {
  if (!body || typeof body !== "object" || body.jsonrpc !== "2.0" || !body.method) {
    return errJsonRpc(body?.id, -32600, "Invalid JSON-RPC 2.0 Request", undefined, 400);
  }

  const { id, method, params } = body;

  if (method === "initialize") {
    return okJsonRpc(id, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: SERVICE_ID, version: SERVICE_VERSION },
    });
  }

  if (method === "notifications/initialized" || method === "ping") {
    return okJsonRpc(id, {});
  }

  if (method === "tools/list") {
    return okJsonRpc(id, { tools: MCP_TOOLS });
  }

  if (method === "tools/call") {
    const toolName = params?.name;
    const args = params?.arguments || {};
    const meta = params?._meta || null;

    if (toolName === "compare_llm_models") {
      const data = { count: LLM_MODELS.length, models: LLM_MODELS };
      return okJsonRpc(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        structuredContent: data,
      });
    }

    if (toolName === "estimate_llm_cost") {
      const data = estimateAllModels(args);
      return okJsonRpc(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        structuredContent: data,
      });
    }

    if (toolName === "optimize_model_route") {
      const resourceUrl = `${baseUrl}/api/route-optimize`;
      const paymentPayload = extractPaymentHeader(headers, meta);
      if (!paymentPayload) {
        const reqBody = buildPaymentRequiredBody({
          amountAtomic: PRICING.routeOptimizeAtomic,
          resourceUrl,
          description: "3-tier LLM routing policy & budget capacity optimization ($0.005 Base USDC)",
        });
        return errJsonRpc(id, 402, "Payment Required ($0.005 USDC on Base via x402)", reqBody, 200);
      }
      const settled = await verifyAndSettleX402({
        paymentPayload,
        amountAtomic: PRICING.routeOptimizeAtomic,
        resourceUrl,
        description: "3-tier LLM routing policy & budget capacity optimization ($0.005 Base USDC)",
      });
      if (!settled.ok) {
        return errJsonRpc(id, 402, "x402 Payment verification failed", settled, 200);
      }
      const data = optimizeModelRoute(args);
      return okJsonRpc(id, {
        content: [{ type: "text", text: JSON.stringify({ ...data, x402_settlement: settled.settlement }, null, 2) }],
        structuredContent: { ...data, x402_settlement: settled.settlement },
      });
    }

    return errJsonRpc(id, -32601, `Unknown tool: ${toolName}`);
  }

  return errJsonRpc(id, -32601, `Method not found: ${method}`);
}
