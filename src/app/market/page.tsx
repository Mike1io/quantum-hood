'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Activity,
  ShoppingBag,
  Tag,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useRobinhoodWallet } from '@/components/robinhood-wallet-context';

interface MarketListing {
  id: string;
  tick: string;
  amount: number;
  unitPriceEth: number;
  totalPriceEth: number;
  seller: string;
  isFloor?: boolean;
}

interface MarketTrade {
  id: string;
  type: 'BUY' | 'SELL';
  tick: string;
  amount: number;
  priceEth: number;
  totalEth: number;
  trader: string;
  hash: string;
  timeLabel: string;
}

const MINT_PRICE_ETH = 0.0004;
const FLOOR_MULTIPLIER = 5;
const FLOOR_PRICE_ETH = MINT_PRICE_ETH * FLOOR_MULTIPLIER; // 0.0020 ETH per 1,000 $QHOOD

const INITIAL_LISTINGS: MarketListing[] = [
  { id: 'L-101', tick: 'QHOOD', amount: 1000, unitPriceEth: 0.002, totalPriceEth: 0.002, seller: '0x71C9...84E2', isFloor: true },
  { id: 'L-102', tick: 'QHOOD', amount: 1000, unitPriceEth: 0.002, totalPriceEth: 0.002, seller: '0x3a92...19F4', isFloor: true },
  { id: 'L-103', tick: 'QHOOD', amount: 2000, unitPriceEth: 0.002, totalPriceEth: 0.004, seller: '0x94F1...C308', isFloor: true },
  { id: 'L-104', tick: 'QHOOD', amount: 5000, unitPriceEth: 0.0021, totalPriceEth: 0.0105, seller: '0x58B2...77D1' },
  { id: 'L-105', tick: 'QHOOD', amount: 3000, unitPriceEth: 0.0021, totalPriceEth: 0.0063, seller: '0xC02A...9E11' },
  { id: 'L-106', tick: 'QHOOD', amount: 10000, unitPriceEth: 0.0022, totalPriceEth: 0.022, seller: '0x82E7...3B55' },
  { id: 'L-107', tick: 'HOODI', amount: 5000, unitPriceEth: 0.0018, totalPriceEth: 0.0018, seller: '0x19D4...6A82', isFloor: true },
  { id: 'L-108', tick: 'HOODI', amount: 10000, unitPriceEth: 0.0019, totalPriceEth: 0.0038, seller: '0xF41B...2C77' },
];

const INITIAL_TRADES: MarketTrade[] = [
  { id: 'T-1', type: 'BUY', tick: 'QHOOD', amount: 1000, priceEth: 0.002, totalEth: 0.002, trader: '0xA91C...40E3', hash: '0x9f3a8c...5b8d1', timeLabel: '3s ago' },
  { id: 'T-2', type: 'SELL', tick: 'QHOOD', amount: 2000, priceEth: 0.002, totalEth: 0.004, trader: '0x4D88...11A0', hash: '0x4b2e7d...8c1e4', timeLabel: '11s ago' },
  { id: 'T-3', type: 'BUY', tick: 'QHOOD', amount: 5000, priceEth: 0.0021, totalEth: 0.0105, trader: '0x7B21...99C4', hash: '0x7c1d4e...9b2c5', timeLabel: '24s ago' },
  { id: 'T-4', type: 'BUY', tick: 'QHOOD', amount: 1000, priceEth: 0.002, totalEth: 0.002, trader: '0x6E31...F209', hash: '0x2e8f5a...2e5f1', timeLabel: '39s ago' },
  { id: 'T-5', type: 'SELL', tick: 'HOODI', amount: 5000, priceEth: 0.0018, totalEth: 0.0018, trader: '0x19D4...6A82', hash: '0x6a9c2d...6a9c3', timeLabel: '52s ago' },
  { id: 'T-6', type: 'BUY', tick: 'QHOOD', amount: 3000, priceEth: 0.002, totalEth: 0.006, trader: '0x82E7...3B55', hash: '0x1d4e7a...1d4e9', timeLabel: '1m ago' },
  { id: 'T-7', type: 'SELL', tick: 'QHOOD', amount: 1000, priceEth: 0.002, totalEth: 0.002, trader: '0xC02A...9E11', hash: '0x8f1b4c...8f1b2', timeLabel: '2m ago' },
  { id: 'T-8', type: 'BUY', tick: 'QHOOD', amount: 10000, priceEth: 0.0021, totalEth: 0.021, trader: '0x94F1...C308', hash: '0x5c8d1e...5c8d7', timeLabel: '3m ago' },
];

