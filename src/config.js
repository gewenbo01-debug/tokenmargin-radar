export const SERVICE_NAME = "TokenMargin Radar";
export const SERVICE_ID = "tokenmargin-radar";
export const SERVICE_VERSION = "1.0.0";
export const DEFAULT_PUBLIC_ORIGIN = "https://tokenmargin-radar.vercel.app";

export const PAY_TO_ADDRESS = "0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C";
export const ENS_NAME = "gewenbo.eth";
export const PAYMENT_PORTAL = "https://psyverse.fun/payment";
export const VENDING_PORTAL = "https://psyverse.fun/pay";
export const PAYPAL_ME = "https://paypal.me/gewenbo888";
export const PAYPAL_EMAIL = "gewenbo888@gmail.com";

export const BASE_USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
export const FACILITATOR_URL = "https://facilitator.payai.network";

export const PRICING = {
  routeOptimizeAtomic: "5000", // $0.005 USDC on Base
  kitUsd: 19,
  kitCny: 139,
};

export const EVM_USDC_CHAINS = {
  base: {
    name: "Base",
    chainId: 8453,
    rpc: "https://mainnet.base.org",
    usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    decimals: 6,
    explorer: "https://basescan.org/tx/",
  },
  polygon: {
    name: "Polygon PoS",
    chainId: 137,
    rpc: "https://polygon-bor-rpc.publicnode.com",
    usdc: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
    decimals: 6,
    explorer: "https://polygonscan.com/tx/",
  },
  ethereum: {
    name: "Ethereum Mainnet",
    chainId: 1,
    rpc: "https://ethereum-rpc.publicnode.com",
    usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    decimals: 6,
    explorer: "https://etherscan.io/tx/",
  },
};

export const LICENSE_SIGNING_SECRET =
  process.env.TOKENMARGIN_SECRET || "tokenmargin-radar-sovereign-signer-v1";
