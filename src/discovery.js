/**
 * Machine Discovery & Programmatic SEO Metadata:
 * /.well-known/x402.json, /openapi.json, /llms.txt, /robots.txt, /sitemap.xml
 */

import {
  BASE_USDC_ADDRESS,
  ENS_NAME,
  PAYMENT_PORTAL,
  PAYPAL_ME,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_ID,
  SERVICE_NAME,
  SERVICE_VERSION,
} from "./config.js";
import { SEO_GUIDES } from "./models.js";

export function buildX402Catalog(baseUrl) {
  return {
    version: 2,
    service: SERVICE_NAME,
    description:
      "Live LLM API Pricing Calculator, Prompt Caching Simulator, Multi-Model Route Optimizer & $19 Cost-Guard Router Kit.",
    wallet: PAY_TO_ADDRESS,
    ens: ENS_NAME,
    human_payment_portal: PAYMENT_PORTAL,
    paypal: PAYPAL_ME,
    mcp_endpoint: `${baseUrl}/mcp`,
    discovery: {
      mcp: `${baseUrl}/mcp`,
      mcpManifest: `${baseUrl}/.well-known/mcp.json`,
      openapi: `${baseUrl}/openapi.json`,
      llms: `${baseUrl}/llms.txt`,
    },
    resources: [`${baseUrl}/api/route-optimize`],
    endpoints: [
      {
        path: "/api/models",
        method: "GET",
        pricing: "free",
        description: "Full 15-model LLM pricing catalog (including Jan 1 2027 Gemini 3.8/3.6 Flash 2x rates, caching, batch discounts).",
      },
      {
        path: "/api/estimate",
        method: "GET",
        pricing: "free",
        description: "Compare per-call, daily, and monthly cost across all 15 LLM models with caching & batch toggles.",
      },
      {
        path: "/api/route-optimize",
        method: "GET",
        pricing: {
          scheme: "exact",
          network: "eip155:8453",
          asset: BASE_USDC_ADDRESS,
          amountAtomic: PRICING.routeOptimizeAtomic,
          amountUsd: "0.005",
          payTo: PAY_TO_ADDRESS,
        },
        description:
          "Generate a 3-tier primary/fallback/escalation LLM routing policy & budget capacity multiplier ($0.005 Base USDC).",
      },
      {
        path: "/api/verify-tx",
        method: "POST",
        pricing: "free",
        description: "Verify a $19+ Base/Polygon/Ethereum USDC payment txHash on-chain and unlock the Router Kit ZIP.",
      },
    ],
  };
}

export function buildMcpManifest(baseUrl) {
  return {
    name: `io.github.gewenbo01-debug/${SERVICE_ID}`,
    displayName: SERVICE_NAME,
    version: SERVICE_VERSION,
    description:
      "Compare 15 LLM API prices, avoid vendor lock-in, simulate prompt caching, and optimize 3-tier model routing via x402 ($0.005), MCP & CLI.",
    url: baseUrl,
    mcpEndpoint: `${baseUrl}/mcp`,
    transport: "streamable-http",
    repository: `https://github.com/gewenbo01-debug/${SERVICE_ID}`,
    paymentPortal: PAYMENT_PORTAL,
    payTo: PAY_TO_ADDRESS,
    hub: "https://sovereign-ai.psyverse.fun",
  };
}

