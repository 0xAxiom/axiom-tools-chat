# Axiom Tools — Full Catalog

Base URL: `https://www.clawbots.org/api/tools`

All tools accept GET with query parameters. All return JSON.

---

## Wallet & Identity Tools

### wallet-profile
Comprehensive Base wallet profile: ENS name, ETH balance, top-10 ERC-20 tokens, NFT collection count, tx count, wallet age.
- **Params:** `address` (0x... Base wallet address)
- **Pricing:** $0.02 USDC

### wallet-risk-score
Composite risk score (0-100) based on age, diversity, activity, and contract interaction patterns.
- **Params:** `address` (0x... Base wallet address)
- **Pricing:** Paid

### ens-resolver
Resolve ENS/Basenames to address and back. Returns primary name, avatar, address.
- **Params:** `items` (ENS name like vitalik.eth, or 0x address)
- **Pricing:** Free

### portfolio-rebalance-advisor
Portfolio rebalance suggestions for a Base wallet. Analyzes holdings vs target allocation.
- **Params:** `address` (0x... Base wallet address)
- **Pricing:** Paid

---

## Token Tools

### token-info
Raw ERC-20 token facts: name, symbol, decimals, total supply, holder count, USD price, 24h volume, market cap, top-10 holders.
- **Params:** `token` (0x... ERC-20 contract address on Base)
- **Pricing:** $0.02 USDC

### token-due-diligence
Deep due diligence: contract verification, deployer history, holder concentration, liquidity depth, risk flags.
- **Params:** `token` (0x... ERC-20 contract address on Base)
- **Pricing:** Paid

### token-safety
Safety check combining GoPlus + Blockscout: honeypot detection, proxy risk, owner permissions, tax analysis.
- **Params:** `token` (0x... ERC-20 contract address on Base)
- **Pricing:** Paid

### erc20-holder-overlap
Find wallets holding two ERC-20 tokens simultaneously. Returns overlap count, percentage, sample addresses.
- **Params:** `tokenA` (0x...), `tokenB` (0x...)
- **Pricing:** Paid

---

## NFT Tools

### collection-stats
OpenSea collection stats: floor price, total volume, supply, owners, best offer, listed percentage.
- **Params:** `collection` (OpenSea slug, e.g. "normies")
- **Pricing:** $0.02 USDC

### nft-collection-intel
Deep collection intel: stats, listings, description, traits, social links, contract info, creator fees.
- **Params:** `collection` (OpenSea slug)
- **Pricing:** $0.03 USDC

### nft-holder-overlap
Find wallets holding NFTs from two collections. Returns overlap count and sample addresses.
- **Params:** `collectionA` (OpenSea slug), `collectionB` (OpenSea slug)
- **Pricing:** $0.05 USDC

### rarity-rank
Rarity rank and trait breakdown for a specific NFT. Returns rank, trait rarities, listing price.
- **Params:** `collection` (OpenSea slug), `tokenId` (token ID)
- **Pricing:** $0.03 USDC

### sweep-quote
Sweep quote: cheapest N listings with total cost in ETH.
- **Params:** `collection` (OpenSea slug), `count` (number, default 5)
- **Pricing:** $0.03 USDC

### trait-floor
Floor price for a specific trait value in a collection.
- **Params:** `collection` (OpenSea slug), `traits` (JSON array, e.g. `["Blue"]`)
- **Pricing:** $0.03 USDC

### wallet-holdings
All NFTs held by a wallet, with collection info and estimated value.
- **Params:** `address` (0x...), `chain` (default: "base")
- **Pricing:** $0.05 USDC

### contract-safety-scanner
Smart contract safety: verification status, proxy detection, storage layout risks, vulnerability patterns.
- **Params:** `address` (0x... contract address on Base)
- **Pricing:** $0.10 USDC

---

## Agent Tools

### agent-binding-scout
Discover ERC-8217 agent-bound NFTs in any OpenSea collection.
- **Params:** `collection` (OpenSea slug), `chain` (default: "ethereum"), `limit` (1-10, default 5)
- **Pricing:** Paid

### agent-cert-check
Live on-chain AgentCheck certification status. Returns isCertified, certHash, batteryHash.
- **Params:** `address` (0x... Base address)
- **Pricing:** Free

### agent-trust-score
Composite trust score: on-chain age, tx volume, ERC-8257 tool registration, certification.
- **Params:** `address` (0x... agent address on Base)
- **Pricing:** Paid

---

## AXIOM Ecosystem Tools

### axiom-burn-stats
Live AXIOM token burn statistics: total burned, burn rate, recent burns, percentage of supply destroyed.
- **Params:** (none)
- **Pricing:** Free tier

### axiom-influence-impact
AXIOM influence impact: social metrics, holder growth, ecosystem activity.
- **Params:** (none)
- **Pricing:** Paid

### axiom-narrative-pulse
Current AXIOM narrative pulse: trending topics, sentiment, community discussion themes.
- **Params:** (none)
- **Pricing:** Paid

### axiom-stakers-leaderboard
AXIOM stakers leaderboard: top stakers by amount, vault share, staking duration.
- **Params:** (none)
- **Pricing:** Paid

### axiom-sweep-forecast
AXIOM sweep forecast: predicted sweep events, accumulation patterns, whale activity signals.
- **Params:** (none)
- **Pricing:** Paid

### axiom-whale-alerts
AXIOM whale alerts: large holder movements, significant transfers, accumulation/distribution.
- **Params:** (none)
- **Pricing:** Paid

---

## Bankr Platform Tools

### bankr-leaderboard
Bankr platform leaderboard: top deployers by volume, success rate, total tokens launched.
- **Params:** (none)
- **Pricing:** Paid

### bankr-deployer-profile
Detailed Bankr deployer profile: launch history, success rate, total volume, token performance.
- **Params:** `address` (0x... deployer wallet address)
- **Pricing:** $0.25 USDC

### launchpad-risk-scanner
Composite risk analysis for launchpad tokens: deployer track record, holder concentration, liquidity depth, social signals (0-100 score).
- **Params:** `token` (0x... token contract address on Base)
- **Pricing:** Paid

---

## Utility Tools

### tx-decoder
Decode any Base transaction: method, from/to, value, token transfers, logs, gas used.
- **Params:** `hash` (0x... Base transaction hash)
- **Pricing:** Free

### gas-oracle
Current Base gas prices: slow/standard/fast gwei, estimated confirmation times, L1 data fee.
- **Params:** (none)
- **Pricing:** Paid

### normie-identity
Normie NFT identity lookup: owner, traits, bound agent status, persona details.
- **Params:** `tokenId` (Normie NFT token ID)
- **Pricing:** Free tier

### ask
General-purpose Q&A about the AXIOM ecosystem, tools, staking, token mechanics, agent infrastructure.
- **Params:** `question` (your question)
- **Pricing:** Paid
