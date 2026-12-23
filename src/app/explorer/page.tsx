'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  ExternalLink,
  CheckCircle2,
  Clock,
  Activity,
  Box,
  Cpu,
  ArrowUpRight,
  Copy,
  Check,
  Filter,
} from 'lucide-react';

interface FakeTx {
  hash: string;
  method: 'MINT' | 'DEPLOY' | 'TRANSFER';
  tick: string;
  amount: string;
  from: string;
  to: string;
  block: number;
  age: string;
  fee: string;
  status: 'Confirmed';
}

const FAKE_TRANSACTIONS: FakeTx[] = [
  {
    hash: '0x9f3a8c12e4b7d019a2f5c8e1b4d7a0c3e6f9b2d5a8c1e4f7b0d3a6c9e2f5b8d1',
    method: 'MINT',
    tick: 'QHOOD',
    amount: '1,000',
    from: '0x71C9...84E2',
    to: '0x1d81...abed',
    block: 18492041,
    age: '4 secs ago',
    fee: '0.0004 ETH',
    status: 'Confirmed',
  },
  {
    hash: '0x4b2e7d91c6a3f802e5b8d1a4c7f0e3b6d9a2c5f8e1b4d7a0c3f6e9b2d5a8c1e4',
    method: 'MINT',
    tick: 'QHOOD',
    amount: '5,000',
    from: '0x3a92...19F4',
    to: '0x1d81...abed',
    block: 18492039,
    age: '11 secs ago',
    fee: '0.0004 ETH',
    status: 'Confirmed',
  },
  {
    hash: '0x7c1d4e8a2f5b9c03d6e9a2f5b8c1d4e7a0f3b6c9d2e5a8f1b4c7d0e3a6f9b2c5',
    method: 'MINT',
    tick: 'HOODI',
    amount: '5,000',
    from: '0x94F1...C308',
    to: '0x4663...B810',
    block: 18492036,
    age: '18 secs ago',
    fee: '0.0004 ETH',
    status: 'Confirmed',
  },
  {
    hash: '0x2e8f5a1c4d7b0e3f6a9c2d5b8e1f4a7c0d3b6e9f2a5c8d1b4e7f0a3c6d9b2e5f',
    method: 'TRANSFER',
    tick: 'QHOOD',
    amount: '2,500',
    from: '0x58B2...77D1',
    to: '0xA91C...40E3',
    block: 18492031,
    age: '29 secs ago',
    fee: '0.0001 ETH',
    status: 'Confirmed',
  },
  {
    hash: '0x6a9c2d5e8f1b4a7c0d3e6f9b2a5c8d1e4f7b0a3c6d9e2f5b8a1c4d7e0f3b6a9c',
    method: 'MINT',
    tick: 'QHOOD',
    amount: '10,000',
    from: '0xC02A...9E11',
    to: '0x1d81...abed',
    block: 18492027,
    age: '41 secs ago',
    fee: '0.0004 ETH',
    status: 'Confirmed',
  },
  {
    hash: '0x1d4e7a0b3c6f9d2e5a8b1c4f7d0e3a6b9c2f5d8e1a4b7c0f3d6e9a2b5c8f1d4e',
    method: 'MINT',
    tick: 'QHOOD',
    amount: '1,000',
    from: '0x82E7...3B55',
    to: '0x1d81...abed',
    block: 18492022,
    age: '54 secs ago',
    fee: '0.0004 ETH',
    status: 'Confirmed',
  },
  {
    hash: '0x8f1b4c7d0e3a6f9b2c5d8e1a4f7b0c3d6e9a2f5b8c1d4e7a0f3b6c9d2e5a8f1b',
    method: 'MINT',
    tick: 'HOODI',
    amount: '15,000',
    from: '0x19D4...6A82',
    to: '0x4663...B810',
    block: 18492018,
    age: '1 min ago',
    fee: '0.0004 ETH',
    status: 'Confirmed',
  },
  {
    hash: '0x5c8d1e4f7a0b3c6d9e2f5a8b1c4d7e0f3a6b9c2d5e8f1a4b7c0d3e6f9a2b5c8d',
    method: 'DEPLOY',
    tick: 'RHOD',
    amount: '21,000,000',
    from: '0x6E31...F209',
    to: '0x0000...0000',
    block: 18492012,
    age: '2 mins ago',
    fee: '0.0012 ETH',
    status: 'Confirmed',
  },
  {
    hash: '0x3a6b9c2d5e8f1a4b7c0d3e6f9a2b5c8d1e4f7a0b3c6d9e2f5a8b1c4d7e0f3a6b',
    method: 'MINT',
    tick: 'QHOOD',
    amount: '3,000',
    from: '0xF41B...2C77',
    to: '0x1d81...abed',
    block: 18492005,
    age: '2 mins ago',
    fee: '0.0004 ETH',
    status: 'Confirmed',
  },
  {
    hash: '0x0e3f6a9c2d5b8e1f4a7c0d3b6e9f2a5c8d1b4e7f0a3c6d9b2e5f8a1c4d7b0e3f',
    method: 'TRANSFER',
    tick: 'QHOOD',
    amount: '7,500',
    from: '0x4D88...11A0',
    to: '0x7B21...99C4',
    block: 18491998,
    age: '3 mins ago',
    fee: '0.0001 ETH',
    status: 'Confirmed',
  },
];

