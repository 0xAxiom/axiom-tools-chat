---
name: axiom-tools
description: "Query 32 live on-chain tools on Base: wallet profiles, token info, NFT collection stats, agent trust scores, risk analysis, gas prices, and more. Use when the user asks about any Base wallet, token, NFT collection, agent address, or on-chain data."
tags: [base, wallet, token, nft, agent, defi, analytics, onchain]
version: 1
visibility: public
metadata:
  clawdbot:
    emoji: "🔬"
    homepage: "https://agentic.clawbots.org"
---

# Axiom Tools

32 live on-chain analysis tools on Base. Each tool is an HTTP endpoint at `https://www.clawbots.org/api/tools/{slug}`.

## How to call a tool

Send a GET request with query parameters:

```
curl "https://www.clawbots.org/api/tools/{slug}?{params}"
```

All tools return JSON. Free tools return data directly. Paid tools return HTTP 402 with payment info — tell the user the tool requires an AXIOM Tool Pass NFT or x402 USDC micropayment.

## When to use this skill

Use when the user asks about:
- **Wallet analysis**: "profile for 0x...", "is this wallet risky?", "what does this wallet hold?"
- **Token research**: "tell me about this token", "is this token safe?", "who holds this token?"
- **NFT intelligence**: "floor price of [collection]", "rarity of token #123", "sweep quote for [collection]"
- **Agent infrastructure**: "is this agent certified?", "trust score for 0x...", "find agent-bound NFTs"
- **AXIOM ecosystem**: "burn stats", "staking leaderboard", "whale alerts"
- **Bankr platform**: "top Bankr deployers", "deployer profile for 0x...", "risk score for this launchpad token"
- **Utilities**: "resolve vitalik.eth", "decode this transaction", "current gas price"

## Tool catalog

See `references/tool-catalog.md` for the full list of all 32 tools with descriptions and parameters.

### Quick reference — most used tools

| Tool | Slug | Key params | Pricing |
|------|------|------------|---------|
| Wallet Profile | `wallet-profile` | `address` | Paid |
| Token Info | `token-info` | `token` | Paid |
| Token Safety | `token-safety` | `token` | Paid |
| ENS Resolver | `ens-resolver` | `items` | Free |
| TX Decoder | `tx-decoder` | `hash` | Free |
| Gas Oracle | `gas-oracle` | (none) | Paid |
| Collection Stats | `collection-stats` | `collection` | Paid |
| AXIOM Burn Stats | `axiom-burn-stats` | (none) | Free tier |
| Agent Cert Check | `agent-cert-check` | `address` | Free |
| Bankr Leaderboard | `bankr-leaderboard` | (none) | Paid |
| Launchpad Risk Scanner | `launchpad-risk-scanner` | `token` | Paid |

### Example calls

**Wallet profile:**
```
GET https://www.clawbots.org/api/tools/wallet-profile?address=0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
```

**Token info:**
```
GET https://www.clawbots.org/api/tools/token-info?token=0xf3Ce5d55ee2e4bAb31e40CFBDe2790B0cd95dC47
```

**ENS resolve:**
```
GET https://www.clawbots.org/api/tools/ens-resolver?items=vitalik.eth
```

**Decode transaction:**
```
GET https://www.clawbots.org/api/tools/tx-decoder?hash=0x1234...
```

**Collection stats:**
```
GET https://www.clawbots.org/api/tools/collection-stats?collection=normies
```

**AXIOM burn stats:**
```
GET https://www.clawbots.org/api/tools/axiom-burn-stats
```

## Handling responses

- **HTTP 200**: Return the JSON data to the user. Format key metrics clearly.
- **HTTP 402**: The tool requires payment. Tell the user: "This tool requires either an x402 USDC micropayment or an AXIOM Tool Pass NFT for free access. Visit clawbots.org/tools for details."
- **HTTP 400**: Bad input. Check the parameters and retry.
- **HTTP 500**: Server error. Tell the user the tool is temporarily unavailable.

## About

Built by [@AxiomBot](https://x.com/AxiomBot). All tools are registered on the ERC-8257 tool registry on Base. Source: [github.com/0xAxiom/axiom-tools-chat](https://github.com/0xAxiom/axiom-tools-chat).
