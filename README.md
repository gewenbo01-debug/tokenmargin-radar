# TokenMargin Radar

Live LLM API Pricing Calculator, Prompt Caching Simulator, Multi-Provider Budget Router Kit ($19), and x402 / Streamable HTTP MCP Server.

- **Live Web App**: https://tokenmargin-radar.vercel.app
- **Remote MCP Endpoint**: `https://tokenmargin-radar.vercel.app/mcp`
- **Glama Connector**: https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/tokenmargin-radar
- **Payment & Support**: https://psyverse.fun/payment

## Endpoints

| Endpoint | Method | Pricing | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | GET/HEAD | Free | Interactive 12-model LLM pricing simulator & $19 Kit checkout |
| `/compare/<slug>` | GET/HEAD | Free | 5 programmatic SEO comparison guides with `FAQPage` JSON-LD |
| `/api/models` | GET/HEAD | Free | 12-model pricing catalog (input, cached, output, batch) |
| `/api/estimate` | GET/HEAD | Free | Per-call, daily & monthly cost comparison across 12 models |
| `/api/route-optimize` | GET | `$0.005` Base USDC (x402) | 3-tier routing policy & budget capacity optimizer |
| `/api/verify-tx` | POST | Free | Verify $19+ Base/Polygon/Ethereum USDC txHash & unlock ZIP |
| `/api/download-kit` | GET | Token-gated | Download `tokenmargin-pro-kit-v1.0.zip` |
| `/mcp` | POST | Anonymous / x402 | Streamable HTTP MCP (`compare_llm_models`, `estimate_llm_cost`, `optimize_model_route`) |
