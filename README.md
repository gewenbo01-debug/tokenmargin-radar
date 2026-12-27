# TokenMargin Radar

[![TokenMargin Radar MCP connector](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/tokenmargin-radar/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/tokenmargin-radar)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-gewenbo01-debug-tokenmargin-radar-6e613bd2/badge.svg)](https://www.tensorblock.co/mcp/servers/github-gewenbo01-debug-tokenmargin-radar-6e613bd2)


Live LLM API Pricing Calculator, Prompt Caching Simulator, Multi-Provider Budget Router Kit ($19), and local `stdio` + remote Streamable HTTP MCP Server.

## Local `stdio` MCP & CLI (Zero Dependencies)

```bash
# Estimate per-call, daily & monthly cost across 12 LLMs
npx -y github:gewenbo01-debug/tokenmargin-radar --estimate 10000 1500 500 0.5
```

Claude Desktop / Cursor `mcpServers` config:

```json
{
  "mcpServers": {
    "tokenmargin-radar": {
      "command": "npx",
      "args": ["-y", "github:gewenbo01-debug/tokenmargin-radar", "--stdio"]
    }
  }
}
```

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