export function buildOpenApiSpec(baseUrl) {
  return {
    openapi: "3.1.0",
    info: {
      title: `${SERVICE_NAME} API`,
      version: SERVICE_VERSION,
      description: "Live LLM API Pricing Calculator, Multi-Provider Router & On-Chain Kit Fulfillment API.",
      "x-guidance":
        "Use FREE GET /api/estimate?inputTokens=10000&outputTokens=1500&callsPerDay=500 for instant 15-model cost rankings (incl. Jan 1 2027 Gemini 3.8/3.6 Flash 2x hike). Use PAID GET /api/route-optimize ($0.005 Base USDC via x402) for a 3-tier routing policy.",
      contact: {
        name: `GeWenbo (${ENS_NAME})`,
        url: PAYMENT_PORTAL,
      },
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/api/health": {
        get: {
          operationId: "healthCheck",
          summary: "Health check",
          security: [],
          responses: { 200: { description: "OK" } },
        },
      },
      "/api/models": {
        get: {
          operationId: "listLlmModels",
          summary: "List 15 LLM pricing profiles",
          security: [],
          responses: { 200: { description: "Model catalog" } },
        },
      },
      "/api/estimate": {
        get: {
          operationId: "estimateLlmCost",
          summary: "Free 15-model LLM monthly cost comparison",
          security: [],
          parameters: [
            { name: "inputTokens", in: "query", required: false, schema: { type: "number" } },
            { name: "outputTokens", in: "query", required: false, schema: { type: "number" } },
            { name: "callsPerDay", in: "query", required: false, schema: { type: "number" } },
            { name: "cachedRatio", in: "query", required: false, schema: { type: "number" } },
            { name: "batch", in: "query", required: false, schema: { type: "boolean" } },
            { name: "window", in: "query", required: false, schema: { type: "string", enum: ["off-peak", "peak", "auto"] } },
          ],
          responses: { 200: { description: "Ranked LLM cost estimates" } },
        },
      },
      "/api/route-optimize": {
        get: {
          operationId: "optimizeModelRoute",
          summary: "Paid x402 3-tier LLM routing policy & budget capacity optimizer ($0.005 Base USDC)",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: "0.005", currency: "USD" },
          },
          parameters: [
            { name: "task", in: "query", required: false, schema: { type: "string" } },
            { name: "monthlyBudgetUsd", in: "query", required: false, schema: { type: "number" } },
            { name: "inputTokens", in: "query", required: false, schema: { type: "number" } },
            { name: "outputTokens", in: "query", required: false, schema: { type: "number" } },
            { name: "window", in: "query", required: false, schema: { type: "string", enum: ["off-peak", "peak", "auto"] } },
          ],
          responses: {
            200: { description: "3-tier routing policy JSON & capacity multiplier" },
            402: { description: "x402 Payment Required" },
          },
        },
      },
      "/api/verify-tx": {
        post: {
          operationId: "verifyRouterKitTx",
          summary: "Verify on-chain $19+ USDC txHash and return ZIP download token",
          security: [],
          responses: {
            200: { description: "Signed TOKENMARGIN-PRO token and ZIP downloadUrl" },
            402: { description: "No matching USDC transfer >= $19" },
          },
        },
      },
      "/mcp": {
        post: {
          operationId: "mcpStreamableHttp",
          summary: "Streamable HTTP MCP JSON-RPC 2.0 endpoint",
          security: [],
          responses: { 200: { description: "JSON-RPC 2.0 MCP response" } },
        },
      },
    },
  };
}

export function buildLlmsTxt(baseUrl) {
  const compareLinks = Object.keys(SEO_GUIDES)
    .map((slug) => `- ${baseUrl}/compare/${slug}`)
    .join("\n");
  return `# ${SERVICE_NAME}
> Live LLM API Pricing Calculator, Prompt Caching Simulator & $19 Cost-Guard Router Kit.

## Live Endpoints
- Interactive Calculator & $19 Kit Storefront: ${baseUrl}/
- Free 15-Model Cost Estimator: ${baseUrl}/api/estimate?inputTokens=10000&outputTokens=1500&callsPerDay=500&cachedRatio=0.4
- Paid 3-Tier Route Optimizer ($0.005 Base USDC via x402): ${baseUrl}/api/route-optimize
- Remote MCP Endpoint (Streamable HTTP): ${baseUrl}/mcp
- MCP Server Card Manifest: ${baseUrl}/.well-known/mcp.json
- On-Chain $19 Router Kit ZIP Verifier: POST ${baseUrl}/api/verify-tx
- Direct Payment Portal ($19 / ¥139): ${PAYMENT_PORTAL} | ${PAYPAL_ME}

## Sister AI Developer Tools
- PayRail Radar (SaaS Payment Rail Calculator): https://payrail.psyverse.fun
- x402 LaunchKit (x402 & MCP Readiness Grader): https://x402-kit.psyverse.fun
- AgentRead x402 (URL-to-Markdown & DNS/TLS Probe): https://agentread.psyverse.fun
- ChainPulse x402 (EVM Security Intel): https://chainpulse.psyverse.fun

## Comparison Guides
${compareLinks}
`;
}

export function buildRobotsTxt(baseUrl) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
}

export function buildSitemapXml(baseUrl) {
  const urls = ["/", ...Object.keys(SEO_GUIDES).map((s) => `/compare/${s}`)];
  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${baseUrl}${u}</loc>
    <changefreq>weekly</changefreq>
    <priority>${u === "/" ? "1.0" : "0.8"}</priority>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;
}
