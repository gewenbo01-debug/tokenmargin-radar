/**
 * LLM API Pricing Matrix, Prompt Cost Estimator, Multi-Provider Router & SEO Comparison Data.
 * Prices expressed in USD per 1,000,000 tokens.
 */

export const LLM_MODELS = [
  {
    id: "deepseek-chat",
    name: "DeepSeek V3 (deepseek-chat)",
    provider: "DeepSeek",
    tier: "budget",
    inputPer1M: 0.27,
    cachedInputPer1M: 0.07,
    outputPer1M: 1.10,
    batchDiscountPct: 50,
    contextK: 128,
    strengths: ["extraction", "chat", "coding"],
    qualityScore: 87,
    latencyTier: "fast",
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
    id: "deepseek-reasoner",
    name: "DeepSeek R1 (deepseek-reasoner)",
    provider: "DeepSeek",
    tier: "balanced",
    inputPer1M: 0.55,
    cachedInputPer1M: 0.14,
    outputPer1M: 2.19,
    batchDiscountPct: 50,
    contextK: 128,
    strengths: ["reasoning", "coding", "math"],
    qualityScore: 91,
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

export function estimateModelCost(model, opts = {}) {
  const inputTokens = clampNum(opts.inputTokens, 10000, 1, 10000000);
  const outputTokens = clampNum(opts.outputTokens, 1500, 1, 2000000);
  const callsPerDay = clampNum(opts.callsPerDay, 500, 1, 10000000);
  const cachedRatio = clampNum(opts.cachedRatio, 0, 0, 0.95);
  const batch = parseBool(opts.batch);

  const batchFactor = batch && model.batchDiscountPct > 0 ? 1 - model.batchDiscountPct / 100 : 1;
  const uncachedIn = inputTokens * (1 - cachedRatio);
  const cachedIn = inputTokens * cachedRatio;

  const inputCostPerCall =
    ((uncachedIn * model.inputPer1M + cachedIn * model.cachedInputPer1M) / 1e6) * batchFactor;
  const outputCostPerCall = ((outputTokens * model.outputPer1M) / 1e6) * batchFactor;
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
    costPerCallUsd: Number(costPerCallUsd.toFixed(6)),
    dailyCostUsd: Number(dailyCostUsd.toFixed(2)),
    monthlyCostUsd: Number(monthlyCostUsd.toFixed(2)),
    pricingRatesPer1M: {
      input: model.inputPer1M,
      cachedInput: model.cachedInputPer1M,
      output: model.outputPer1M,
      batchDiscountPct: model.batchDiscountPct,
    },
  };
}

export function estimateAllModels(query = {}) {
  const inputTokens = clampNum(query.inputTokens, 10000, 1, 10000000);
  const outputTokens = clampNum(query.outputTokens, 1500, 1, 2000000);
  const callsPerDay = clampNum(query.callsPerDay, 500, 1, 10000000);
  const cachedRatio = clampNum(query.cachedRatio, 0, 0, 0.95);
  const batch = parseBool(query.batch);

  const estimates = LLM_MODELS.map((m) =>
    estimateModelCost(m, { inputTokens, outputTokens, callsPerDay, cachedRatio, batch })
  ).sort((a, b) => a.monthlyCostUsd - b.monthlyCostUsd);

  const cheapest = estimates[0];
  const baseline = estimates.find((e) => e.id === "gpt-4o") || estimates[estimates.length - 1];
  const frontierBest = estimates
    .filter((e) => e.qualityScore >= 94)
    .sort((a, b) => a.monthlyCostUsd - b.monthlyCostUsd)[0];

  const monthlySavingsVsGpt4o = Number((baseline.monthlyCostUsd - cheapest.monthlyCostUsd).toFixed(2));

  return {
    workload: { inputTokens, outputTokens, callsPerDay, cachedRatio, batch },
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

  const scored = LLM_MODELS.map((m) => {
    const std = estimateModelCost(m, { inputTokens, outputTokens, callsPerDay: 1, cachedRatio: 0, batch: false });
    const cached50 = estimateModelCost(m, { inputTokens, outputTokens, callsPerDay: 1, cachedRatio: 0.5, batch: false });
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
    inputs: { task, monthlyBudgetUsd, inputTokens, outputTokens, latencyPriority },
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
    title: "DeepSeek V3 vs Claude 3.5 Haiku API Cost Comparison",
    description:
      "Compare DeepSeek V3 ($0.27/$1.10 per 1M) vs Claude 3.5 Haiku ($0.80/$4.00 per 1M) for high-volume extraction, classification, and agent routing.",
    primaryId: "deepseek-chat",
    secondaryId: "claude-3.5-haiku",
    defaultInput: { inputTokens: 6000, outputTokens: 800, callsPerDay: 2500, cachedRatio: 0.35, batch: false },
    takeaway:
      "DeepSeek V3 costs roughly 3x less on input and 3.6x less on output than Claude 3.5 Haiku, while Haiku offers ultra-low latency and 90% prompt cache discounts ($0.08/1M).",
    pitfalls: [
      "Output verbosity eats 70% of budget-tier bills: at $4.00/1M output, an unguarded Haiku JSON formatter costs 3.6x more than DeepSeek V3 ($1.10/1M).",
      "Cross-region compliance & enterprise DPA requirements often block direct China-hosted endpoints even when raw unit economics favor DeepSeek V3.",
      "Unconstrained retries on malformed JSON double effective token spend; enforce strict JSON schema mode and max_tokens caps on both models.",
    ],
    honestTradeoff:
      "Choose Claude 3.5 Haiku if you need US/EU enterprise compliance, sub-500ms time-to-first-token, or 90% Anthropic prefix caching ($0.08/1M) inside an existing Claude stack. Pick DeepSeek V3 if you process millions of background classification, scraping, or code-diff tokens where raw dollar margin dominates.",
    faqs: [
      {
        q: "Which model is best for structured JSON extraction at scale?",
        a: "DeepSeek V3 and Gemini 2.5 Flash deliver the lowest unit economics under $0.30/1M input for structured extraction pipelines.",
      },
      {
        q: "Does batch mode cut both models by 50%?",
        a: "Yes — asynchronous batch APIs apply a 50% discount across both DeepSeek and Anthropic Haiku for non-realtime workloads.",
      },
      {
        q: "When does Claude 3.5 Haiku beat DeepSeek V3 on input price?",
        a: "Only when 85%+ of your prompt sits inside Anthropic's warm prefix cache ($0.08/1M) and output tokens stay very short (<150 tokens per call).",
      },
      {
        q: "What is the monthly cost of 2,500 daily extraction calls on each?",
        a: "At 6,000 input and 800 output tokens with 35% caching, DeepSeek V3 runs roughly $160/mo compared to $445/mo on Claude 3.5 Haiku.",
      },
      {
        q: "How should a router pair Haiku or DeepSeek with frontier models?",
        a: "Use DeepSeek V3 or Haiku as the Tier-1 classifier handling 70% of traffic, escalating only ambiguous or failed schema outputs to Sonnet 4 or GPT-4.1.",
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
};
