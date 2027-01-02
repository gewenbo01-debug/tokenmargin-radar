/**
 * LLM API Pricing Matrix, Prompt Cost Estimator, Multi-Provider Router & SEO Comparison Data.
 * Prices expressed in USD per 1,000,000 tokens.
 * Includes DeepSeek V4.1 Flash / V4 Pro Peak vs Off-Peak UTC time-of-use windows.
 */

export function isDeepSeekPeakUtc(date = new Date()) {
  const day = date.getUTCDay(); // 0 = Sun, 6 = Sat
  if (day === 0 || day === 6) return false;
  const hour = date.getUTCHours();
  return (hour >= 1 && hour < 4) || (hour >= 6 && hour < 10);
}

export const MODEL_ALIASES = {
  "deepseek-chat": "deepseek-flash",
  "deepseek-v4-flash": "deepseek-flash",
  "deepseek-reasoner": "deepseek-v4-pro",
  "gemini-flash-lite": "gemini-3.5-flash-lite",
  "gemini-3.8-flash-latest": "gemini-3.8-flash",
  "gemini-3.6-flash-latest": "gemini-3.6-flash",
};

export const LLM_MODELS = [
  {
    id: "deepseek-flash",
    name: "DeepSeek V4.1 Flash (deepseek-flash)",
    provider: "DeepSeek",
    tier: "budget",
    inputPer1M: 0.15,
    cachedInputPer1M: 0.003,
    outputPer1M: 0.60,
    peakRatesPer1M: {
      inputPer1M: 0.30,
      cachedInputPer1M: 0.006,
      outputPer1M: 1.20,
    },
    batchDiscountPct: 0,
    contextK: 1000,
    strengths: ["extraction", "chat", "coding", "vision"],
    qualityScore: 89,
    latencyTier: "ultra-fast",
  },
  {
    id: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    provider: "Google",
    tier: "budget",
    inputPer1M: 0.15,
    cachedInputPer1M: 0.0375,
    outputPer1M: 0.60,
    batchDiscountPct: 50,
    contextK: 1000,
    strengths: ["extraction", "chat", "summarization", "vision"],
    qualityScore: 86,
    latencyTier: "ultra-fast",
  },
  {
    id: "gemini-3.5-flash-lite",
    name: "Gemini 3.5 Flash-Lite (Spared Jan 1)",
    provider: "Google",
    tier: "budget",
    inputPer1M: 0.30,
    cachedInputPer1M: 0.03,
    outputPer1M: 2.50,
    batchDiscountPct: 50,
    contextK: 1000,
    strengths: ["extraction", "chat", "classification", "vision"],
    qualityScore: 87,
    latencyTier: "ultra-fast",
  },
  {
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash (Jan 1 2x Hike)",
    provider: "Google",
    tier: "balanced",
    inputPer1M: 1.50,
    cachedInputPer1M: 0.15,
    outputPer1M: 7.50,
    batchDiscountPct: 50,
    contextK: 1000,
    strengths: ["coding", "agent-workflows", "extraction", "vision"],
    qualityScore: 93,
    latencyTier: "fast",
  },
  {
    id: "gemini-3.6-flash",
    name: "Gemini 3.6 Flash (Jan 1 2x Hike)",
    provider: "Google",
    tier: "balanced",
    inputPer1M: 1.50,
    cachedInputPer1M: 0.15,
    outputPer1M: 7.50,
    batchDiscountPct: 50,
    contextK: 1000,
    strengths: ["coding", "extraction", "summarization", "vision"],
    qualityScore: 91,
    latencyTier: "fast",
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    provider: "OpenAI",
    tier: "budget",
    inputPer1M: 0.15,
    cachedInputPer1M: 0.075,
    outputPer1M: 0.60,
    batchDiscountPct: 50,
    contextK: 128,
    strengths: ["chat", "extraction", "classification"],
    qualityScore: 82,
    latencyTier: "ultra-fast",
  },
  {
    id: "grok-3-mini",
    name: "Grok 3 Mini",
    provider: "xAI",
    tier: "budget",
    inputPer1M: 0.30,
    cachedInputPer1M: 0.075,
    outputPer1M: 0.50,
    batchDiscountPct: 0,
    contextK: 131,
    strengths: ["reasoning", "chat"],
    qualityScore: 84,
    latencyTier: "fast",
  },
  {
    id: "claude-3.5-haiku",
    name: "Claude 3.5 Haiku",
    provider: "Anthropic",
    tier: "balanced",
    inputPer1M: 0.80,
    cachedInputPer1M: 0.08,
    outputPer1M: 4.00,
    batchDiscountPct: 50,
    contextK: 200,
    strengths: ["coding", "chat", "extraction"],
    qualityScore: 85,
    latencyTier: "ultra-fast",
  },
  {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro (deepseek-v4-pro)",
    provider: "DeepSeek",
    tier: "balanced",
    inputPer1M: 0.66,
    cachedInputPer1M: 0.022,
    outputPer1M: 1.98,
    peakRatesPer1M: {
      inputPer1M: 1.32,
      cachedInputPer1M: 0.044,
      outputPer1M: 3.96,
    },
    batchDiscountPct: 0,
    contextK: 1000,
    strengths: ["reasoning", "coding", "math"],
    qualityScore: 93,
    latencyTier: "medium",
  },
  {
    id: "o3-mini",
    name: "OpenAI o3-mini",
    provider: "OpenAI",
    tier: "balanced",
    inputPer1M: 1.10,
    cachedInputPer1M: 0.55,
    outputPer1M: 4.40,
    batchDiscountPct: 50,
    contextK: 200,
    strengths: ["reasoning", "coding", "math"],
    qualityScore: 90,
    latencyTier: "medium",
  },
  {
    id: "gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    tier: "frontier",
    inputPer1M: 1.25,
    cachedInputPer1M: 0.3125,
    outputPer1M: 10.00,
    batchDiscountPct: 50,
    contextK: 1000,
    strengths: ["coding", "reasoning", "long-context"],
    qualityScore: 95,
    latencyTier: "medium",
  },
  {
    id: "gpt-4.1",
    name: "GPT-4.1",
    provider: "OpenAI",
    tier: "frontier",
    inputPer1M: 2.00,
    cachedInputPer1M: 0.50,
    outputPer1M: 8.00,
    batchDiscountPct: 50,
    contextK: 1000,
    strengths: ["coding", "extraction", "instruction-following"],
    qualityScore: 94,
    latencyTier: "fast",
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    tier: "frontier",
    inputPer1M: 2.50,
    cachedInputPer1M: 1.25,
    outputPer1M: 10.00,
    batchDiscountPct: 50,
    contextK: 128,
    strengths: ["chat", "vision", "coding"],
    qualityScore: 92,
    latencyTier: "fast",
  },
  {
    id: "claude-sonnet-4",
    name: "Claude Sonnet 4",
    provider: "Anthropic",
    tier: "frontier",
    inputPer1M: 3.00,
    cachedInputPer1M: 0.30,
    outputPer1M: 15.00,
    batchDiscountPct: 50,
    contextK: 200,
    strengths: ["coding", "agent-workflows", "reasoning"],
    qualityScore: 96,
    latencyTier: "fast",
  },
  {
    id: "claude-opus-4",
    name: "Claude Opus 4",
    provider: "Anthropic",
    tier: "flagship",
    inputPer1M: 15.00,
    cachedInputPer1M: 1.50,
    outputPer1M: 75.00,
    batchDiscountPct: 50,
    contextK: 200,
    strengths: ["architecture", "reasoning", "coding"],
    qualityScore: 98,
    latencyTier: "slow",
  },
];