const RANDOM_TRADERS = [
  '0x71C9...84E2',
  '0x3a92...19F4',
  '0xA91C...40E3',
  '0x58B2...77D1',
  '0x7B21...99C4',
  '0x6E31...F209',
  '0xF41B...2C77',
  '0x4D88...11A0',
];

const RANDOM_AMOUNTS = [1000, 1000, 2000, 3000, 5000];

export default function MarketPage() {
  const { isConnected, connect, address } = useRobinhoodWallet();
  const [selectedToken, setSelectedToken] = useState<'ALL' | 'QHOOD' | 'HOODI'>('QHOOD');
  const [listings, setListings] = useState<MarketListing[]>(INITIAL_LISTINGS);
  const [trades, setTrades] = useState<MarketTrade[]>(INITIAL_TRADES);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [boughtId, setBoughtId] = useState<string | null>(null);
  const [volumeEth, setVolumeEth] = useState(48.62);

  // Live fake buy/sell activity stream
  useEffect(() => {
    const interval = setInterval(() => {
      const isBuy = Math.random() > 0.38;
      const amount = RANDOM_AMOUNTS[Math.floor(Math.random() * RANDOM_AMOUNTS.length)];
      const unitPrice = Number((FLOOR_PRICE_ETH + (Math.random() > 0.7 ? 0.0001 : 0)).toFixed(4));
      const totalEth = Number(((amount / 1000) * unitPrice).toFixed(4));
      const trader = RANDOM_TRADERS[Math.floor(Math.random() * RANDOM_TRADERS.length)];
      const randHex = Math.random().toString(16).slice(2, 8);
      const randHex2 = Math.random().toString(16).slice(2, 7);

      const newTrade: MarketTrade = {
        id: `T-${Date.now()}`,
        type: isBuy ? 'BUY' : 'SELL',
        tick: 'QHOOD',
        amount,
        priceEth: unitPrice,
        totalEth,
        trader,
        hash: `0x${randHex}...${randHex2}`,
        timeLabel: 'Just now',
      };

      setTrades((prev) => [newTrade, ...prev.slice(0, 14)]);
      setVolumeEth((v) => Number((v + totalEth).toFixed(4)));
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const filteredListings = listings.filter(
    (l) => selectedToken === 'ALL' || l.tick === selectedToken
  );

  const handleCopy = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 1500);
  };

  const handleBuy = (listing: MarketListing) => {
    if (!isConnected) {
      connect();
      return;
    }
    setBoughtId(listing.id);
    const newTrade: MarketTrade = {
      id: `T-${Date.now()}`,
      type: 'BUY',
      tick: listing.tick,
      amount: listing.amount,
      priceEth: listing.unitPriceEth,
      totalEth: listing.totalPriceEth,
      trader: address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '0xYou...Wallet',
      hash: `0x${Math.random().toString(16).slice(2, 8)}...${Math.random().toString(16).slice(2, 7)}`,
      timeLabel: 'Just now',
    };
    setTrades((prev) => [newTrade, ...prev.slice(0, 14)]);
    setListings((prev) => prev.filter((item) => item.id !== listing.id));
    setVolumeEth((v) => Number((v + listing.totalPriceEth).toFixed(4)));
    setTimeout(() => setBoughtId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#050806] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8FF00]/10 border border-[#C8FF00]/30 text-[#C8FF00] text-xs font-mono mb-3">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              QRC-20 ORDERBOOK • LIVE TRADING
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Quantum <span className="text-[#C8FF00]">Market</span>
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Trade verified QRC-20 inscriptions on Robinhood Chain L2. Floor locked at{' '}
              <span className="text-[#C8FF00] font-mono font-semibold">5x Mint Price</span>.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/mint"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:border-[#C8FF00]/40 transition-colors"
            >
              Mint @ 0.0004 ETH
              <ArrowUpRight className="w-4 h-4 text-[#C8FF00]" />
            </Link>
          </div>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#0B100D] border border-[#C8FF00]/30 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>$QHOOD FLOOR PRICE</span>
              <Tag className="w-4 h-4 text-[#C8FF00]" />
            </div>
            <div className="text-2xl font-bold font-mono text-[#C8FF00]">
              {FLOOR_PRICE_ETH.toFixed(4)} ETH
            </div>
            <div className="text-xs text-zinc-400 mt-1 font-mono">
              5x Mint Price (0.0004 ETH) / 1,000
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B100D] border border-white/10 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>24H VOLUME</span>
              <TrendingUp className="w-4 h-4 text-[#C8FF00]" />
            </div>
            <div className="text-2xl font-bold font-mono">{volumeEth.toFixed(2)} ETH</div>
            <div className="text-xs text-[#C8FF00] mt-1 font-mono">+400.0% vs Mint</div>
          </div>

          <div className="rounded-2xl bg-[#0B100D] border border-white/10 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>ACTIVE LISTINGS</span>
              <ShoppingBag className="w-4 h-4 text-[#C8FF00]" />
            </div>
            <div className="text-2xl font-bold font-mono">{listings.length} Packs</div>
            <div className="text-xs text-zinc-400 mt-1 font-mono">Instant L2 Settlement</div>
          </div>

          <div className="rounded-2xl bg-[#0B100D] border border-white/10 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>MINT vs FLOOR</span>
              <Sparkles className="w-4 h-4 text-[#C8FF00]" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">5.00x</div>
            <div className="text-xs text-zinc-400 mt-1 font-mono">0.0004 → 0.0020 ETH</div>
          </div>
        </div>

        {/* Token Filter */}
        <div className="flex items-center gap-2">
          {(['QHOOD', 'HOODI', 'ALL'] as const).map((tk) => (
            <button
              key={tk}
              onClick={() => setSelectedToken(tk)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-colors ${
                selectedToken === tk
                  ? 'bg-[#C8FF00] text-black'
                  : 'bg-[#0B100D] border border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {tk === 'ALL' ? 'ALL TOKENS' : `$${tk}`}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Listings Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#C8FF00]" />
                Listed Inscription Packs
              </h2>
              <span className="text-xs font-mono text-zinc-400">
                Floor: 0.0020 ETH / 1K $QHOOD
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredListings.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#0B100D] border border-white/10 hover:border-[#C8FF00]/40 transition-all p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold font-mono text-white">
                          {item.amount.toLocaleString()} ${item.tick}
                        </span>
                        {item.isFloor && (
                          <span className="px-2 py-0.5 rounded-md bg-[#C8FF00]/15 border border-[#C8FF00]/30 text-[#C8FF00] text-[10px] font-mono font-bold">
                            FLOOR 5x
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-mono text-zinc-500 mt-1">
                        Seller: {item.seller}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-zinc-400">#{item.id}</span>
                  </div>

                  <div className="rounded-xl bg-black/40 border border-white/5 p-3 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase">
                        Price / 1,000
                      </div>
                      <div className="text-sm font-mono font-semibold text-zinc-200">
                        {item.unitPriceEth.toFixed(4)} ETH
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase">
                        Total Price
                      </div>
                      <div className="text-base font-mono font-bold text-[#C8FF00]">
                        {item.totalPriceEth.toFixed(4)} ETH
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleBuy(item)}
                    className="w-full py-2.5 rounded-xl bg-[#C8FF00] hover:bg-[#b5e600] text-black font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    {boughtId === item.id ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Purchased!
                      </>
                    ) : isConnected ? (
                      <>
                        Buy Pack ({item.totalPriceEth.toFixed(4)} ETH)
                      </>
                    ) : (
                      <>
                        <Wallet className="w-4 h-4" />
                        Connect Wallet to Buy
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Live Buy / Sell Transactions */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#C8FF00]" />
                Live Market Trades
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C8FF00]">
                <span className="w-2 h-2 rounded-full bg-[#C8FF00] animate-ping" />
                BUY / SELL FEED
              </span>
            </div>

            <div className="rounded-2xl bg-[#0B100D] border border-white/10 divide-y divide-white/5 overflow-hidden">
              {trades.map((trade) => (
                <div
                  key={trade.id}
                  className="p-3.5 hover:bg-white/[0.02] transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono font-bold shrink-0 ${
                        trade.type === 'BUY'
                          ? 'bg-[#C8FF00]/15 text-[#C8FF00] border border-[#C8FF00]/30'
                          : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {trade.type === 'BUY' ? (
                        <ArrowUpRight className="w-3 h-3" />
                      ) : (
                        <ArrowDownRight className="w-3 h-3" />
                      )}
                      {trade.type}
                    </span>

                    <div className="min-w-0">
                      <div className="text-sm font-mono font-semibold text-white truncate">
                        {trade.amount.toLocaleString()} ${trade.tick}
                      </div>
                      <div className="text-[11px] font-mono text-zinc-500 flex items-center gap-1.5">
                        <span>{trade.trader}</span>
                        <span>•</span>
                        <button
                          onClick={() => handleCopy(trade.hash)}
                          className="inline-flex items-center gap-1 hover:text-zinc-300"
                          title="Copy tx hash"
                        >
                          {trade.hash}
                          {copiedHash === trade.hash ? (
                            <Check className="w-3 h-3 text-[#C8FF00]" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm font-mono font-bold text-white">
                      {trade.totalEth.toFixed(4)} ETH
                    </div>
                    <div className="text-[11px] font-mono text-zinc-500">
                      {trade.timeLabel}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
