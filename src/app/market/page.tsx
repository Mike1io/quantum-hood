'use client';

import React from 'react';
import Link from 'next/link';
import { Lock, ArrowUpRight, Flame, ShieldCheck } from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';

export default function MarketPage() {
  const { tokens } = useInscriptions();
  const qhood = tokens.find((t) => t.tick.toUpperCase() === 'QHOOD');
  const minted = Number(qhood?.minted || '17969700');
  const max = Number(qhood?.max || '21000000');
  const progress = max > 0 ? ((minted / max) * 100).toFixed(2) : '85.57';

  return (
    <div className="min-h-screen bg-[#050806] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-xl w-full rounded-3xl bg-[#0B100D] border border-white/10 p-8 sm:p-10 text-center space-y-6 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-[#C8FF00]/10 border border-[#C8FF00]/30 flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8 text-[#C8FF00]" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono">
            <Flame className="w-3.5 h-3.5 text-[#C8FF00]" />
            MARKETPLACE LOCKED
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            QRC-20 Market <span className="text-[#C8FF00]">Closed</span>
          </h1>
          <p className="text-zinc-400 text-sm leading-relaxed">
            The Quantum Hood Marketplace will open automatically as soon as the{' '}
            <span className="text-white font-semibold">$QHOOD</span> Genesis Mint is{' '}
            <span className="text-[#C8FF00] font-semibold">100% Sold Out</span>.
          </p>
        </div>

        <div className="rounded-2xl bg-black/40 border border-white/10 p-4 space-y-2 text-left">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400">GENESIS MINT PROGRESS</span>
            <span className="text-[#C8FF00] font-semibold">{progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#C8FF00] rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Number(progress))}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>{minted.toLocaleString()} minted</span>
            <span>{max.toLocaleString()} max</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/mint"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C8FF00] text-black font-semibold text-sm hover:bg-[#b5e600] transition-colors"
          >
            Go to Mint
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <div className="inline-flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
            <ShieldCheck className="w-4 h-4 text-[#C8FF00]" />
            Auto-unlocks at 100%
          </div>
        </div>
      </div>
    </div>
  );
}
