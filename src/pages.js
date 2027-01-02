/**
 * Interactive Web Calculator, $19 Pro Router Kit Checkout & Programmatic SEO Pages.
 */

import {
  ENS_NAME,
  PAYMENT_PORTAL,
  PAYPAL_ME,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_ID,
  SERVICE_NAME,
  VENDING_PORTAL,
} from "./config.js";
import { estimateAllModels, LLM_MODELS, SEO_GUIDES } from "./models.js";

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sharedCss() {
  return `
  :root { --bg:#070b14; --card:#101726; --border:#1e293b; --text:#e2e8f0; --muted:#94a3b8; --accent:#38bdf8; --green:#34d399; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:Inter,system-ui,-apple-system,sans-serif; background:var(--bg); color:var(--text); line-height:1.6; }
  .wrap { max-width:1040px; margin:0 auto; padding:52px 18px 60px; }
  h1 { font-size:2rem; margin:0 0 8px; }
  h2 { font-size:1.25rem; margin:24px 0 10px; }
  .muted { color:var(--muted); }
  .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:14px; margin:16px 0; }
  .card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:18px; }
  label { display:block; font-size:0.85rem; color:var(--muted); margin-bottom:6px; }
  input, select { width:100%; padding:10px 12px; border-radius:8px; border:1px solid var(--border); background:#0b1120; color:var(--text); font-size:0.95rem; }
  button, .btn { display:inline-block; background:var(--accent); color:#04111f; font-weight:700; border:none; border-radius:8px; padding:10px 16px; cursor:pointer; text-decoration:none; font-size:0.92rem; }
  .btn-green { background:var(--green); color:#032217; }
  .btn-ghost { background:transparent; color:var(--accent); border:1px solid var(--border); }
  table { width:100%; border-collapse:collapse; margin-top:12px; font-size:0.9rem; }
  th, td { padding:10px 8px; border-bottom:1px solid var(--border); text-align:left; }
  th { color:var(--muted); font-weight:600; }
  .pill { display:inline-block; padding:3px 9px; border-radius:999px; background:#0f293c; color:var(--accent); font-size:0.78rem; font-weight:600; }
  a { color:var(--accent); }
  code { background:#0b1120; padding:2px 6px; border-radius:6px; font-size:0.86rem; }
  .footer { margin-top:36px; padding-top:18px; border-top:1px solid var(--border); font-size:0.85rem; color:var(--muted); }
  `;
}