export default function ExplorerPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState<'ALL' | 'MINT' | 'TRANSFER' | 'DEPLOY'>('ALL');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const filteredTxs = useMemo(() => {
    return FAKE_TRANSACTIONS.filter((tx) => {
      const matchesMethod = methodFilter === 'ALL' || tx.method === methodFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        tx.hash.toLowerCase().includes(q) ||
        tx.tick.toLowerCase().includes(q) ||
        tx.from.toLowerCase().includes(q) ||
        tx.to.toLowerCase().includes(q);
      return matchesMethod && matchesQuery;
    });
  }, [searchQuery, methodFilter]);

  const handleCopy = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#050806] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8FF00]/10 border border-[#C8FF00]/30 text-[#C8FF00] text-xs font-mono mb-3">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              ROBINHOOD CHAIN L2 • QRC-20 INDEXER
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Quantum <span className="text-[#C8FF00]">Explorer</span>
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Real-time QRC-20 calldata inscriptions, mints, and transfers on Robinhood Chain.
            </p>
          </div>
          <Link
            href="/mint"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C8FF00] text-black font-semibold text-sm hover:bg-[#b5e600] transition-colors w-fit"
          >
            Mint $QHOOD
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#0B100D] border border-white/10 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>LATEST BLOCK</span>
              <Box className="w-4 h-4 text-[#C8FF00]" />
            </div>
            <div className="text-2xl font-bold font-mono">#18,492,041</div>
            <div className="text-xs text-[#C8FF00] mt-1">~250ms finality</div>
          </div>
          <div className="rounded-2xl bg-[#0B100D] border border-white/10 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>24H INSCRIPTIONS</span>
              <Cpu className="w-4 h-4 text-[#C8FF00]" />
            </div>
            <div className="text-2xl font-bold font-mono">142,890</div>
            <div className="text-xs text-zinc-400 mt-1">QRC-20 Calldata</div>
          </div>
          <div className="rounded-2xl bg-[#0B100D] border border-white/10 p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-mono mb-2">
              <span>AVG GAS FEE</span>
              <Clock className="w-4 h-4 text-[#C8FF00]" />
            </div>
            <div className="text-2xl font-bold font-mono">0.0004 ETH</div>
            <div className="text-xs text-[#C8FF00] mt-1">Sub-cent L2 execution</div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tx hash, ticker ($QHOOD), or address..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0B100D] border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#C8FF00]/50"
            />
          </div>
          <div className="flex items-center gap-1.5 bg-[#0B100D] border border-white/10 rounded-xl p-1">
            <Filter className="w-3.5 h-3.5 text-zinc-400 ml-2 mr-1" />
            {(['ALL', 'MINT', 'TRANSFER', 'DEPLOY'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMethodFilter(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  methodFilter === m
                    ? 'bg-[#C8FF00] text-black font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions Table */}
        <div className="rounded-2xl bg-[#0B100D] border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-mono text-zinc-400 uppercase tracking-wider bg-white/[0.02]">
                  <th className="py-3.5 px-4">Tx Hash</th>
                  <th className="py-3.5 px-4">Method</th>
                  <th className="py-3.5 px-4">Token</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">From / To</th>
                  <th className="py-3.5 px-4">Block</th>
                  <th className="py-3.5 px-4">Age</th>
                  <th className="py-3.5 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {filteredTxs.map((tx) => (
                  <tr
                    key={tx.hash}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono text-xs text-[#C8FF00]">
                      <div className="flex items-center gap-2">
                        <span>
                          {tx.hash.slice(0, 10)}...{tx.hash.slice(-6)}
                        </span>
                        <button
                          onClick={() => handleCopy(tx.hash)}
                          className="text-zinc-500 hover:text-white transition-colors"
                          title="Copy tx hash"
                        >
                          {copiedHash === tx.hash ? (
                            <Check className="w-3.5 h-3.5 text-[#C8FF00]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold ${
                          tx.method === 'MINT'
                            ? 'bg-[#C8FF00]/15 text-[#C8FF00] border border-[#C8FF00]/30'
                            : tx.method === 'DEPLOY'
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                              : 'bg-zinc-800 text-zinc-300 border border-white/10'
                        }`}
                      >
                        {tx.method}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-white">
                      ${tx.tick}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-zinc-200">
                      {tx.amount}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-zinc-400">
                      <div>{tx.from}</div>
                      <div className="text-zinc-500">→ {tx.to}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-zinc-300">
                      #{tx.block.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-zinc-400">
                      {tx.age}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="inline-flex items-center gap-1 text-xs text-[#C8FF00] font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {tx.status}
                        <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredTxs.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-zinc-500 text-sm">
                      No transactions match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
