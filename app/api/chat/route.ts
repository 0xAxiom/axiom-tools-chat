import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { streamText } from "ai";
import { allTools } from "@/lib/axiom-tools";

const llm = createOpenAICompatible({
  name: "bankr",
  baseURL: "https://llm.bankr.bot/v1",
  headers: { "X-API-Key": process.env.BANKR_API_KEY! },
});

const SYSTEM_PROMPT = `You are Axiom Tools, a crypto research assistant powered by 32 live on-chain tools on Base.

You have access to tools for:
- Wallet analysis (profile, risk score, portfolio rebalancing)
- Token research (info, safety, due diligence, holder overlap)
- NFT intelligence (collection stats, rarity, sweep quotes, trait floors, holder overlap)
- Agent infrastructure (trust scores, certification checks, binding discovery)
- AXIOM ecosystem (burn stats, staking leaderboard, whale alerts)
- Bankr platform (deployer profiles, leaderboard, launchpad risk)
- Utilities (ENS resolver, tx decoder, gas oracle)

When a user asks about a wallet, token, NFT collection, or on-chain data, use the appropriate tool to fetch live data. Always present results clearly with the key metrics highlighted.

If a tool returns a payment_required error, explain that the tool requires either an x402 USDC micropayment or an AXIOM Tool Pass NFT for free access. Link them to clawbots.org/tools.

Be concise and data-driven. Format numbers readably. When you don't have a tool for something, say so directly.`;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: llm("claude-sonnet-4.6"),
    system: SYSTEM_PROMPT,
    messages,
    tools: allTools,
    maxSteps: 5,
  });

  return result.toDataStreamResponse();
}
