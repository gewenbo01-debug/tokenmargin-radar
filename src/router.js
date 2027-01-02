/**
 * HTTP Router for TokenMargin Radar (Vercel Serverless + Node HTTP).
 * Supports GET, HEAD, POST, OPTIONS cleanly.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEFAULT_PUBLIC_ORIGIN, PRICING, SERVICE_ID, SERVICE_VERSION } from "./config.js";
import { buildLlmsTxt, buildMcpManifest, buildOpenApiSpec, buildRobotsTxt, buildSitemapXml, buildX402Catalog } from "./discovery.js";
import { handleMcpRequest } from "./mcp.js";
import { estimateAllModels, LLM_MODELS, optimizeModelRoute, SEO_GUIDES } from "./models.js";
import { renderComparisonPage, renderHomePage } from "./pages.js";
import { buildZipBuffer, verifyKitToken, verifyOnChainUsdcOrder } from "./txVerifier.js";
import { buildPaymentRequiredBody, encodeBase64Json, extractPaymentHeader, verifyAndSettleX402 } from "./x402.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ICON_PATH = path.resolve(__dirname, "../public/icon.svg");
const OG_IMAGE_PATH = path.resolve(__dirname, "../public/og.png");

function corsHeaders(extra = {}) {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, HEAD, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, PAYMENT-SIGNATURE, X-PAYMENT, Authorization",
    "Access-Control-Expose-Headers": "PAYMENT-REQUIRED, PAYMENT-RESPONSE, X-PAYMENT-RESPONSE",
    ...extra,
  };
}

function sendJson(res, status, data, extraHeaders = {}, isHead = false) {
  res.writeHead(status, corsHeaders({ "Content-Type": "application/json; charset=utf-8", ...extraHeaders }));
  res.end(isHead ? undefined : JSON.stringify(data, null, 2));
}

function sendText(res, status, body, contentType = "text/plain; charset=utf-8", isHead = false) {
  res.writeHead(status, corsHeaders({ "Content-Type": contentType }));
  res.end(isHead ? undefined : body);
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

function getBaseUrl(req) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  if (!host) return DEFAULT_PUBLIC_ORIGIN;
  const proto =
    req.headers["x-forwarded-proto"] ||
    (String(host).startsWith("127.0.0.1") || String(host).startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

export async function handleNodeRequest(req, res) {
  const rawMethod = String(req.method || "GET").toUpperCase();
  if (rawMethod === "OPTIONS") {
    res.writeHead(204, corsHeaders());
    return res.end();
  }
  const isHead = rawMethod === "HEAD";
  const method = isHead ? "GET" : rawMethod;

  const baseUrl = getBaseUrl(req);
  const urlObj = new URL(req.url || "/", baseUrl);
  const pathname = urlObj.pathname;
  const query = Object.fromEntries(urlObj.searchParams.entries());

  if (pathname === "/icon.svg" && method === "GET") {
    const svg = fs.readFileSync(ICON_PATH, "utf8");
    return sendText(res, 200, svg, "image/svg+xml; charset=utf-8", isHead);
  }

  if (pathname === "/og.png" && method === "GET" && fs.existsSync(OG_IMAGE_PATH)) {
    res.writeHead(200, corsHeaders({ "Content-Type": "image/png" }));
    return res.end(isHead ? undefined : fs.readFileSync(OG_IMAGE_PATH));
  }

  if (pathname === "/api/health" && method === "GET") {
    return sendJson(res, 200, { ok: true, service: SERVICE_ID, version: SERVICE_VERSION }, {}, isHead);
  }

  if (pathname === "/.well-known/x402.json" || pathname === "/.well-known/x402" || pathname === "/api/x402/catalog") {
    return sendJson(res, 200, buildX402Catalog(baseUrl), {}, isHead);
  }

  if (pathname === "/.well-known/mcp.json" || pathname === "/.well-known/mcp/server-card.json") {
    return sendJson(res, 200, buildMcpManifest(baseUrl), {}, isHead);
  }

  if (pathname === "/.well-known/api-catalog") {
    return sendJson(
      res,
      200,
      {
        linkset: [
          {
            anchor: `${baseUrl}/`,
            "service-desc": [{ href: `${baseUrl}/openapi.json`, type: "application/openapi+json" }],
            "service-doc": [{ href: `${baseUrl}/llms.txt`, type: "text/markdown" }],
          },
        ],
      },
      { "Content-Type": "application/linkset+json; charset=utf-8" },
      isHead
    );
  }

  if (pathname === "/openapi.json") {
    return sendJson(res, 200, buildOpenApiSpec(baseUrl), {}, isHead);
  }

  if (pathname === "/llms.txt") {
    return sendText(res, 200, buildLlmsTxt(baseUrl), "text/plain; charset=utf-8", isHead);
  }

  if (pathname === "/robots.txt") {
    return sendText(res, 200, buildRobotsTxt(baseUrl), "text/plain; charset=utf-8", isHead);
  }

  if (pathname === "/sitemap.xml") {
    return sendText(res, 200, buildSitemapXml(baseUrl), "application/xml; charset=utf-8", isHead);
  }

  if (pathname === "/api/models" && method === "GET") {
    return sendJson(res, 200, { count: LLM_MODELS.length, unit: "USD per 1M tokens", models: LLM_MODELS }, {}, isHead);
  }

  if (pathname === "/api/estimate" && method === "GET") {
    return sendJson(res, 200, estimateAllModels(query), {}, isHead);
  }

  if (pathname === "/api/route-optimize" && (method === "GET" || rawMethod === "POST")) {
    const resourceUrl = `${baseUrl}${pathname}`;
    const description = "3-tier LLM routing policy & budget capacity optimizer ($0.005 Base USDC).";
    const paymentPayload = extractPaymentHeader(req.headers);
    if (!paymentPayload) {
      const body402 = buildPaymentRequiredBody({
        amountAtomic: PRICING.routeOptimizeAtomic,
        resourceUrl,
        description,
      });
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    const bodyParams = rawMethod === "POST" ? await readJsonBody(req).catch(() => ({})) : {};
    const settled = await verifyAndSettleX402({
      paymentPayload,
      amountAtomic: PRICING.routeOptimizeAtomic,
      resourceUrl,
      description,
    });
    if (!settled.ok) {
      const body402 = {
        ...buildPaymentRequiredBody({ amountAtomic: PRICING.routeOptimizeAtomic, resourceUrl, description }),
        verificationFailedReason: settled.reason,
        verificationDetail: settled.detail || null,
      };
      return sendJson(res, 402, body402, { "PAYMENT-REQUIRED": encodeBase64Json(body402) }, isHead);
    }

    const optimized = optimizeModelRoute({ ...query, ...bodyParams });
    const receiptHeader = encodeBase64Json({ success: true, payer: settled.payer, settlement: settled.settlement });
    return sendJson(
      res,
      200,
      { ...optimized, x402_settlement: settled.settlement },
      { "PAYMENT-RESPONSE": receiptHeader, "X-PAYMENT-RESPONSE": receiptHeader },
      isHead
    );
  }

  if (pathname === "/api/verify-tx" && rawMethod === "POST") {
    let body = {};
    try {
      body = await readJsonBody(req);
    } catch {
      return sendJson(res, 400, { ok: false, reason: "invalid_json_body" });
    }
    const result = await verifyOnChainUsdcOrder({
      chain: body.chain || "base",
      txHash: body.txHash || "",
      minUsdc: PRICING.kitUsd,
    });
    return sendJson(res, result.status || 400, result);
  }

  if (pathname === "/api/verify-token" && method === "GET") {
    const verified = verifyKitToken(query.token || "");
    return sendJson(res, verified.valid ? 200 : 400, verified, {}, isHead);
  }

  if (pathname === "/api/download-kit" && method === "GET") {
    const verified = verifyKitToken(query.token || "");
    if (!verified.valid) {
      return sendJson(
        res,
        402,
        {
          ok: false,
          reason: verified.reason,
          message: "Valid $19 TOKENMARGIN-PRO token required. Pay USDC on Base/Polygon/Ethereum and submit txHash to POST /api/verify-tx.",
        },
        {},
        isHead
      );
    }
    const zipBuffer = buildZipBuffer();
    res.writeHead(
      200,
      corsHeaders({
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="tokenmargin-pro-kit-v1.0.zip"',
        "Content-Length": String(zipBuffer.length),
      })
    );
    return res.end(isHead ? undefined : zipBuffer);
  }

  if (pathname === "/mcp") {
    if (method === "GET") {
      return sendJson(
        res,
        200,
        {
          name: SERVICE_ID,
          version: SERVICE_VERSION,
          transport: "streamable-http",
          protocolVersion: "2024-11-05",
          endpoint: `${baseUrl}/mcp`,
        },
        {},
        isHead
      );
    }
    if (rawMethod === "POST") {
      let body;
      try {
        body = await readJsonBody(req);
      } catch {
        return sendJson(res, 400, { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
      }
      const mcpRes = await handleMcpRequest({ body, headers: req.headers, baseUrl });
      return sendJson(res, mcpRes.status, mcpRes.body);
    }
  }

  if (pathname.startsWith("/compare/") && method === "GET") {
    const slug = pathname.replace(/^\/compare\//, "").replace(/\/+$/, "");
    const html = renderComparisonPage(slug, baseUrl);
    if (!html) {
      return sendJson(res, 404, { error: "Comparison page not found", available: Object.keys(SEO_GUIDES) }, {}, isHead);
    }
    return sendText(res, 200, html, "text/html; charset=utf-8", isHead);
  }

  if (pathname === "/" && method === "GET") {
    return sendText(res, 200, renderHomePage(baseUrl), "text/html; charset=utf-8", isHead);
  }

  return sendJson(res, 404, { error: "not_found", path: pathname }, {}, isHead);
}
