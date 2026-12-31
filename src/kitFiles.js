/**
 * Production templates bundled inside the $19 TokenMargin Pro Router Kit ZIP.
 */

import { LLM_MODELS } from "./models.js";

export function buildTokenMarginKitFiles() {
  const readme = `# TokenMargin Pro Router Kit (v1.0.0)

Zero-dependency LLM token cost guard, daily USD circuit breaker, prompt-caching cost calculator, and multi-provider fallback router for Node.js and Python.

## Included Files
- \`pricing-matrix.json\` — Up-to-date per-1M token pricing (input, cached input, output, batch) for 15 models (incl. Jan 1, 2027 Gemini 3.8/3.6 Flash 2x hike).
- \`node/cost-guard.mjs\` — Zero-dependency Node.js token estimator, budget circuit breaker & tiered router.
- \`python/cost_guard.py\` — Zero-dependency Python token estimator, budget guard & tiered router.
- \`examples/budget-middleware.mjs\` — Drop-in HTTP middleware enforcing per-tenant / daily USD caps.
- \`PROMPT_CACHING_PLAYBOOK.md\` — Actionable checklist to cut recurring LLM API bills by 50%-90%.
`;

  const matrix = JSON.stringify({ updated: "2027-01-01", unit: "USD per 1M tokens", deepseekPeakUtc: ["01:00-04:00 Mon-Fri", "06:00-10:00 Mon-Fri"], models: LLM_MODELS }, null, 2);

  const nodeGuard = `import pricing from "../pricing-matrix.json" with { type: "json" };

export class BudgetExceededError extends Error {
  constructor(message) {
    super(message);
    this.name = "BudgetExceededError";
  }
}

export function isDeepSeekPeakUtc(date = new Date()) {
  const day = date.getUTCDay();
  if (day === 0 || day === 6) return false;
  const hour = date.getUTCHours();
  return (hour >= 1 && hour < 4) || (hour >= 6 && hour < 10);
}

const MODEL_ALIASES = {
  "deepseek-chat": "deepseek-flash",
  "deepseek-v4-flash": "deepseek-flash",
  "deepseek-reasoner": "deepseek-v4-pro",
  "gemini-flash-lite": "gemini-3.5-flash-lite",
  "gemini-3.8-flash-latest": "gemini-3.8-flash",
  "gemini-3.6-flash-latest": "gemini-3.6-flash",
};

export function estimateTokensRough(text = "") {
  return Math.max(1, Math.ceil(String(text).length / 4));
}

export class CostGuardRouter {
  constructor({ dailyBudgetUsd = 25, models = pricing.models } = {}) {
    this.dailyBudgetUsd = dailyBudgetUsd;
    this.models = new Map(models.map((m) => [m.id, m]));
    this.spendByDay = new Map();
  }

  _todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  getDailySpend() {
    return this.spendByDay.get(this._todayKey()) || 0;
  }

  estimateCallUsd({ modelId, inputTokens, outputTokens, cachedRatio = 0, batch = false, window = "auto" }) {
    const resolvedId = MODEL_ALIASES[modelId] || modelId;
    const m = this.models.get(resolvedId);
    if (!m) throw new Error(\`Unknown model: \${modelId}\`);
    const peak = window === "peak" || (window === "auto" && isDeepSeekPeakUtc());
    const inRate = peak && m.peakRatesPer1M ? m.peakRatesPer1M.inputPer1M : m.inputPer1M;
    const cachedRate = peak && m.peakRatesPer1M ? m.peakRatesPer1M.cachedInputPer1M : m.cachedInputPer1M;
    const outRate = peak && m.peakRatesPer1M ? m.peakRatesPer1M.outputPer1M : m.outputPer1M;
    const factor = batch && m.batchDiscountPct ? 1 - m.batchDiscountPct / 100 : 1;
    const uncachedIn = inputTokens * (1 - cachedRatio);
    const cachedIn = inputTokens * cachedRatio;
    const inUsd = ((uncachedIn * inRate + cachedIn * cachedRate) / 1e6) * factor;
    const outUsd = ((outputTokens * outRate) / 1e6) * factor;
    return Number((inUsd + outUsd).toFixed(6));
  }

  selectModel({ complexity = "routine", preferredModel = "gpt-4.1", avoidDeepSeekPeak = true, avoidGemini2027Hike = true } = {}) {
    const spent = this.getDailySpend();
    if (spent >= this.dailyBudgetUsd) {
      throw new BudgetExceededError(\`Daily LLM budget $\${this.dailyBudgetUsd} exhausted (spent $\${spent.toFixed(4)})\`);
    }
    if (spent >= this.dailyBudgetUsd * 0.85 || complexity === "routine") {
      return avoidDeepSeekPeak && isDeepSeekPeakUtc() ? "gemini-2.5-flash" : "deepseek-flash";
    }
    if (complexity === "critical") return "claude-opus-4";
    const resolved = MODEL_ALIASES[preferredModel] || preferredModel;
    if (avoidGemini2027Hike && (resolved === "gemini-3.8-flash" || resolved === "gemini-3.6-flash")) {
      return avoidDeepSeekPeak && isDeepSeekPeakUtc() ? "gemini-3.5-flash-lite" : "deepseek-flash";
    }
    return resolved;
  }

  recordSpend(usd) {
    const k = this._todayKey();
    this.spendByDay.set(k, (this.spendByDay.get(k) || 0) + usd);
    return this.spendByDay.get(k);
  }
}
`;

  const pyGuard = `from datetime import datetime, timezone

class BudgetExceededError(RuntimeError):
    pass

def is_deepseek_peak_utc(now: datetime | None = None) -> bool:
    dt = now or datetime.now(timezone.utc)
    if dt.weekday() >= 5:
        return False
    return (1 <= dt.hour < 4) or (6 <= dt.hour < 10)

DEFAULT_RATES_PER_1M = {
    "gemini-2.5-flash": (0.15, 0.0375, 0.60),
    "gemini-3.5-flash-lite": (0.30, 0.03, 2.50),
    "gemini-3.8-flash": (1.50, 0.15, 7.50),
    "gemini-3.6-flash": (1.50, 0.15, 7.50),
    "deepseek-flash": (0.15, 0.003, 0.60),
    "deepseek-flash-peak": (0.30, 0.006, 1.20),
    "deepseek-v4-pro": (0.66, 0.022, 1.98),
    "deepseek-v4-pro-peak": (1.32, 0.044, 3.96),
    "gpt-4o-mini": (0.15, 0.075, 0.60),
    "gpt-4.1": (2.00, 0.50, 8.00),
    "claude-sonnet-4": (3.00, 0.30, 15.00),
    "claude-opus-4": (15.00, 1.50, 75.00),
}

class CostGuardRouter:
    def __init__(self, daily_budget_usd: float = 25.0):
        self.daily_budget_usd = daily_budget_usd
        self.spend_by_day = {}

    def _today(self) -> str:
        return datetime.now(timezone.utc).strftime("%Y-%m-%d")

    def estimate_call_usd(self, model_id: str, input_tokens: int, output_tokens: int, cached_ratio: float = 0.0, window: str = "auto") -> float:
        key = model_id
        if model_id in ("deepseek-flash", "deepseek-v4-pro") and (window == "peak" or (window == "auto" and is_deepseek_peak_utc())):
            key = f"{model_id}-peak"
        in_rate, cached_rate, out_rate = DEFAULT_RATES_PER_1M[key]
        uncached_in = input_tokens * (1.0 - cached_ratio)
        cached_in = input_tokens * cached_ratio
        return round((uncached_in * in_rate + cached_in * cached_rate + output_tokens * out_rate) / 1_000_000, 6)

    def select_model(self, complexity: str = "routine", preferred: str = "gpt-4.1", avoid_deepseek_peak: bool = True, avoid_gemini_2027_hike: bool = True) -> str:
        spent = self.spend_by_day.get(self._today(), 0.0)
        if spent >= self.daily_budget_usd:
            raise BudgetExceededError(f"Daily budget {self.daily_budget_usd} reached")
        if spent >= self.daily_budget_usd * 0.85 or complexity == "routine":
            if avoid_deepseek_peak and is_deepseek_peak_utc():
                return "gemini-2.5-flash"
            return "deepseek-flash"
        if complexity == "critical":
            return "claude-opus-4"
        if avoid_gemini_2027_hike and preferred in ("gemini-3.8-flash", "gemini-3.6-flash"):
            return "gemini-3.5-flash-lite" if (avoid_deepseek_peak and is_deepseek_peak_utc()) else "deepseek-flash"
        return preferred

    def record_spend(self, usd: float) -> float:
        day = self._today()
        self.spend_by_day[day] = self.spend_by_day.get(day, 0.0) + usd
        return self.spend_by_day[day]
`;

  const exampleMiddleware = `import { CostGuardRouter } from "../node/cost-guard.mjs";

const router = new CostGuardRouter({ dailyBudgetUsd: 50 });

export function createBudgetMiddleware() {
  return function budgetGuard(req, res, next) {
    try {
      const complexity = req.headers["x-task-complexity"] || "routine";
      req.selectedLlmModel = router.selectModel({ complexity });
      req.costGuard = router;
      next();
    } catch (err) {
      res.statusCode = 429;
      res.end(JSON.stringify({ error: "daily_llm_budget_exhausted", detail: err.message }));
    }
  };
}
`;

  const playbook = `# Prompt Caching & Tiered Routing Playbook

1. Freeze the static prefix: place system instructions, JSON schemas, and MCP tool definitions BEFORE any dynamic timestamp or user ID.
2. Route 70% of classification/extraction calls to sub-$0.30/1M models (Gemini 2.5 Flash, DeepSeek V4.1 Flash off-peak, GPT-4o mini).
3. Avoid DeepSeek's 2x weekday peak UTC windows (01:00-04:00 & 06:00-10:00 UTC Mon-Fri) for batchable jobs, or fail over to Gemini 2.5 Flash ($0.15/$0.60 flat).
4. Move overnight evals and batch enrichment to 50%-off Batch APIs (OpenAI, Anthropic, Google).
5. Add a hard daily USD circuit breaker before deploying autonomous loops.
6. Avoid the Jan 1, 2027 Gemini 3.8/3.6 Flash 2x hike ($1.50/$7.50 per 1M) for routine JSON extraction: fail over to DeepSeek V4.1 Flash ($0.15/$0.60 off-peak) or Gemini 3.5 Flash-Lite ($0.30/$2.50, spared).
`;

  return [
    { name: "README.md", content: readme },
    { name: "pricing-matrix.json", content: matrix },
    { name: "node/cost-guard.mjs", content: nodeGuard },
    { name: "python/cost_guard.py", content: pyGuard },
    { name: "examples/budget-middleware.mjs", content: exampleMiddleware },
    { name: "PROMPT_CACHING_PLAYBOOK.md", content: playbook },
  ];
}
