# Quantum Hood — First Quantum Protocol Inscription on Robinhood Chain

**The First Quantum Protocol Inscription (`QRC-20`) Launchpad, Turbo Mint Terminal & Decentralized DEX on Robinhood Chain (Chain ID `4663`)**

Quantum Hood brings contract-free, deterministic UTF-8 EVM calldata inscriptions natively to **Robinhood Chain** — powered by Arbitrum Orbit Nitro, Ethereum Blobs DA, and 100ms First-Come, First-Served (FCFS) sequencing.

---

## Why Quantum Hood (QRC-20) on Robinhood Chain?

- **100ms FCFS Finality**: Arbitrum Orbit Nitro sequencer confirms blocks in ~100ms with strict First-Come, First-Served ordering (zero MEV priority-fee frontrunning).
- **Sub-Cent ETH Gas**: Under `0.000005 ETH` (`< $0.005`) per inscription settled onto Ethereum Blobs.
- **Zero Smart Contract Risk**: Pure UTF-8 JSON commands stored directly inside EVM transaction calldata (`data:,{...}`), eliminating smart contract exploits and infinite approvals.
- **1,000x Turbo Batch Engine**: Encode up to 1,000 QRC-20 mints inside a single Robinhood Chain transaction.
- **Robinhood Brand Aesthetic**: Institutional dark obsidian canvas (`#050805` / `#0B0F0B`) accented with Robinhood Signature Green (`#00C805`), Electric Chartreuse (`#C3F53C`), and Robinhood Coral (`#FF5000`).
- **Full EVM Wallet Compatibility**: Robinhood Wallet, MetaMask, OKX Web3, Rabby, Coinbase Wallet, Rainbow, Bitget, Trust Wallet, Binance Web3, Ledger, and SafePal — with automatic Chain ID `4663` (`0x1237`) addition & switching.

---

## Network Configuration (Robinhood Chain)

- **Network Name**: Robinhood Chain
- **Chain ID**: `4663` (`0x1237`)
- **Native Gas Token**: `ETH`
- **Public RPC**: `https://rpc.mainnet.chain.robinhood.com`
- **Block Explorer**: `https://robinhoodchain.blockscout.com`
- **Testnet Chain ID**: `46630` (`0xb626`) · `https://rpc.testnet.chain.robinhood.com`

---

## QRC-20 Protocol Specification

### 1. Deploy QRC-20 Token
```json
{
  "p": "qrc-20",
  "op": "deploy",
  "tick": "QHOOD",
  "max": "21000000",
  "lim": "1000"
}
```

### 2. Mint QRC-20 Token (Supports Turbo `repeat` 1–1,000)
```json
{
  "p": "qrc-20",
  "op": "mint",
  "tick": "QHOOD",
  "amt": "1000",
  "repeat": 10
}
```

### 3. Transfer QRC-20 Token
```json
{
  "p": "qrc-20",
  "op": "transfer",
  "tick": "QHOOD",
  "amt": "1000"
}
```

---

## Getting Started

```bash
npm install
npm run dev
```

Optionally configure your production EVM treasury address in `.env.local`:

```env
NEXT_PUBLIC_ROBINHOOD_TREASURY=0xYourTreasuryAddressHere
```

Open [http://localhost:3000](http://localhost:3000) to launch Quantum Hood.

---

## License

MIT © 2026 Quantum Hood Protocol.
