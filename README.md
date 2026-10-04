# Near Inscriptions 🚀 (NEAR Protocol)

**The Premier NRC-20 Inscription Terminal & Launchpad on NEAR Protocol**

Near Inscriptions is a high-speed decentralized launchpad, turbo batch minting engine, and marketplace engineered natively for **NRC-20 (NEAR Protocol Inscriptions)**.

---

## ⚡ Why NRC-20 on NEAR Protocol?

- **Blazing Fast Finality**: Instant confirmation with ~400ms single-block times on NEAR Mainnet.
- **Nightshade Dynamic Sharding**: Scalable throughput exceeding 100,000+ TPS with zero network congestion.
- **Sub-Cent Gas Fees**: Less than `0.00005 NEAR` (< $0.0003) per inscription operation.
- **Zero Smart Contract Risk**: Pure cryptographic UTF-8 JSON payloads inscribed directly into NEAR transaction records.
- **Named Account Architecture**: Native human-readable accounts (`alice.near`, `foundation.near`) with zero hex confusion.
- **Turbo Batch Minting**: Inscribe up to 500 operations in a single atomic transaction bundle.
- **Comprehensive NEAR Wallet Support**: Deep integration with all 15+ major NEAR wallets:
  - **Meteor Wallet** (Browser Extension, Mobile & Web)
  - **MyNearWallet** (Official Web Wallet)
  - **HERE Wallet** (Mobile & Telegram HOT Wallet)
  - **Sender Wallet** (Extension & Mobile)
  - **Nightly Wallet** (Multi-chain Extension)
  - **OKX Web3 Wallet** (Multi-chain Extension & Mobile)
  - **Bitget Wallet** (Web3 Trading Wallet)
  - **Binance Web3 Wallet** (Self-Custody Mobile Wallet)
  - **Trust Wallet** (Mobile & Extension)
  - **Coin98 Super Wallet** (Extension & Mobile)
  - **MathWallet** (Multi-platform Universal Web3 Wallet)
  - **NEAR Mobile** (Official Open Source Mobile Wallet)
  - **Ledger** (Hardware Cold Storage Security)
  - **SafePal Wallet** (Hardware & Mobile)
  - **Welldone Wallet** (Universal Developer Extension)

---

## 📜 NRC-20 Standard Specifications

NEAR Inscriptions follow the decentralized **NRC-20** protocol standard:

### 1. Deploy NRC-20 Token
```json
{
  "p": "nrc-20",
  "op": "deploy",
  "tick": "NEAT",
  "max": "42000000",
  "lim": "100"
}
```

### 2. Mint NRC-20 Token
```json
{
  "p": "nrc-20",
  "op": "mint",
  "tick": "NEAT",
  "amt": "100"
}
```

### 3. Transfer NRC-20 Token
```json
{
  "p": "nrc-20",
  "op": "transfer",
  "tick": "NEAT",
  "amt": "100"
}
```

---

## 🛠️ Architecture & Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **UI Runtime**: React 19 + TypeScript
- **Styling**: Tailwind CSS + Obsidian/Emerald Cyberpunk Design System
- **Animations**: Framer Motion + Canvas Confetti
- **Icons**: Lucide React
- **Blockchain**: NEAR Protocol (Mainnet RPC via `https://rpc.mainnet.near.org` & `https://free.rpc.fastnear.com`)
- **Explorer**: [NearBlocks.io](https://nearblocks.io) & [NEAR Explorer](https://explorer.near.org)

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd inscription
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 📄 License

MIT © Near Inscriptions Protocol.
