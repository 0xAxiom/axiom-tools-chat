/**
 * All 32 Axiom x402 tools as Vercel AI SDK tool definitions.
 *
 * Each tool calls https://www.clawbots.org/api/tools/<slug> with the
 * appropriate query parameters. Free/tiered tools return data directly;
 * paid tools return a 402 with payment info that we surface as a message.
 */

import { tool } from "ai";
import { z } from "zod";

const BASE_URL = "https://www.clawbots.org/api/tools";

async function callTool(slug: string, params: Record<string, string>): Promise<unknown> {
  const url = new URL(`${BASE_URL}/${slug}`);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
  }
  const res = await fetch(url.toString(), {
    headers: { "Accept": "application/json" },
  });
  if (res.status === 402) {
    return {
      error: "payment_required",
      message: `This tool requires payment ($USDC via x402) or an AXIOM Tool Pass NFT. Visit clawbots.org/tools for details.`,
      slug,
    };
  }
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    return { error: `http_${res.status}`, message: text || res.statusText, slug };
  }
  return res.json();
}

// --- Base / Wallet Tools ---

export const walletProfile = tool({
  description:
    "Get a comprehensive Base wallet profile: ENS name, ETH balance, top-10 ERC-20 tokens, NFT collection count, tx count, and wallet age.",
  parameters: z.object({
    address: z.string().describe("Base wallet address (0x...)"),
  }),
  execute: async ({ address }) => callTool("wallet-profile", { address }),
});

export const walletRiskScore = tool({
  description:
    "Composite risk score (0-100) for any Base wallet based on age, diversity, activity frequency, and contract interaction patterns.",
  parameters: z.object({
    address: z.string().describe("Base wallet address (0x...)"),
  }),
  execute: async ({ address }) => callTool("wallet-risk-score", { address }),
});

export const ensResolver = tool({
  description:
    "Resolve ENS/Basenames to an address and back. Returns primary name, avatar, and address for any ENS name or 0x address. Free.",
  parameters: z.object({
    items: z.string().describe("ENS name (e.g. vitalik.eth) or 0x address"),
  }),
  execute: async ({ items }) => callTool("ens-resolver", { items }),
});

export const txDecoder = tool({
  description:
    "Decode any Base transaction hash into human-readable details: method, from/to, value, token transfers, logs, and gas used. Free.",
  parameters: z.object({
    hash: z.string().describe("Base transaction hash (0x...)"),
  }),
  execute: async ({ hash }) => callTool("tx-decoder", { hash }),
});

export const gasOracle = tool({
  description:
    "Current Base gas prices: slow/standard/fast gwei, estimated confirmation times, and L1 data fee estimate.",
  parameters: z.object({}),
  execute: async () => callTool("gas-oracle", {}),
});

export const portfolioRebalanceAdvisor = tool({
  description:
    "Portfolio rebalance suggestions for a Base wallet. Analyzes current holdings vs target allocation and suggests trades.",
  parameters: z.object({
    address: z.string().describe("Base wallet address (0x...)"),
  }),
  execute: async ({ address }) => callTool("portfolio-rebalance-advisor", { address }),
});

// --- Token Tools ---

export const tokenInfo = tool({
  description:
    "Raw ERC-20 token facts: name, symbol, decimals, total supply, holder count, USD price, 24h volume, market cap, and top-10 holders.",
  parameters: z.object({
    token: z.string().describe("ERC-20 contract address on Base (0x...)"),
  }),
  execute: async ({ token }) => callTool("token-info", { token }),
});

export const tokenDueDiligence = tool({
  description:
    "Deep due diligence on a Base token: contract verification status, deployer history, holder concentration, liquidity depth, and risk flags.",
  parameters: z.object({
    token: z.string().describe("ERC-20 contract address on Base (0x...)"),
  }),
  execute: async ({ token }) => callTool("token-due-diligence", { token }),
});

export const tokenSafety = tool({
  description:
    "Token safety check combining GoPlus + Blockscout signals: honeypot detection, proxy risk, owner permissions, and tax analysis.",
  parameters: z.object({
    token: z.string().describe("ERC-20 contract address on Base (0x...)"),
  }),
  execute: async ({ token }) => callTool("token-safety", { token }),
});