function clampNum(val, fallback, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function parseBool(val) {
  return val === true || val === "true" || val === "1" || val === 1;
}

function resolveWindowMode(windowArg) {
  const raw = String(windowArg || "off-peak").toLowerCase().trim();
  if (raw === "peak") return "peak";
  if (raw === "auto") return isDeepSeekPeakUtc() ? "peak" : "off-peak";
  return "off-peak";
}

export function estimateModelCost(model, opts = {}) {
  const inputTokens = clampNum(opts.inputTokens, 10000, 1, 10000000);
  const outputTokens = clampNum(opts.outputTokens, 1500, 1, 2000000);
  const callsPerDay = clampNum(opts.callsPerDay, 500, 1, 10000000);
  const cachedRatio = clampNum(opts.cachedRatio, 0, 0, 0.95);
  const batch = parseBool(opts.batch);
  const activeWindow = resolveWindowMode(opts.window || opts.deepseekWindow);
  const usePeak = activeWindow === "peak" && Boolean(model.peakRatesPer1M);

  const inRate = usePeak ? model.peakRatesPer1M.inputPer1M : model.inputPer1M;
  const cachedRate = usePeak ? model.peakRatesPer1M.cachedInputPer1M : model.cachedInputPer1M;
  const outRate = usePeak ? model.peakRatesPer1M.outputPer1M : model.outputPer1M;

  const batchFactor = batch && model.batchDiscountPct > 0 ? 1 - model.batchDiscountPct / 100 : 1;
  const uncachedIn = inputTokens * (1 - cachedRatio);
  const cachedIn = inputTokens * cachedRatio;

  const inputCostPerCall =
    ((uncachedIn * inRate + cachedIn * cachedRate) / 1e6) * batchFactor;
  const outputCostPerCall = ((outputTokens * outRate) / 1e6) * batchFactor;
  const costPerCallUsd = inputCostPerCall + outputCostPerCall;
  const dailyCostUsd = costPerCallUsd * callsPerDay;
  const monthlyCostUsd = dailyCostUsd * 30;

  return {
    id: model.id,
    name: model.name,
    provider: model.provider,
    tier: model.tier,
    qualityScore: model.qualityScore,
    latencyTier: model.latencyTier,
    contextK: model.contextK,
    timeOfUseWindow: model.peakRatesPer1M ? activeWindow : "flat",
    costPerCallUsd: Number(costPerCallUsd.toFixed(6)),
    dailyCostUsd: Number(dailyCostUsd.toFixed(2)),
    monthlyCostUsd: Number(monthlyCostUsd.toFixed(2)),
    pricingRatesPer1M: {
      input: inRate,
      cachedInput: cachedRate,
      output: outRate,
      batchDiscountPct: model.batchDiscountPct,
      ...(model.peakRatesPer1M ? { peak: model.peakRatesPer1M } : {}),
    },
  };
}

export function estimateAllModels(query = {}) {
  const inputTokens = clampNum(query.inputTokens, 10000, 1, 10000000);
  const outputTokens = clampNum(query.outputTokens, 1500, 1, 2000000);
  const callsPerDay = clampNum(query.callsPerDay, 500, 1, 10000000);
  const cachedRatio = clampNum(query.cachedRatio, 0, 0, 0.95);
  const batch = parseBool(query.batch);
  const requestedWindow = String(query.window || query.deepseekWindow || "off-peak").toLowerCase().trim();
  const activeWindow = resolveWindowMode(requestedWindow);

  const estimates = LLM_MODELS.map((m) =>
    estimateModelCost(m, { inputTokens, outputTokens, callsPerDay, cachedRatio, batch, window: activeWindow })
  ).sort((a, b) => a.monthlyCostUsd - b.monthlyCostUsd);

  const cheapest = estimates[0];
  const baseline = estimates.find((e) => e.id === "gpt-4o") || estimates[estimates.length - 1];
  const frontierBest = estimates
    .filter((e) => e.qualityScore >= 93)
    .sort((a, b) => a.monthlyCostUsd - b.monthlyCostUsd)[0];

  const monthlySavingsVsGpt4o = Number((baseline.monthlyCostUsd - cheapest.monthlyCostUsd).toFixed(2));

  return {
    workload: {
      inputTokens,
      outputTokens,
      callsPerDay,
      cachedRatio,
      batch,
      deepseekWindow: activeWindow,
      deepseekPeakUtcNow: isDeepSeekPeakUtc(),
    },
    summary: {
      cheapestModel: cheapest.id,
      cheapestMonthlyUsd: cheapest.monthlyCostUsd,
      cheapestFrontierModel: frontierBest?.id || cheapest.id,
      cheapestFrontierMonthlyUsd: frontierBest?.monthlyCostUsd || cheapest.monthlyCostUsd,
      gpt4oBaselineMonthlyUsd: baseline.monthlyCostUsd,
      maxMonthlySavingsVsGpt4oUsd: monthlySavingsVsGpt4o,
    },
    models: estimates,
  };
}

export function optimizeModelRoute(query = {}) {
  const task = String(query.task || "coding").toLowerCase();
  const monthlyBudgetUsd = clampNum(query.monthlyBudgetUsd, 100, 1, 1000000);
  const inputTokens = clampNum(query.inputTokens, 8000, 1, 10000000);
  const outputTokens = clampNum(query.outputTokens, 1500, 1, 2000000);
  const latencyPriority = String(query.latencyPriority || "balanced").toLowerCase();
  const deepseekWindow = resolveWindowMode(query.window || query.deepseekWindow);

  const scored = LLM_MODELS.map((m) => {
    const std = estimateModelCost(m, { inputTokens, outputTokens, callsPerDay: 1, cachedRatio: 0, batch: false, window: deepseekWindow });
    const cached50 = estimateModelCost(m, { inputTokens, outputTokens, callsPerDay: 1, cachedRatio: 0.5, batch: false, window: deepseekWindow });
    const taskBonus = m.strengths.includes(task) ? 6 : 0;
    const speedBonus = latencyPriority === "fast" && m.latencyTier.includes("fast") ? 5 : 0;
    const valueIndex = Number(((m.qualityScore + taskBonus + speedBonus) / Math.max(std.costPerCallUsd * 1000, 0.05)).toFixed(2));
    return {
      model: m,
      costPerCallUsd: std.costPerCallUsd,
      cached50CostPerCallUsd: cached50.costPerCallUsd,
      monthlyCallsInBudget: Math.floor(monthlyBudgetUsd / Math.max(std.costPerCallUsd, 0.000001)),
      cachedMonthlyCallsInBudget: Math.floor(monthlyBudgetUsd / Math.max(cached50.costPerCallUsd, 0.000001)),
      valueIndex,
    };
  });

  const routerCandidate = [...scored]
    .filter((s) => s.model.tier === "budget" || s.model.tier === "balanced")
    .sort((a, b) => b.valueIndex - a.valueIndex)[0];

  const primaryCandidate = [...scored]
    .filter((s) => s.model.qualityScore >= 90 && (s.model.strengths.includes(task) || task === "general"))
    .sort((a, b) => b.valueIndex - a.valueIndex)[0] || scored.sort((a, b) => b.valueIndex - a.valueIndex)[0];

  const escalationCandidate = [...scored]
    .filter((s) => s.model.qualityScore >= 95)
    .sort((a, b) => b.model.qualityScore - a.model.qualityScore)[0];

  // Hybrid 70% router/budget + 25% primary + 5% escalation
  const hybridPerCallUsd = Number(
    (
      routerCandidate.costPerCallUsd * 0.7 +
      primaryCandidate.costPerCallUsd * 0.25 +
      escalationCandidate.costPerCallUsd * 0.05
    ).toFixed(6)
  );
  const pureFrontierCalls = Math.floor(monthlyBudgetUsd / Math.max(escalationCandidate.costPerCallUsd, 0.000001));
  const hybridCalls = Math.floor(monthlyBudgetUsd / Math.max(hybridPerCallUsd, 0.000001));

  return {
    inputs: { task, monthlyBudgetUsd, inputTokens, outputTokens, latencyPriority, deepseekWindow },
    recommendedTiers: {
      tier1_fastRouter: {
        id: routerCandidate.model.id,
        trafficSharePct: 70,
        costPerCallUsd: routerCandidate.costPerCallUsd,
        role: "Classify, extract, and handle routine requests",
      },
      tier2_primaryWorker: {
        id: primaryCandidate.model.id,
        trafficSharePct: 25,
        costPerCallUsd: primaryCandidate.costPerCallUsd,
        role: `Handle core ${task} workloads with high quality-to-price ratio`,
      },
      tier3_escalationCritic: {
        id: escalationCandidate.model.id,
        trafficSharePct: 5,
        costPerCallUsd: escalationCandidate.costPerCallUsd,
        role: "Hard edge cases, final review, and complex synthesis",
      },
    },
    economics: {
      hybridCostPerCallUsd: hybridPerCallUsd,
      hybridMonthlyCallsInBudget: hybridCalls,
      pureEscalationMonthlyCallsInBudget: pureFrontierCalls,
      capacityMultiplier: Number((hybridCalls / Math.max(pureFrontierCalls, 1)).toFixed(2)),
      promptCachingImpact: `Enabling 50% prompt caching cuts ${primaryCandidate.model.id} per-call cost from $${primaryCandidate.costPerCallUsd} to $${primaryCandidate.cached50CostPerCallUsd}.`,
    },
    dropInPolicyJson: {
      budgetUsdMonthly: monthlyBudgetUsd,
      routes: [
        { match: "simple|extract|classify", model: routerCandidate.model.id, weight: 0.7 },
        { match: task, model: primaryCandidate.model.id, weight: 0.25 },
        { match: "escalation|critical", model: escalationCandidate.model.id, weight: 0.05 },
      ],
    },
  };
}

export const SEO_GUIDES = {
  "claude-sonnet-4-vs-gpt-4o": {
    slug: "claude-sonnet-4-vs-gpt-4o",
    title: "Claude Sonnet 4 vs GPT-4o API Pricing & Caching Cost Calculator (2026)",
    description:
      "Side-by-side token cost math comparing Claude Sonnet 4 ($3/$15 per 1M, $0.30 cached) against GPT-4o ($2.50/$10 per 1M, $1.25 cached).",
    primaryId: "claude-sonnet-4",
    secondaryId: "gpt-4o",
    defaultInput: { inputTokens: 18000, outputTokens: 1500, callsPerDay: 600, cachedRatio: 0.65, batch: false },
    takeaway:
      "GPT-4o is cheaper on uncached output-heavy workloads ($10 vs $15/1M output), while Claude Sonnet 4 wins aggressively on prompt-cached agent loops ($0.30 vs $1.25/1M cached input — 76% cheaper cached reads).",
    pitfalls: [
      "Uncached tool schemas kill Anthropic margins: without cache_control breakpoints, Claude Sonnet 4 charges $3.00/1M input and $15.00/1M output (50% higher output cost than GPT-4o).",
      "OpenAI prompt caching only discounts cached reads by 50% ($1.25/1M) vs Anthropic's 90% discount ($0.30/1M), creating a 4.1x gap on 20k-token system prompts.",
      "Cache TTL misses force full $3.75/1M cache-write pricing on Claude if user traffic drops below 1 request every 5 minutes.",
    ],
    honestTradeoff:
      "Choose GPT-4o if your app sends short uncached user prompts (<1,500 input tokens) with long streamed replies or native multimodal audio/vision. Pick Claude Sonnet 4 if you run multi-turn coding agents or MCP loops where 60%+ of tokens sit in a stable system prefix.",
    faqs: [
      {
        q: "When is Claude Sonnet 4 cheaper than GPT-4o?",
        a: "Whenever your agent sends a large system prompt or codebase (>60% of input tokens) repeatedly within the cache TTL, because Anthropic cached reads cost $0.30/1M vs OpenAI $1.25/1M.",
      },
      {
        q: "How much can a tiered router save?",
        a: "Routing 70% of routine calls to Gemini 2.5 Flash or DeepSeek V3 and 25% to GPT-4.1/Sonnet 4 expands monthly call capacity by 4x-12x inside the same budget.",
      },
      {
        q: "Does Anthropic cache creation cost extra per 1M tokens?",
        a: "Yes. Writing a new 5-minute ephemeral cache prefix on Claude Sonnet 4 costs 25% more ($3.75/1M) on the first hit before subsequent reads drop to $0.30/1M.",
      },
      {
        q: "How do GPT-4o and Claude Sonnet 4 compare on output-heavy summarization?",
        a: "For low-input, long-output generation (such as 500 input / 4,000 output tokens), GPT-4o at $10/1M output stays 33% cheaper than Claude Sonnet 4 at $15/1M output.",
      },
      {
        q: "Can both models use 50% async Batch API discounts?",
        a: "Yes. Both OpenAI Batch API and Anthropic Message Batches cut input and output token rates by 50% for jobs that tolerate up to 24-hour completion.",
      },
    ],
  },
  "deepseek-v3-vs-claude-haiku": {
    slug: "deepseek-v3-vs-claude-haiku",
    title: "DeepSeek V4.1 Flash vs Claude 3.5 Haiku API Cost Comparison (2026)",
    description:
      "Compare DeepSeek V4.1 Flash ($0.15/$0.60 off-peak, $0.30/$1.20 peak per 1M) vs Claude 3.5 Haiku ($0.80/$4.00 per 1M) after the 2026 DeepSeek pricing shift.",
    primaryId: "deepseek-flash",
    secondaryId: "claude-3.5-haiku",
    defaultInput: { inputTokens: 6000, outputTokens: 800, callsPerDay: 2500, cachedRatio: 0.35, batch: false, window: "peak" },
    takeaway:
      "Even during weekday peak hours (01:00–04:00 and 06:00–10:00 UTC), DeepSeek V4.1 Flash ($0.30/$1.20) undercuts Claude 3.5 Haiku ($0.80/$4.00) by 2.6x on input and 3.3x on output — and doubles that margin during off-peak hours.",
    pitfalls: [
      "Weekday UTC peak windows (01:00–04:00 and 06:00–10:00 UTC) double DeepSeek V4.1 Flash token rates to $0.30/$1.20 per 1M based on request completion timestamp.",
      "Output verbosity eats 70% of budget-tier bills: at $4.00/1M output, an unguarded Haiku JSON formatter costs 3.3x to 6.6x more than DeepSeek V4.1 Flash.",
      "Cross-region compliance & enterprise DPA requirements often block direct China-hosted endpoints even when raw unit economics favor DeepSeek Flash.",
    ],
    honestTradeoff:
      "Choose Claude 3.5 Haiku if you need US/EU enterprise compliance, flat 24/7 pricing without UTC peak windows, or sub-500ms TTFT inside an existing Anthropic stack. Pick DeepSeek V4.1 Flash if you process high-volume extraction or coding workloads and can route non-urgent runs to off-peak UTC hours ($0.15/$0.60 per 1M).",
    faqs: [
      {
        q: "How did DeepSeek's 2026 pricing change affect V3/V4 cost?",
        a: "DeepSeek replaced flat V3 rates with peak and off-peak pricing on deepseek-flash (V4.1-Flash-1214) and deepseek-v4-pro, charging 2x during weekday 01:00–04:00 and 06:00–10:00 UTC windows.",
      },
      {
        q: "What is DeepSeek V4.1 Flash cache-hit pricing?",
        a: "Cache hits on deepseek-flash cost $0.003/1M off-peak and $0.006/1M during peak UTC hours — making stable system prefixes drastically cheaper than uncached reads.",
      },
      {
        q: "When does Claude 3.5 Haiku beat DeepSeek Flash?",
        a: "When US/EU data-residency rules prohibit DeepSeek endpoints, or when 50% Anthropic Batch API + 90% prompt caching aligns better with your SLA.",
      },
      {
        q: "What is the monthly cost of 2,500 daily extraction calls on each?",
        a: "At 6,000 input and 800 output tokens with 35% caching during peak hours, DeepSeek V4.1 Flash runs ~$160/mo (or ~$80/mo off-peak) compared to ~$445/mo on Claude 3.5 Haiku.",
      },
      {
        q: "How should a router handle DeepSeek peak UTC windows?",
        a: "Check UTC day/hour in middleware: keep latency-sensitive traffic on DeepSeek Flash or Gemini 2.5 Flash ($0.15/$0.60 flat) during 01-04 & 06-10 UTC, and run heavy batch jobs off-peak.",
      },
    ],
  },
  "deepseek-peak-vs-off-peak": {
    slug: "deepseek-peak-vs-off-peak",
    title: "DeepSeek V4 Peak vs Off-Peak Pricing Calculator (2026 Price Hike Guide)",
    description:
      "Simulate DeepSeek V4.1 Flash ($0.15 vs $0.30/1M) and DeepSeek V4 Pro ($0.66 vs $1.32/1M) across UTC peak windows and compare against Gemini 2.5 Flash.",
    primaryId: "deepseek-v4-pro",
    secondaryId: "deepseek-flash",
    defaultInput: { inputTokens: 12000, outputTokens: 1500, callsPerDay: 1000, cachedRatio: 0.4, batch: false, window: "peak" },
    takeaway:
      "DeepSeek bills peak rates (2x off-peak) Mon–Fri during 01:00–04:00 and 06:00–10:00 UTC based on completion time; shifting cron evals out of those 7 weekday hours cuts DeepSeek spend by 50% immediately.",
    pitfalls: [
      "Requests started before 01:00 or 06:00 UTC that complete inside the peak window are billed at full 2x peak rates because DeepSeek bills on completion timestamp.",
      "DeepSeek V4 Pro uncached input jumps from $0.66 to $1.32/1M and output from $1.98 to $3.96/1M during peak hours — approaching Gemini 2.5 Pro / GPT-4.1 territory.",
      "DeepSeek Search and Fetch APIs also bill $0.75 per 1,000 successful tool calls separately from token consumption.",
    ],
    honestTradeoff:
      "Choose DeepSeek V4.1 Flash if you run high-volume 1M-context agent or vision tasks and can shift non-urgent batches to off-peak UTC hours ($0.15/$0.60 per 1M); pick DeepSeek V4 Pro if you need hard math or architecture reasoning; or stick with Gemini 2.5 Flash ($0.15/$0.60 flat 24/7) if your enterprise SLA requires predictable weekday peak-hour pricing.",
    faqs: [
      {
        q: "What are DeepSeek's exact peak hours in UTC?",
        a: "Peak hours run 01:00–04:00 UTC and 06:00–10:00 UTC, Monday through Friday (excluding Chinese public holidays). All other hours and weekends are off-peak at 50% lower rates.",
      },
      {
        q: "How big was the 2026 DeepSeek API price increase?",
        a: "Moving from legacy flat V3/R1 tiers to peak/off-peak V4 pricing raised certain peak/cache rates sharply (57% to 10x+ depending on tier), while off-peak cache hits remain $0.003/1M on deepseek-flash.",
      },
      {
        q: "Does DeepSeek V4 Pro support 1M context?",
        a: "Yes — both deepseek-flash (V4.1-Flash-1214) and deepseek-v4-pro support 1M context length and up to 384K output tokens.",
      },
      {
        q: "Is Gemini 2.5 Flash cheaper than DeepSeek Flash during peak hours?",
        a: "Yes on uncached input ($0.15 vs $0.30/1M) and output ($0.60 vs $1.20/1M) during weekday peak UTC hours, while DeepSeek Flash beats Gemini on warm cache hits ($0.006 vs $0.0375/1M).",
      },
      {
        q: "How can Node.js or Python apps automate peak-hour fallback?",
        a: "Use a UTC clock guard in your LLM router: detect Mon–Fri 01:00–04:00 or 06:00–10:00 UTC and route overflow or batchable jobs to off-peak queues or Gemini 2.5 Flash.",
      },
    ],
  },
  "gemini-2-5-pro-vs-claude-opus-4": {
    slug: "gemini-2-5-pro-vs-claude-opus-4",
    title: "Gemini 2.5 Pro vs Claude Opus 4 Token Cost & Long-Context Math",
    description:
      "Detailed cost breakdown of Gemini 2.5 Pro ($1.25/$10 per 1M, 1M context) versus Claude Opus 4 ($15/$75 per 1M) for coding and deep reasoning.",
    primaryId: "gemini-2.5-pro",
    secondaryId: "claude-opus-4",
    defaultInput: { inputTokens: 45000, outputTokens: 3000, callsPerDay: 120, cachedRatio: 0.4, batch: false },
    takeaway:
      "Claude Opus 4 is 12x more expensive on input and 7.5x more expensive on output than Gemini 2.5 Pro; reserve Opus 4 for the hardest 5% architectural escalations.",
    pitfalls: [
      "Sending 100k-token repos blindly to Claude Opus 4 ($15/1M input) burns $1.50 per single uncached turn — $4,500/mo at just 100 daily runs.",
      "Hidden reasoning/thinking tokens count toward output billing ($75/1M on Opus 4 vs $10/1M on Gemini 2.5 Pro), multiplying cost silently.",
      "Exceeding 200k input tokens on Gemini 2.5 Pro steps pricing up above the base <=200k tier; prune stale logs before packing full context.",
    ],
    honestTradeoff:
      "Choose Claude Opus 4 if you are resolving high-stakes architectural refactors, subtle security audits, or multi-file bugs where one failed agent loop costs more engineer time than $75/1M output. Pick Gemini 2.5 Pro if you regularly ingest 100k–1M token codebases, PDFs, or video transcripts on a sustainable SaaS budget.",
    faqs: [
      {
        q: "How should teams avoid blowing budgets on Opus 4?",
        a: "Use a 3-tier circuit breaker: route classification to Flash/Mini, main coding to Gemini 2.5 Pro or Sonnet 4, and escalate only failing diffs to Opus 4.",
      },
      {
        q: "Why does context window matter for cost?",
        a: "1M context allows single-pass repository analysis without multi-turn retrieval loops, reducing total billed tokens.",
      },
      {
        q: "How much cheaper is Gemini 2.5 Pro per million output tokens?",
        a: "Gemini 2.5 Pro charges $10/1M output compared to $75/1M on Claude Opus 4 — an 86.7% savings on generated code and reasoning traces.",
      },
      {
        q: "Does prompt caching close the gap for Claude Opus 4?",
        a: "Even with 90% cached reads ($1.50/1M), Opus 4 cached input still costs more than Gemini 2.5 Pro uncached input ($1.25/1M) and 4.8x more than Gemini cached ($0.3125/1M).",
      },
      {
        q: "What daily spend cap protects against runaway Opus 4 agent loops?",
        a: "Enforce a per-tenant token budget middleware that trips at $5–$20/day and automatically falls back from Opus 4 to Sonnet 4 or Gemini 2.5 Pro.",
      },
    ],
  },
  "prompt-caching-vs-standard": {
    slug: "prompt-caching-vs-standard",
    title: "LLM Prompt Caching Savings Calculator: 50% to 90% Input Reduction",
    description:
      "Calculate exact monthly dollar savings from Anthropic 90% cache read discounts, Google 75% caching, and OpenAI 50%-75% cached input pricing.",
    primaryId: "claude-sonnet-4",
    secondaryId: "gpt-4.1",
    defaultInput: { inputTokens: 25000, outputTokens: 1200, callsPerDay: 800, cachedRatio: 0.75, batch: false },
    takeaway:
      "Putting static tool schemas, system instructions, and reference docs at the top of your prompt prefix reduces recurring input bills by 50% to 90%.",
    pitfalls: [
      "Injecting `new Date()`, UUIDs, or dynamic user profile JSON above your tool definitions busts the prefix hash on 100% of requests.",
      "Minimum token thresholds block caching on tiny prompts: OpenAI requires 1,024+ prefix tokens and Anthropic requires 1,024–2,048 tokens before cache hits activate.",
      "Switching MCP server tool ordering dynamically between turns forces repeated full-price re-indexing instead of 90% discounted reads.",
    ],
    honestTradeoff:
      "Choose standard uncached prompts if your requests vary completely on every call (<1,024 shared prefix tokens) or arrive slower than the 5-minute TTL. Pick prefix caching on Claude Sonnet 4 or GPT-4.1 if you run RAG, customer-support bots, or MCP agents with heavy reusable context.",
    faqs: [
      {
        q: "What breaks prompt cache hits?",
        a: "Injecting dynamic timestamps, random IDs, or reordered tool definitions at the start of the system prompt invalidates prefix caching.",
      },
      {
        q: "Is prompt caching useful for MCP tool servers?",
        a: "Yes — MCP servers inject large static tool catalogs on every agent turn, making prefix caching the highest-leverage immediate optimization.",
      },
      {
        q: "How big are the cache read discounts by provider?",
        a: "Anthropic discounts cached input reads by 90% ($3.00 to $0.30/1M on Sonnet 4), Google Gemini discounts by 75%, and OpenAI discounts GPT-4o by 50% and GPT-4.1 by 75%.",
      },
      {
        q: "Should system rules and few-shot examples go before user messages?",
        a: "Always place immutable instructions, tool schemas, and few-shot examples first, followed by variable RAG snippets and user queries at the tail.",
      },
      {
        q: "Does prompt caching reduce time-to-first-token latency too?",
        a: "Yes. Reading precomputed KV cache states skips redundant prefill compute on 10k–100k token prompts, often cutting TTFT by 40% to 75%.",
      },
    ],
  },
  "batch-api-50pct-savings": {
    slug: "batch-api-50pct-savings",
    title: "Batch LLM API 50% Discount Calculator for Async Agent Pipelines",
    description:
      "Quantify monthly savings when moving evals, enrichment, summarization, and SEO generation from real-time endpoints to 24-hour Batch APIs.",
    primaryId: "gpt-4.1",
    secondaryId: "gemini-2.5-flash",
    defaultInput: { inputTokens: 12000, outputTokens: 2500, callsPerDay: 1500, cachedRatio: 0.2, batch: true },
    takeaway:
      "Async Batch APIs cut token rates by 50% across OpenAI, Anthropic, Google, and DeepSeek with zero prompt rewrite required.",
    pitfalls: [
      "Sending real-time synchronous traffic when users only check a daily digest wastes 100% of the 50% Batch API rebate and hits RPM rate limits.",
      "Combining multi-turn dependent tool chains into a single batch fails because each batch item runs independently without intermediate tool callbacks.",
      "Using Grok 3 Mini or providers without a 50% batch tier forfeits half-price async scaling compared to GPT-4.1, Claude, or Gemini 2.5 Flash.",
    ],
    honestTradeoff:
      "Choose real-time synchronous APIs if a human or live webhook waits under 5 seconds for streaming output. Pick async Batch APIs (especially stacked with Gemini 2.5 Flash or GPT-4.1) for nightly eval suites, CRM enrichment, catalog tagging, and pSEO content pipelines.",
    faqs: [
      {
        q: "Which workloads belong on Batch APIs?",
        a: "Nightly evals, dataset labeling, document OCR/summarization, and programmatic catalog updates where 1-24h latency is acceptable.",
      },
      {
        q: "Can Batch discounts stack with model tiering?",
        a: "Yes — switching from uncached GPT-4o realtime to batched DeepSeek V3 or Gemini 2.5 Flash can reduce LLM spend by over 95%.",
      },
      {
        q: "How long do Batch API jobs typically take in practice?",
        a: "While SLAs promise 24-hour turnaround, most OpenAI, Anthropic, and Gemini batches complete in 15 minutes to 4 hours during off-peak windows.",
      },
      {
        q: "Do Batch APIs help bypass strict requests-per-minute quotas?",
        a: "Yes. Batch queues allocate separate, much higher enqueued token pools so bulk backfills never throttle your live production users.",
      },
      {
        q: "What file format do OpenAI and Anthropic Batch APIs require?",
        a: "Standard JSONL files where each line specifies a unique custom_id, method, model, and messages payload, making migration from live REST calls trivial.",
      },
    ],
  },
  "openai-skydive-vs-kalino-tokenmargin": {
    slug: "openai-skydive-vs-kalino-tokenmargin",
    title: "OpenAI Skydive vs Open-Source Lightweight Runners & TokenMargin Cost Math",
    description:
      "Compare heavyweight OpenAI-hosted agent runners like Skydive against lightweight 10 MB open-source alternatives (Kalino) paired with GPT-4.1/Gemini 2.5 Flash routing.",
    primaryId: "gemini-2.5-flash",
    secondaryId: "gpt-4.1",
    defaultInput: { inputTokens: 18000, outputTokens: 2000, callsPerDay: 400, cachedRatio: 0.6, batch: false },
    takeaway:
      "Pairing a lightweight open-source runner (like 10 MB Kalino) with explicit model tiering and 60% prefix caching cuts recurring token burn by 80–92% versus defaulting all agent steps to flagship OpenAI models.",
    pitfalls: [
      "Hosted agent sandboxes bundle opaque retry loops and multi-step planner prompts that multiply input token volume 3–5x per user task without visibility.",
      "Using a single frontier model for file-listing, grep, and final synthesis bills $2–$15/1M on boilerplate steps that Gemini 2.5 Flash ($0.15/1M) handles identically.",
      "Skipping deterministic budget circuit breakers lets an autonomous sandbox spin through $50–$200 overnight on stalled tool retries.",
    ],
    honestTradeoff:
      "Choose a managed OpenAI hosted runner if your team wants zero infrastructure maintenance and accepts higher per-task token overhead. Pick a lightweight self-hosted open-source runner (such as Kalino) plus a multi-provider CostGuard router if you want full binary auditability, local repo speed, and 10x lower monthly API spend.",
    faqs: [
      {
        q: "Why do hosted AI agent wrappers cost more than raw LLM API calls?",
        a: "Hosted wrappers prepend hidden system prompts, retry failed tool calls silently, and default to high-tier models for every intermediate step, inflating billed tokens 3x to 5x.",
      },
      {
        q: "How much does routing routine agent steps to Gemini 2.5 Flash save vs GPT-4.1?",
        a: "At 18,000 input tokens and 2,000 output tokens across 400 daily runs with 60% caching, Gemini 2.5 Flash cuts monthly spend by more than 85% compared to GPT-4.1.",
      },
      {
        q: "Can lightweight open-source runners like Kalino use prompt caching?",
        a: "Yes. Keeping static system rules and tool schemas at the top of the prompt prefix unlocks 50% to 90% cached input discounts across OpenAI, Anthropic, and Google.",
      },
      {
        q: "How do I prevent runaway loops in a self-hosted coding or research agent?",
        a: "Enforce a hard daily USD ceiling and max-step budget guard in your LLM router middleware so stalled loops downgrade to Flash or halt before burning margin.",
      },
      {
        q: "Should teams still keep a frontier model for final code review?",
        a: "Yes. Route file discovery and triage to Flash or Haiku, and escalate only ambiguous diffs or security reviews to GPT-4.1, Sonnet 4, or Opus 4.",
      },
    ],
  },
  "gemini-flash-2027-price-hike-alternatives": {
    slug: "gemini-flash-2027-price-hike-alternatives",
    title: "Gemini 3.8 & 3.6 Flash 2027 2x Price Hike Calculator & Fallback Alternatives",
    description:
      "Compare Jan 1, 2027 Gemini 3.8/3.6 Flash doubled pricing ($1.50/$7.50 per 1M, up from $0.75/$3.75) against DeepSeek V4.1 Flash, Gemini 3.5 Flash-Lite, and GPT-4o mini.",
    primaryId: "gemini-3.8-flash",
    secondaryId: "deepseek-flash",
    defaultInput: { inputTokens: 15000, outputTokens: 2000, callsPerDay: 1200, cachedRatio: 0.4, batch: false, window: "off-peak" },
    takeaway:
      "On January 1, 2027, Gemini 3.8 Flash and 3.6 Flash double across input ($0.75 to $1.50/1M), output ($3.75 to $7.50/1M), caching ($0.075 to $0.15/1M), batch, and TTS; routing routine traffic to DeepSeek V4.1 Flash or Gemini 3.5 Flash-Lite recovers 75% to 90% of that margin loss.",
    pitfalls: [
      "Same model ID, double invoice overnight: Gemini 3.8 Flash and 3.6 Flash jump from $0.75/$3.75 to $1.50/$7.50 per 1M on Jan 1, 2027 with zero code change — doubling caching, batch, priority, and Gemini 3.8 TTS bills too.",
      "Thinking tokens bill at the new $7.50/1M output tier on Gemini 3.8 Flash, turning verbose chain-of-thought extraction jobs 12.5x costlier than DeepSeek V4.1 Flash off-peak ($0.60/1M).",
      "Blindly migrating everything to DeepSeek V4.1 Flash without checking UTC clock windows hits 2x weekday peak rates (01:00–04:00 & 06:00–10:00 UTC), eroding half your migration savings unless your router fails over to Flash-Lite or GPT-4o mini.",
    ],
    honestTradeoff:
      "Choose Gemini Flash if enterprise compliance, Google Vertex VPC peering, or native 1M multimodal audio/video ingestion matter more than token margin even at $1.50/$7.50 per 1M on Gemini 3.8 Flash. Migrate high-volume text, JSON extraction, and agent classification steps to DeepSeek V4.1 Flash ($0.15/$0.60 off-peak) or Gemini 3.5 Flash-Lite ($0.30/$2.50, spared from the Jan 1 hike) via a deterministic tier router.",
    faqs: [
      {
        q: "Which Gemini models doubled in price on January 1, 2027?",
        a: "Google doubled paid API rates for Gemini 3.8 Flash and Gemini 3.6 Flash on Jan 1, 2027 — raising input from $0.75 to $1.50/1M, output from $3.75 to $7.50/1M, cached input from $0.075 to $0.15/1M, and doubling Batch, Priority, and Gemini 3.8 TTS pricing.",
      },
      {
        q: "Was Gemini Flash-Lite affected by the January 1, 2027 price hike?",
        a: "No. Gemini 3.5 Flash-Lite ($0.30/1M input, $0.03/1M cached, $2.50/1M output) was spared from the Jan 1, 2027 2x increase, making it the lowest-friction stay-in-Vertex downgrade.",
      },
      {
        q: "How much cheaper is DeepSeek V4.1 Flash vs post-hike Gemini 3.8 Flash?",
        a: "At 15,000 input tokens and 2,000 output tokens across 1,200 daily calls with 40% caching, post-hike Gemini 3.8 Flash costs ~$1,074/mo versus ~$98/mo on DeepSeek V4.1 Flash off-peak (or ~$197/mo during weekday peak UTC hours).",
      },
      {
        q: "Can I keep Gemini 3.8 Flash only for hard tasks and downgrade routine calls?",
        a: "Yes. Use a 3-tier CostGuard router: send 70% of classification/extraction to Gemini 3.5 Flash-Lite or DeepSeek V4.1 Flash, 25% to Gemini 3.8 Flash or GPT-4.1, and 5% critical escalations to Sonnet 4 or Opus 4.",
      },
      {
        q: "Does the 50% Batch API discount still apply to Gemini 3.8 Flash after Jan 1, 2027?",
        a: "Yes, Batch API still cuts the new standard rates by 50% ($0.75/1M input and $3.75/1M output) — which ironically equals what real-time Gemini 3.8 Flash cost before the Jan 1 hike.",
      },
    ],
  },
  "avoid-ai-vendor-lock-in": {
    slug: "avoid-ai-vendor-lock-in",
    title: "Avoid AI Vendor Lock-In: Multi-Provider LLM Router & Cost Calculator (2027)",
    description:
      "Compare single-vendor Claude Sonnet 4 ($3/$15 per 1M) or post-hike Gemini 3.8 Flash ($1.50/$7.50) against portable multi-provider routing via DeepSeek V4.1 Flash, GPT-4.1, and Gemini 3.5 Flash-Lite.",
    primaryId: "claude-sonnet-4",
    secondaryId: "deepseek-flash",
    defaultInput: { inputTokens: 16000, outputTokens: 2000, callsPerDay: 800, cachedRatio: 0.5, batch: false, window: "off-peak" },
    takeaway:
      "Binding app prompts to Anthropic-only cache_control syntax or Google-only Flash IDs leaves teams exposed to sudden 2x price hikes and policy shifts; normalizing chat completions + provider fallback cuts monthly spend 70–90% with zero single-lab lock-in.",
    pitfalls: [
      "Vendor-specific SDK wrappers (custom Anthropic beta headers, Vertex-only tool schemas, or proprietary Assistant threads) turn a 1-day model switch into a 3-week rewrite when pricing doubles or rate limits throttle.",
      "Provider-locked prompt caching breaks cross-lab failover: failing over from Anthropic ($0.30/1M cached) to uncached OpenAI or Gemini 3.8 Flash without prefix normalization spikes cost 5x–10x mid-incident.",
      "Hardcoding one model string across classification, RAG, and coding steps forfeits both outage resilience and 80% budget routing savings when DeepSeek V4.1 Flash ($0.15/$0.60 off-peak) or Gemini 3.5 Flash-Lite ($0.30/$2.50) suffice.",
    ],
    honestTradeoff:
      "Choose Claude Sonnet 4 on Anthropic directly if you have strict enterprise BAA or VPC contracts tied exclusively to one cloud and zero engineering appetite for routing fallbacks. Pick an OpenAI-compatible multi-provider shim + deterministic CostGuard router if you want instant failover across Anthropic, OpenAI, Google, DeepSeek, and local open weights without re-architecting.",
    faqs: [
      {
        q: "How do engineering teams avoid AI vendor lock-in without losing quality?",
        a: "Keep prompts in portable JSON message schemas behind a thin OpenAI-compatible router that separates routing tiers (fast classification, primary coding, hard escalation) and falls back automatically on 429/5xx or price spikes.",
      },
      {
        q: "Can portable multi-provider routers still use prompt caching?",
        a: "Yes. Place static system instructions and sorted tool schemas at the top of the prompt array, then attach provider-specific cache hints only in the adapter layer so Anthropic, OpenAI, and Gemini all hit prefix cache independently.",
      },
      {
        q: "How much does multi-provider routing save vs single-vendor Claude Sonnet 4?",
        a: "At 16,000 input and 2,000 output tokens across 800 daily calls with 50% caching, routing routine 70% workloads to DeepSeek V4.1 Flash or Gemini 3.5 Flash-Lite cuts monthly LLM spend by more than 80% while eliminating single-provider outage risk.",
      },
      {
        q: "What breaks when failing over from Anthropic or OpenAI to open-weight or Gemini models?",
        a: "Strict JSON tool-calling schemas, max_tokens defaults, and temperature ranges vary slightly by lab; validating structured outputs with a deterministic JSON Schema parser at the router boundary makes model swaps invisible to downstream code.",
      },
      {
        q: "Why avoid heavyweight hosted AI gateway SaaS fees when escaping vendor lock-in?",
        a: "Swapping single-LLM lock-in for a closed proxy gateway re-introduces egress latency and per-seat tax; a <200-line zero-dependency Node.js or Python CostGuard router runs inside your own VPC with zero markup.",
      },
    ],
  },
};
