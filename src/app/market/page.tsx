'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Zap, 
  Terminal, 
  ShieldCheck, 
  Lock, 
  Activity, 
  Wallet,
  AlertTriangle,
  LockKeyhole
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useNearWallet } from '@/components/near-wallet-context';
import { useLanguage } from '@/components/language-context';

function MarketContent() {
  const { tokens } = useInscriptions();
  const { address, isConnected } = useNearWallet();
  const { t } = useLanguage();

  // Find Genesis NERA token stats
  const neraToken = tokens.find((tok) => tok.tick.toUpperCase() === 'NERA') || {
    tick: 'NERA',
    max: '21000000',
    lim: '1000',
    minted: '1084200',
    holders: 1458,
  };

  const mintedBig = BigInt(neraToken.minted || '1084200');
  const maxBig = BigInt(neraToken.max || '21000000');
  const mintProgressPct = maxBig > 0n ? Math.min(100, Number((mintedBig * 10000n) / maxBig) / 100) : 5.16;
  const remainingSupply = maxBig > mintedBig ? (maxBig - mintedBig).toLocaleString() : '0';

  // Sneak peek tabs
  const [activePreview, setActivePreview] = useState<'orderbook' | 'escrow' | 'sweeper'>('orderbook');

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10 flex flex-col items-center space-y-8">
      
      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#00EC97]/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#00E5FF]/8 rounded-full blur-[180px] pointer-events-none" />

      {/* ═══════════════════════════════════════════════════════════════
          1. LIVE TOP TICKER TELEMETRY
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full overflow-hidden border border-[#1c2738] bg-[#06080a]/95 rounded-2xl backdrop-blur-xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-6 text-[11px] font-mono whitespace-nowrap animate-marquee">
          <span className="flex items-center gap-1.5 text-[#00EC97] font-bold">
            <span className="h-2 w-2 rounded-full bg-[#00EC97] animate-ping inline-block" />
            {t('market_telemetry_1')}
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_2')} <strong className="text-white">$NERA (NRC-20)</strong>
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_3')} <strong className="text-[#00EC97]">{mintProgressPct.toFixed(2)}%</strong>
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_4')} <strong className="text-[#00FFA3]">100% MINT COMPLETE</strong>
          </span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          2. LOCKED HERO DISPLAY
          ═══════════════════════════════════════════════════════════════ */}
      <div className="text-center space-y-5 max-w-3xl relative">
        
        {/* Animated Lock Icon with Glowing Aura */}
        <div className="flex justify-center mb-2">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-[#00EC97]/40 via-[#00FFA3]/30 to-[#00E5FF]/40 rounded-full blur-xl animate-pulse" />
            <div className="relative w-20 h-20 rounded-2xl bg-[#0d1117] border-2 border-[#00EC97]/60 flex items-center justify-center shadow-[0_0_40px_rgba(0,236,151,0.35)]">
              <LockKeyhole className="w-10 h-10 text-[#00EC97] animate-bounce" />
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00EC97]/10 border border-[#00EC97]/40 shadow-[0_0_25px_rgba(0,236,151,0.2)]">
          <Lock className="h-3.5 w-3.5 text-[#00EC97]" />
          <span className="text-[11px] font-mono font-bold tracking-widest text-[#00EC97] uppercase">
            {t('market_badge')}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
          {t('market_title_1')} <span className="text-[#00EC97] drop-shadow-[0_0_30px_rgba(0,236,151,0.6)]">{t('market_title_2')}</span>
        </h1>

        <p className="text-gray-300 text-sm sm:text-base font-mono leading-relaxed max-w-2xl mx-auto">
          {t('market_subtitle')}
        </p>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          3. MINT UNLOCK PROGRESS CARD
          ═══════════════════════════════════════════════════════ */}
      <div className="w-full cyber-bento-highlight p-6 sm:p-8 space-y-6 relative overflow-hidden border border-[#1c2738] shadow-[0_20px_60px_rgba(0,0,0,0.9)] bg-[#111722] rounded-[22px]">
        
        {/* Header with Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1c2738] pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#00EC97] animate-pulse" />
              <h2 className="text-sm sm:text-base font-mono font-bold text-white uppercase tracking-wider">
                {t('market_progress_label')}
              </h2>
            </div>
            <p className="text-xs text-gray-400 font-mono">
              Genesis Token <span className="text-[#00EC97] font-bold">$NERA</span> • Target: 100% Mint Completion
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00EC97]/10 border border-[#00EC97]/30 font-mono text-xs text-[#00EC97] font-semibold self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-[#00EC97] animate-ping" />
            {t('market_status_active_mint')}
          </div>
        </div>

        {/* Big Progress Bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-gray-400">Current Minted: <strong className="text-white font-bold">{Number(neraToken.minted || '1084200').toLocaleString()} NERA</strong></span>
            <span className="text-[#00EC97] font-bold text-base">{mintProgressPct.toFixed(2)}%</span>
            <span className="text-gray-400">Total Supply: <strong className="text-white font-bold">{Number(neraToken.max || '21000000').toLocaleString()} NERA</strong></span>
          </div>

          <div className="relative w-full h-4 bg-black/80 rounded-full overflow-hidden border border-[#1c2738]">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(mintProgressPct, 1.5)}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-[#00EC97] via-[#00FFA3] to-[#00E5FF] relative"
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </motion.div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-1">
            <span>Remaining to inscribe: <strong className="text-[#f3f7fa]">{remainingSupply} NERA</strong></span>
            <span className="text-[#00EC97] flex items-center gap-1 font-semibold">
              <Lock className="w-3 h-3 inline" /> {t('market_status_locked')}
            </span>
          </div>
        </div>

        {/* Explanatory Banner */}
        <div className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#00EC97]/10 border border-[#00EC97]/40 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-[#00EC97]" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold text-[#f3f7fa] uppercase">
              {t('market_locked_banner_title')}
            </div>
            <p className="text-xs text-gray-300 font-sans leading-relaxed">
              {t('market_locked_banner_desc')}
            </p>
          </div>
        </div>

        {/* Action Button to Accelerate Mint */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/mint"
            className="btn-near-primary w-full sm:w-auto px-8 py-4 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2.5"
          >
            <Zap className="h-4 w-4 fill-current text-black" />
            <span>{t('market_btn_mint_cta')}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/my-inscriptions"
            className="btn-near-secondary w-full sm:w-auto px-6 py-4 font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <Wallet className="h-4 w-4 text-[#00EC97]" />
            <span>{t('market_btn_portfolio_cta')}</span>
          </Link>
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════
          4. LOCKED SNEAK PEEK & ARCHITECTURE CONSOLE
          ═══════════════════════════════════════════════════════ */}
      <div className="w-full bg-[#111722] border border-[#1c2738] rounded-[22px] p-6 sm:p-8 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1c2738] pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-mono font-bold text-sm">
              <Terminal className="w-4 h-4 text-[#00EC97]" />
              <span>{t('market_tab_spec')}</span>
            </div>
            <p className="text-xs text-gray-400 font-mono">
              Live preview of the upcoming zero-contract atomic Calldata swap terminal on NEAR.
            </p>
          </div>

          {/* Sub-tab Navigation */}
          <div className="flex items-center gap-2">
            {[
              { id: 'orderbook', label: t('market_tab_orderbook') },
              { id: 'escrow', label: t('market_tab_escrow') },
              { id: 'sweeper', label: t('market_tab_sweeper') },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePreview(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer ${
                  activePreview === tab.id
                    ? 'border-[#00EC97] bg-[#00EC97]/15 text-[#00EC97]'
                    : 'border-[#1c2738] bg-[#06080A] text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sneak Peek Tab 1: P2P Orderbook */}
        {activePreview === 'orderbook' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-[#06080A] border border-[#1c2738]">
                <span className="text-gray-500 text-[10px] uppercase block">{t('market_stat_floor')}</span>
                <div className="text-sm font-bold text-[#00EC97]">~0.85 NEAR</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#06080A] border border-[#1c2738]">
                <span className="text-gray-500 text-[10px] uppercase block">{t('market_stat_listings')}</span>
                <div className="text-sm font-bold text-white">48 Ready Pairs</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#06080A] border border-[#1c2738]">
                <span className="text-gray-500 text-[10px] uppercase block">{t('market_stat_settlement')}</span>
                <div className="text-sm font-bold text-[#00FFA3]">NRC-20 Calldata Atomic Swap</div>
              </div>
            </div>

            {/* Mock Orderbook Table */}
            <div className="overflow-x-auto rounded-xl border border-[#1c2738] bg-[#06080A]">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#1c2738] text-gray-500 text-[10px] uppercase">
                    <th className="p-3">{t('market_th_ins')}</th>
                    <th className="p-3">{t('market_th_amt')}</th>
                    <th className="p-3">{t('market_th_price')}</th>
                    <th className="p-3">{t('market_th_seller')}</th>
                    <th className="p-3 text-right">{t('market_th_action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1c2738]">
                  <tr>
                    <td className="p-3 text-[#00EC97] font-bold">#18492</td>
                    <td className="p-3 text-white">1,000 $NERA</td>
                    <td className="p-3 text-[#00FFA3] font-bold">0.85 NEAR</td>
                    <td className="p-3 text-gray-400">alex_miller.near</td>
                    <td className="p-3 text-right">
                      <span className="px-2.5 py-1 rounded bg-[#182232] text-gray-500 text-[10px] font-bold">
                        {t('market_btn_buy')}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 text-[#00EC97] font-bold">#18491</td>
                    <td className="p-3 text-white">2,000 $NERA</td>
                    <td className="p-3 text-[#00FFA3] font-bold">1.70 NEAR</td>
                    <td className="p-3 text-gray-400">sarah_k.near</td>
                    <td className="p-3 text-right">
                      <span className="px-2.5 py-1 rounded bg-[#182232] text-gray-500 text-[10px] font-bold">
                        {t('market_btn_buy')}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Sneak Peek Tab 2: Calldata Escrow */}
        {activePreview === 'escrow' && (
          <div className="space-y-3 font-mono text-xs">
            <h3 className="text-white font-bold text-sm">{t('market_escrow_title')}</h3>
            <p className="text-gray-400 leading-relaxed">
              {t('market_escrow_desc')}
            </p>
            <div className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] text-[#00FFA3] whitespace-pre font-mono text-xs overflow-x-auto">
              {`// Atomic Swap NRC-20 Payload Schema:\n{\n  "p": "nrc-20",\n  "op": "swap",\n  "tick": "NERA",\n  "amt": "1000",\n  "seller": "alex_miller.near",\n  "price": "850000000000000000000000" // 0.85 NEAR in yoctoNEAR\n}`}
            </div>
          </div>
        )}

        {/* Sneak Peek Tab 3: Sweeper */}
        {activePreview === 'sweeper' && (
          <div className="space-y-3 font-mono text-xs">
            <h3 className="text-white font-bold text-sm">{t('market_sweeper_title')}</h3>
            <p className="text-gray-400 leading-relaxed">
              {t('market_sweeper_desc')}
            </p>
            <div className="p-3.5 rounded-xl bg-[#06080A] border border-[#1c2738] text-[#00EC97]">
              ✓ Single-Transaction Multiple Sweep • 100k+ TPS Sharded Settlement • 0% Protocol Fee
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

export default function MarketPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#00EC97]">Loading NEAR Marketplace...</div>}>
      <MarketContent />
    </Suspense>
  );
}