export function renderHomePage(baseUrl) {
  const initial = estimateAllModels({ inputTokens: 10000, outputTokens: 1500, callsPerDay: 500, cachedRatio: 0.4, batch: false, window: "off-peak" });
  const rows = initial.models
    .map(
      (m) => `<tr>
        <td><strong>${escapeHtml(m.name)}</strong><br><span class="muted">${escapeHtml(m.provider)} · ${m.contextK}k ctx${m.pricingRatesPer1M.peak ? ` · ${escapeHtml(m.timeOfUseWindow)}` : ""}</span></td>
        <td>$${m.pricingRatesPer1M.input} / $${m.pricingRatesPer1M.cachedInput}</td>
        <td>$${m.pricingRatesPer1M.output}</td>
        <td>$${m.costPerCallUsd.toFixed(5)}</td>
        <td><strong>$${m.monthlyCostUsd.toFixed(2)}</strong></td>
      </tr>`
    )
    .join("");

  const compareLinks = Object.values(SEO_GUIDES)
    .map((g) => `<li><a href="/compare/${escapeHtml(g.slug)}">${escapeHtml(g.title)}</a></li>`)
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Cut 70% LLM Cost ($1.50/$7.50 Jan 1 Gemini 2x Hike) — ${SERVICE_NAME}</title>
  <meta name="description" content="Compare 15 LLM API pricing rates including the Jan 1, 2027 Gemini 3.8/3.6 Flash 2x hike ($1.50/$7.50), DeepSeek V4.1 Flash, Claude 4, GPT-4.1, caching & batch discounts." />
  <meta name="author" content="Gewenbo" />
  <link rel="canonical" href="${escapeHtml(baseUrl)}/" />
  <meta property="og:title" content="TokenMargin Radar — LLM API Pricing Simulator (15 Models)" />
  <meta property="og:description" content="Compare 15 LLM API pricing rates, Jan 1 Gemini 3.8/3.6 Flash 2x price hike alternatives, prompt caching & batch discounts." />
  <meta property="og:url" content="${escapeHtml(baseUrl)}/" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://tokenmargin.psyverse.fun/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://tokenmargin.psyverse.fun/og.png" />
  <meta name="theme-color" content="#070b14" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  <style>${sharedCss()}</style>
</head>
<body>
<div class="wrap">
  <span class="pill">Cut 70% LLM API Cost · 15 Models (Jan 1 Gemini 3.8/3.6 Flash 2x Hike $1.50/$7.50) · $19 Router Kit</span>
  <h1>${SERVICE_NAME}</h1>
  <p class="muted">Defaulting every prompt to a flagship model, eating the Jan 1, 2027 Gemini 3.8/3.6 Flash 2x price hike ($1.50/$7.50 per 1M), or hitting DeepSeek's 2x weekday peak hours quietly burns 70% of AI cost margin, <strong>but</strong> manual pricing sheets go stale weekly. After 1000 trials across 15 models (Gemini 3.8/3.6 Flash, Flash-Lite, 2.5 Flash/Pro, Claude 4, GPT-4.1/4o/o3-mini, DeepSeek V4.1 Flash/V4 Pro, Grok 3 Mini) with prompt caching and 50% batch simulation, you can cut monthly token bills in 3 seconds.</p>

  <div class="card">
    <h2>Interactive Prompt &amp; Monthly Cost Simulator</h2>
    <div class="grid">
      <div><label>Input Tokens / Call</label><input id="inTok" type="number" value="10000" min="1" /></div>
      <div><label>Output Tokens / Call</label><input id="outTok" type="number" value="1500" min="1" /></div>
      <div><label>Calls / Day</label><input id="calls" type="number" value="500" min="1" /></div>
      <div><label>Cached Input Ratio (0–0.95)</label><input id="cache" type="number" step="0.05" value="0.40" min="0" max="0.95" /></div>
      <div>
        <label>DeepSeek UTC Window</label>
        <select id="dsWindow">
          <option value="off-peak">Off-Peak (50% off)</option>
          <option value="peak">Peak (01–04 / 06–10 UTC Mon–Fri, 2x)</option>
          <option value="auto">Auto (Current UTC Clock)</option>
        </select>
      </div>
    </div>
    <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:8px;">
      <label style="display:inline-flex;align-items:center;gap:6px;margin:0;"><input id="batch" type="checkbox" style="width:auto;" /> Async Batch API (50% off)</label>
      <button onclick="recalc()">Recalculate 15 Models</button>
      <span id="summaryText" class="muted">Cheapest: ${escapeHtml(initial.summary.cheapestModel)} ($${initial.summary.cheapestMonthlyUsd}/mo) · Saves $${initial.summary.maxMonthlySavingsVsGpt4oUsd}/mo vs GPT-4o</span>
    </div>
    <table>
      <thead><tr><th>Model</th><th>Input / Cached ($/1M)</th><th>Output ($/1M)</th><th>Cost / Call</th><th>Monthly (30d)</th></tr></thead>
      <tbody id="rows">${rows}</tbody>
    </table>
  </div>

  <div class="grid" style="margin-top:20px;">
    <div class="card">
      <h2>TokenMargin Pro Router Kit ($${PRICING.kitUsd} USD)</h2>
      <p class="muted">Zero-dependency Node.js &amp; Python token estimator, daily USD circuit breaker, Express budget middleware, live <code>pricing-matrix.json</code>, and Prompt Caching Playbook ZIP.</p>
      <p><strong>Pay $${PRICING.kitUsd} USDC</strong> on Base, Polygon, or Ethereum to <code>${PAY_TO_ADDRESS}</code> (<code>${ENS_NAME}</code>) and paste your <code>txHash</code> for instant signed ZIP unlock:</p>
      <div class="grid">
        <div>
          <label>Network</label>
          <select id="chain">
            <option value="base">Base (USDC)</option>
            <option value="polygon">Polygon PoS (USDC)</option>
            <option value="ethereum">Ethereum Mainnet (USDC)</option>
          </select>
        </div>
        <div><label>Transaction Hash (0x...)</label><input id="txHash" placeholder="0x..." /></div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">
        <button class="btn-green" onclick="verifyTx()">Verify USDC &amp; Unlock ZIP</button>
        <a class="btn btn-ghost" href="${PAYPAL_ME}/${PRICING.kitUsd}" target="_blank" rel="noopener">Pay via PayPal ($${PRICING.kitUsd})</a>
        <a class="btn btn-ghost" href="${PAYMENT_PORTAL}" target="_blank" rel="noopener">WeChat / Alipay (¥${PRICING.kitCny})</a>
      </div>
      <pre id="txResult" style="margin-top:12px;font-size:0.84rem;color:var(--green);white-space:pre-wrap;"></pre>
    </div>

    <div class="card">
      <h2>AI Agent &amp; Remote MCP Endpoints</h2>
      <ul>
        <li><strong>Remote MCP (Streamable HTTP)</strong>: <code>${escapeHtml(baseUrl)}/mcp</code></li>
        <li><strong>Free Cost Estimator</strong>: <code>GET /api/estimate</code></li>
        <li><strong>x402 Route Optimizer ($0.005 Base USDC)</strong>: <code>GET /api/route-optimize</code></li>
        <li><strong>Machine Discovery</strong>: <a href="/.well-known/x402.json">x402.json</a> · <a href="/.well-known/mcp.json">mcp.json</a> · <a href="/openapi.json">openapi.json</a> · <a href="/llms.txt">llms.txt</a></li>
      </ul>
      <p style="margin-top:14px;">
        <a href="https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/${SERVICE_ID}" target="_blank" rel="noopener">Glama MCP Connector</a> ·
        <a href="https://github.com/gewenbo01-debug/${SERVICE_ID}" target="_blank" rel="noopener">GitHub Repository</a>
      </p>
    </div>
  </div>

  <div class="card" style="margin-top:18px;">
    <h2>LLM Pricing &amp; Optimization Guides</h2>
    <ul>${compareLinks}</ul>
  </div>

  <div class="footer">
    Ecosystem:
    <a href="https://payrail.psyverse.fun">PayRail Radar</a> ·
    <a href="https://x402-kit.psyverse.fun">x402 LaunchKit</a> ·
    <a href="https://agentread.psyverse.fun">AgentRead x402</a> ·
    <a href="https://chainpulse.psyverse.fun">ChainPulse x402</a> ·
    <a href="https://sovereign-ai.psyverse.fun?sku=starter#bundle-checkout">$9 Top-5 Starter Pack</a> ·
    <a href="https://sovereign-ai.psyverse.fun">Sovereign AI Hub (136 Tools · All-134-Kit $59)</a> ·
    <a href="https://psyverse.fun/pay?sku=sovereign-ai">Sovereign Checkout ($59 vs $2,746)</a> ·
    <a href="${VENDING_PORTAL}">Sovereign Vending</a>
  </div>
</div>

<script>
async function recalc() {
  const q = new URLSearchParams({
    inputTokens: document.getElementById("inTok").value,
    outputTokens: document.getElementById("outTok").value,
    callsPerDay: document.getElementById("calls").value,
    cachedRatio: document.getElementById("cache").value,
    window: document.getElementById("dsWindow").value,
    batch: document.getElementById("batch").checked ? "true" : "false"
  });
  const res = await fetch("/api/estimate?" + q.toString());
  const data = await res.json();
  document.getElementById("summaryText").textContent =
    "Cheapest (" + data.workload.deepseekWindow + "): " + data.summary.cheapestModel + " ($" + data.summary.cheapestMonthlyUsd + "/mo) · Saves $" +
    data.summary.maxMonthlySavingsVsGpt4oUsd + "/mo vs GPT-4o";
  document.getElementById("rows").innerHTML = data.models.map(m =>
    "<tr><td><strong>" + m.name + "</strong><br><span class='muted'>" + m.provider + " · " + m.contextK + "k ctx" + (m.pricingRatesPer1M.peak ? " · " + m.timeOfUseWindow : "") + "</span></td>" +
    "<td>$" + m.pricingRatesPer1M.input + " / $" + m.pricingRatesPer1M.cachedInput + "</td>" +
    "<td>$" + m.pricingRatesPer1M.output + "</td>" +
    "<td>$" + m.costPerCallUsd.toFixed(5) + "</td>" +
    "<td><strong>$" + m.monthlyCostUsd.toFixed(2) + "</strong></td></tr>"
  ).join("");
}

async function verifyTx() {
  const out = document.getElementById("txResult");
  out.textContent = "Verifying on-chain USDC receipt...";
  const res = await fetch("/api/verify-tx", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chain: document.getElementById("chain").value,
      txHash: document.getElementById("txHash").value
    })
  });
  const data = await res.json();
  if (data.ok && data.downloadUrl) {
    out.innerHTML = "Verified $" + data.detectedUsdc + " USDC! <a href='" + data.downloadUrl + "'>Download TokenMargin Pro Router Kit ZIP</a>";
  } else {
    out.textContent = JSON.stringify(data, null, 2);
  }
}
</script>
</body>
</html>`;
}

export function renderComparisonPage(slug, baseUrl) {
  const guide = SEO_GUIDES[slug];
  if (!guide) return null;

  const def = guide.defaultInput || {
    inputTokens: 15000,
    outputTokens: 2000,
    callsPerDay: 500,
    cachedRatio: 0.5,
    batch: false,
  };
  const est = estimateAllModels(def);
  const m1 = est.models.find((m) => m.id === guide.primaryId) || est.models[0];
  const m2 = est.models.find((m) => m.id === guide.secondaryId) || est.models[1];
  const winner = m1.monthlyCostUsd <= m2.monthlyCostUsd ? m1 : m2;
  const runner = winner.id === m1.id ? m2 : m1;
  const monthlyDiff = Number(Math.abs(m1.monthlyCostUsd - m2.monthlyCostUsd).toFixed(2));
  const budgetBenchmark = est.models.find((m) => m.id === "gemini-2.5-flash") || est.models[0];

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: guide.title,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    url: `${baseUrl}/compare/${guide.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const pitfallsHtml = (guide.pitfalls || [])
    .map((p) => `<li style="margin-bottom:6px;">${escapeHtml(p)}</li>`)
    .join("");

  const rowsList = [m1, m2];
  if (!rowsList.some((r) => r.id === budgetBenchmark.id)) rowsList.push(budgetBenchmark);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(guide.title)} | ${SERVICE_NAME}</title>
  <meta name="description" content="${escapeHtml(guide.description)}" />
  <link rel="canonical" href="${escapeHtml(baseUrl)}/compare/${escapeHtml(slug)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:image" content="https://tokenmargin.psyverse.fun/og.png" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <script type="application/ld+json">${JSON.stringify(appSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  <style>${sharedCss()}</style>
</head>
<body>
<div class="wrap">
  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
    <a href="/">← Back to ${SERVICE_NAME} Calculator</a>
    <a class="btn btn-green" href="/#txHash">Get $${PRICING.kitUsd} Pro Router Kit</a>
  </div>
  <h1>${escapeHtml(guide.title)}</h1>
  <p class="muted">${escapeHtml(guide.description)}</p>

  <div class="card">
    <h2>Interactive Token &amp; Caching Simulator (${escapeHtml(m1.name)} vs ${escapeHtml(m2.name)})</h2>
    <div class="grid">
      <div><label for="cmpIn">Input Tokens / Call</label><input id="cmpIn" type="number" min="1" value="${def.inputTokens}" /></div>
      <div><label for="cmpOut">Output Tokens / Call</label><input id="cmpOut" type="number" min="1" value="${def.outputTokens}" /></div>
      <div><label for="cmpCalls">Calls / Day</label><input id="cmpCalls" type="number" min="1" value="${def.callsPerDay}" /></div>
      <div><label for="cmpCache">Cached Input Ratio (0–0.95)</label><input id="cmpCache" type="number" step="0.05" min="0" max="0.95" value="${def.cachedRatio}" /></div>
      <div>
        <label for="cmpWindow">DeepSeek UTC Window</label>
        <select id="cmpWindow">
          <option value="off-peak" ${def.window === "peak" ? "" : "selected"}>Off-Peak (50% off)</option>
          <option value="peak" ${def.window === "peak" ? "selected" : ""}>Peak (01–04 / 06–10 UTC Mon–Fri)</option>
          <option value="auto">Auto (Current UTC Clock)</option>
        </select>
      </div>
    </div>
    <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:10px;">
      <label style="display:inline-flex;align-items:center;gap:6px;margin:0;"><input id="cmpBatch" type="checkbox" style="width:auto;" ${def.batch ? "checked" : ""} /> Async Batch API (50% off)</label>
      <button type="button" onclick="recalcCompare()">Recalculate Pair</button>
      <span id="cmpWinner" style="color:var(--green);font-weight:700;">Winner: ${escapeHtml(winner.name)} saves $${monthlyDiff.toFixed(2)}/mo ($${(monthlyDiff * 12).toFixed(2)}/yr) vs ${escapeHtml(runner.name)}.</span>
    </div>
    <table>
      <thead><tr><th>Model</th><th>Input ($/1M)</th><th>Cached ($/1M)</th><th>Output ($/1M)</th><th>Cost / Call</th><th>Monthly (30d)</th></tr></thead>
      <tbody id="cmpRows">
        ${rowsList
          .map(
            (m) => `<tr>
              <td><strong>${escapeHtml(m.name)}</strong><br><span class="muted">${escapeHtml(m.provider)} · ${m.contextK}k ctx</span></td>
              <td>$${m.pricingRatesPer1M.input}</td>
              <td>$${m.pricingRatesPer1M.cachedInput}</td>
              <td>$${m.pricingRatesPer1M.output}</td>
              <td>$${m.costPerCallUsd.toFixed(5)}</td>
              <td><strong>$${m.monthlyCostUsd.toFixed(2)}</strong></td>
            </tr>`
          )
          .join("")}
      </tbody>
    </table>
    <p class="muted" style="margin-top:12px;">${escapeHtml(guide.takeaway)}</p>
  </div>

  <div class="card" style="margin-top:16px;">
    <h2>3 Hidden LLM Billing Traps in This Setup</h2>
    <ul style="padding-left:20px;color:var(--muted);">${pitfallsHtml}</ul>
    <div style="border-top:1px solid var(--border);padding-top:12px;margin-top:12px;">
      <strong>Objective Choice Guide (When to Pick Each Model)</strong>
      <p class="muted" style="margin:6px 0 0;">${escapeHtml(guide.honestTradeoff)}</p>
    </div>
  </div>

  <div class="card" style="margin-top:16px;">
    <h2>Frequently Asked Questions</h2>
    ${guide.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p class="muted">${escapeHtml(f.a)}</p>`).join("")}
  </div>

  <div class="card" style="margin-top:16px;">
    <h2>Deploy Automated Model Routing &amp; Budget Guardrails</h2>
    <p>Get the zero-dependency Node.js + Python <strong>TokenMargin Pro Router Kit ($${PRICING.kitUsd})</strong> with daily USD circuit breakers, or unlock the <a href="https://sovereign-ai.psyverse.fun?sku=starter#bundle-checkout">$9 Top-5 Starter Pack</a> / <a href="https://sovereign-ai.psyverse.fun" target="_blank" rel="noopener">All-134-Kit Bundle ($59 vs $2,746, 136 live tools)</a> or <a href="https://psyverse.fun/pay?sku=sovereign-ai">Sovereign Checkout</a>.</p>
    <a class="btn" href="/">Open Calculator &amp; Kit Checkout</a>
  </div>
</div>
<script>
async function recalcCompare() {
  const q = new URLSearchParams({
    inputTokens: document.getElementById("cmpIn").value,
    outputTokens: document.getElementById("cmpOut").value,
    callsPerDay: document.getElementById("cmpCalls").value,
    cachedRatio: document.getElementById("cmpCache").value,
    window: document.getElementById("cmpWindow").value,
    batch: document.getElementById("cmpBatch").checked ? "true" : "false"
  });
  const res = await fetch("/api/estimate?" + q.toString());
  const data = await res.json();
  const byId = Object.fromEntries((data.models || []).map((m) => [m.id, m]));
  const a = byId["${guide.primaryId}"], b = byId["${guide.secondaryId}"], bm = byId["gemini-2.5-flash"];
  const list = [a, b].filter(Boolean);
  if (bm && !list.some((x) => x.id === bm.id)) list.push(bm);
  if (a && b) {
    const win = a.monthlyCostUsd <= b.monthlyCostUsd ? a : b;
    const lose = win.id === a.id ? b : a;
    const diff = Math.abs(a.monthlyCostUsd - b.monthlyCostUsd).toFixed(2);
    const ann = (Number(diff) * 12).toFixed(2);
    document.getElementById("cmpWinner").textContent = "Winner: " + win.name + " saves $" + diff + "/mo ($" + ann + "/yr) vs " + lose.name + ".";
  }
  document.getElementById("cmpRows").innerHTML = list.map((m) =>
    "<tr><td><strong>" + m.name + "</strong><br><span class='muted'>" + m.provider + " · " + m.contextK + "k ctx</span></td>" +
    "<td>$" + m.pricingRatesPer1M.input + "</td>" +
    "<td>$" + m.pricingRatesPer1M.cachedInput + "</td>" +
    "<td>$" + m.pricingRatesPer1M.output + "</td>" +
    "<td>$" + m.costPerCallUsd.toFixed(5) + "</td>" +
    "<td><strong>$" + m.monthlyCostUsd.toFixed(2) + "</strong></td></tr>"
  ).join("");
}
</script>
</body>
</html>`;
}