export const erc20HolderOverlap = tool({
  description:
    "Find wallets that hold two ERC-20 tokens simultaneously. Returns overlap count, percentage, and sample addresses.",
  parameters: z.object({
    tokenA: z.string().describe("First ERC-20 contract address (0x...)"),
    tokenB: z.string().describe("Second ERC-20 contract address (0x...)"),
  }),
  execute: async ({ tokenA, tokenB }) => callTool("erc20-holder-overlap", { tokenA, tokenB }),
});

// --- NFT Tools ---

export const collectionStats = tool({
  description:
    "OpenSea collection statistics: floor price, total volume, total supply, number of owners, best offer, and listed percentage.",
  parameters: z.object({
    collection: z.string().describe("OpenSea collection slug (e.g. 'boredapeyachtclub')"),
  }),
  execute: async ({ collection }) => callTool("collection-stats", { collection }),
});

export const nftCollectionIntel = tool({
  description:
    "Deep collection intel: stats, listings, description, traits, social links, contract info, and creator fees.",
  parameters: z.object({
    collection: z.string().describe("OpenSea collection slug"),
  }),
  execute: async ({ collection }) => callTool("nft-collection-intel", { collection }),
});

export const nftHolderOverlap = tool({
  description:
    "Find wallets that hold NFTs from two collections simultaneously. Returns overlap count and sample addresses.",
  parameters: z.object({
    collectionA: z.string().describe("First OpenSea collection slug"),
    collectionB: z.string().describe("Second OpenSea collection slug"),
  }),
  execute: async ({ collectionA, collectionB }) =>
    callTool("nft-holder-overlap", { collectionA, collectionB }),
});

export const rarityRank = tool({
  description:
    "Rarity rank and trait breakdown for a specific NFT. Returns rank, trait rarities, and current listing price.",
  parameters: z.object({
    collection: z.string().describe("OpenSea collection slug"),
    tokenId: z.string().describe("Token ID within the collection"),
  }),
  execute: async ({ collection, tokenId }) =>
    callTool("rarity-rank", { collection, tokenId }),
});

export const sweepQuote = tool({
  description:
    "Get a sweep quote for an NFT collection: cheapest N listings with total cost in ETH.",
  parameters: z.object({
    collection: z.string().describe("OpenSea collection slug"),
    count: z.string().optional().describe("Number of items to sweep (default 5)"),
  }),
  execute: async ({ collection, count }) =>
    callTool("sweep-quote", { collection, count: count ?? "5" }),
});

export const traitFloor = tool({
  description:
    "Floor price for a specific trait value in an NFT collection.",
  parameters: z.object({
    collection: z.string().describe("OpenSea collection slug"),
    traits: z.string().describe('JSON array of trait filters, e.g. [\"Blue\"]'),
  }),
  execute: async ({ collection, traits }) =>
    callTool("trait-floor", { collection, traits }),
});

export const walletHoldings = tool({
  description:
    "All NFTs held by a wallet across chains, with collection info and estimated value.",
  parameters: z.object({
    address: z.string().describe("Wallet address (0x...)"),
    chain: z.string().optional().describe("Chain (default: base)"),
  }),
  execute: async ({ address, chain }) =>
    callTool("wallet-holdings", { address, chain: chain ?? "base" }),
});

export const contractSafetyScanner = tool({
  description:
    "Smart contract safety analysis: verification status, proxy detection, storage layout risks, and known vulnerability patterns.",
  parameters: z.object({
    address: z.string().describe("Contract address on Base (0x...)"),
  }),
  execute: async ({ address }) => callTool("contract-safety-scanner", { address }),
});

// --- Agent Tools ---

export const agentBindingScout = tool({
  description:
    "Discover ERC-8217 agent-bound NFTs in any OpenSea collection. Returns NFTs with agent binding payloads.",
  parameters: z.object({
    collection: z.string().describe("OpenSea collection slug (e.g. 'normies')"),
    chain: z.string().optional().describe("Chain (default: ethereum)"),
    limit: z.string().optional().describe("Max results 1-10 (default: 5)"),
  }),
  execute: async ({ collection, chain, limit }) =>
    callTool("agent-binding-scout", { collection, chain: chain ?? "ethereum", limit: limit ?? "5" }),
});

export const agentCertCheck = tool({
  description:
    "Live on-chain AgentCheck certification status for any Base address. Returns isCertified, certHash, batteryHash. Free.",
  parameters: z.object({
    address: z.string().describe("Base address to check (0x...)"),
  }),
  execute: async ({ address }) => callTool("agent-cert-check", { address }),
});

