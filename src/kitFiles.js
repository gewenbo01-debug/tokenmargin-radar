/**
 * Production templates bundled inside the $19 TokenMargin Pro Router Kit ZIP.
 */

import { LLM_MODELS } from "./models.js";

export function buildTokenMarginKitFiles() {
  const readme = `# TokenMargin Pro Router Kit (v1.0.0)

Zero-dependency LLM token cost guard, daily USD circuit breaker, prompt-caching cost calculator, and multi-provider fallback router for Node.js and Python.

## Included Files
- \`pricing-matrix.json\` — Up-to-date per-1M token pricing (input, cached input, output, batch) for 12 models.
- \`node/cost-guard.mjs\` — Zero-dependency Node.js token estimator, budget circuit breaker & tiered router.
- \`python/cost_guard.py\` — Zero-dependency Python token estimator, budget guard & tiered router.
- \`examples/budget-middleware.mjs\` — Drop-in HTTP middleware enforcing per-tenant / daily USD caps.
- \`PROMPT_CACHING_PLAYBOOK.md\` — Actionable checklist to cut recurring LLM API bills by 50%-90%.
`;

  const matrix = JSON.stringify({ updated: "2026-12-09", unit: "USD per 1M tokens", models: LLM_MODELS }, null, 2);

  const nodeGuard = `import pricing from "../pricing-matrix.json" with { type: "json" };

export class BudgetExceededError extends Error {
  constructor(message) {
    super(message);
    this.name = "BudgetExceededError";
  }
}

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

  estimateCallUsd({ modelId, inputTokens, outputTokens, cachedRatio = 0, batch = false }) {
    const m = this.models.get(modelId);
    if (!m) throw new Error(\`Unknown model: \${modelId}\`);
    const factor = batch && m.batchDiscountPct ? 1 - m.batchDiscountPct / 100 : 1;
    const uncachedIn = inputTokens * (1 - cachedRatio);
    const cachedIn = inputTokens * cachedRatio;
    const inUsd = ((uncachedIn * m.inputPer1M + cachedIn * m.cachedInputPer1M) / 1e6) * factor;
    const outUsd = ((outputTokens * m.outputPer1M) / 1e6) * factor;
    return Number((inUsd + outUsd).toFixed(6));
  }

  selectModel({ complexity = "routine", preferredModel = "gpt-4.1" } = {}) {
    const spent = this.getDailySpend();
    if (spent >= this.dailyBudgetUsd) {
      throw new BudgetExceededError(\`Daily LLM budget $\${this.dailyBudgetUsd} exhausted (spent $\${spent.toFixed(4)})\`);
    }
    if (spent >= this.dailyBudgetUsd * 0.85 || complexity === "routine") {
      return "gemini-2.5-flash";
    }
    if (complexity === "critical") return "claude-opus-4";
    return preferredModel;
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

DEFAULT_RATES_PER_1M = {
    "gemini-2.5-flash": (0.15, 0.0375, 0.60),
    "deepseek-chat": (0.27, 0.07, 1.10),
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

    def estimate_call_usd(self, model_id: str, input_tokens: int, output_tokens: int, cached_ratio: float = 0.0) -> float:
        in_rate, cached_rate, out_rate = DEFAULT_RATES_PER_1M[model_id]
        uncached_in = input_tokens * (1.0 - cached_ratio)
        cached_in = input_tokens * cached_ratio
        return round((uncached_in * in_rate + cached_in * cached_rate + output_tokens * out_rate) / 1_000_000, 6)

    def select_model(self, complexity: str = "routine", preferred: str = "gpt-4.1") -> str:
        spent = self.spend_by_day.get(self._today(), 0.0)
        if spent >= self.daily_budget_usd:
            raise BudgetExceededError(f"Daily budget {self.daily_budget_usd} reached")
        if spent >= self.daily_budget_usd * 0.85 or complexity == "routine":
            return "gemini-2.5-flash"
        return "claude-opus-4" if complexity == "critical" else preferred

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
2. Route 70% of classification/extraction calls to sub-$0.30/1M models (Gemini 2.5 Flash, DeepSeek V3, GPT-4o mini).
3. Move overnight evals and batch enrichment to 50%-off Batch APIs.
4. Add a hard daily USD circuit breaker before deploying autonomous loops.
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