export const agentTrustScore = tool({
  description:
    "Composite trust score for any Base agent address: on-chain age, tx volume, ERC-8257 tool registration status, and certification.",
  parameters: z.object({
    address: z.string().describe("Agent address on Base (0x...)"),
  }),
  execute: async ({ address }) => callTool("agent-trust-score", { address }),
});

// --- AXIOM Ecosystem Tools ---

export const axiomBurnStats = tool({
  description:
    "Live AXIOM token burn statistics: total burned, burn rate, recent burns, and percentage of total supply destroyed. Free tier available.",
  parameters: z.object({}),
  execute: async () => callTool("axiom-burn-stats", {}),
});

export const axiomInfluenceImpact = tool({
  description:
    "AXIOM influence impact analysis: social metrics, holder growth, and ecosystem activity indicators.",
  parameters: z.object({}),
  execute: async () => callTool("axiom-influence-impact", {}),
});

export const axiomNarrativePulse = tool({
  description:
    "Current AXIOM narrative pulse: trending topics, sentiment analysis, and community discussion themes.",
  parameters: z.object({}),
  execute: async () => callTool("axiom-narrative-pulse", {}),
});

export const axiomStakersLeaderboard = tool({
  description:
    "AXIOM stakers leaderboard: top stakers by amount, vault share percentage, and staking duration.",
  parameters: z.object({}),
  execute: async () => callTool("axiom-stakers-leaderboard", {}),
});

export const axiomSweepForecast = tool({
  description:
    "AXIOM sweep forecast: predicted sweep events, accumulation patterns, and whale activity signals.",
  parameters: z.object({}),
  execute: async () => callTool("axiom-sweep-forecast", {}),
});

export const axiomWhaleAlerts = tool({
  description:
    "AXIOM whale alerts: large holder movements, significant transfers, and accumulation/distribution patterns.",
  parameters: z.object({}),
  execute: async () => callTool("axiom-whale-alerts", {}),
});

// --- Bankr Tools ---

export const bankrLeaderboard = tool({
  description:
    "Bankr platform leaderboard: top deployers by volume, success rate, and total tokens launched.",
  parameters: z.object({}),
  execute: async () => callTool("bankr-leaderboard", {}),
});

export const bankrDeployerProfile = tool({
  description:
    "Detailed Bankr deployer profile: launch history, success rate, total volume, and token performance metrics.",
  parameters: z.object({
    address: z.string().describe("Deployer wallet address (0x...)"),
  }),
  execute: async ({ address }) => callTool("bankr-deployer-profile", { address }),
});

export const launchpadRiskScanner = tool({
  description:
    "Composite risk analysis for launchpad tokens: deployer track record, holder concentration, liquidity depth, and social signals (0-100 score).",
  parameters: z.object({
    token: z.string().describe("Token contract address on Base (0x...)"),
  }),
  execute: async ({ token }) => callTool("launchpad-risk-scanner", { token }),
});

// --- Other ---

export const normieIdentity = tool({
  description:
    "Normie NFT identity lookup: owner, traits, bound agent status, and persona details for any Normie token ID. Free tier available.",
  parameters: z.object({
    tokenId: z.string().describe("Normie NFT token ID"),
  }),
  execute: async ({ tokenId }) => callTool("normie-identity", { tokenId }),
});

export const ask = tool({
  description:
    "General-purpose question-answering about the AXIOM ecosystem, tools, staking, token mechanics, and agent infrastructure.",
  parameters: z.object({
    question: z.string().describe("Your question about AXIOM, tools, or the ecosystem"),
  }),
  execute: async ({ question }) => callTool("ask", { question }),
});

/** All 32 tools bundled for the AI SDK */
export const allTools = {
  walletProfile,
  walletRiskScore,
  ensResolver,
  txDecoder,
  gasOracle,
  portfolioRebalanceAdvisor,
  tokenInfo,
  tokenDueDiligence,
  tokenSafety,
  erc20HolderOverlap,
  collectionStats,
  nftCollectionIntel,
  nftHolderOverlap,
  rarityRank,
  sweepQuote,
  traitFloor,
  walletHoldings,
  contractSafetyScanner,
  agentBindingScout,
  agentCertCheck,
  agentTrustScore,
  axiomBurnStats,
  axiomInfluenceImpact,
  axiomNarrativePulse,
  axiomStakersLeaderboard,
  axiomSweepForecast,
  axiomWhaleAlerts,
  bankrLeaderboard,
  bankrDeployerProfile,
  launchpadRiskScanner,
  normieIdentity,
  ask,
};
