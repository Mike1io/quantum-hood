'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  TrendingUp, 
  Layers, 
  Zap, 
  ExternalLink, 
  Terminal, 
  ShieldCheck, 
  Lock, 
  Unlock, 
  Boxes, 
  LineChart, 
  Clock, 
  CheckCircle2, 
  Flame, 
  Activity, 
  Cpu, 
  Wallet,
  Shield,
  AlertTriangle,
  LockKeyhole
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useSolanaWallet } from '@/components/noir-wallet-context';
import { useLanguage } from '@/components/language-context';

function MarketContent() {
  const { tokens } = useInscriptions();
  const { address, isConnected } = useSolanaWallet();
  const { t } = useLanguage();

  // Find Genesis FOMO token stats
  const fomoToken = tokens.find((tok) => tok.tick.toUpperCase() === 'FOMO') || {
    tick: 'FOMO',
    max: '21000000',
    lim: '1000',
    minted: '16235100',
    holders: 184,
  };

  const mintedBig = BigInt(fomoToken.minted || '16235100');
  const maxBig = BigInt(fomoToken.max || '21000000');
  const mintProgressPct = maxBig > 0n ? Math.min(100, Number((mintedBig * 10000n) / maxBig) / 100) : 77.31;
  const remainingSupply = maxBig > mintedBig ? (maxBig - mintedBig).toLocaleString() : '0';

  // Sneak peek tabs
  const [activePreview, setActivePreview] = useState<'orderbook' | 'escrow' | 'sweeper'>('orderbook');

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10 flex flex-col items-center space-y-8">
      
      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#9945FF]/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#14F195]/8 rounded-full blur-[180px] pointer-events-none" />

      {/* ═══════════════════════════════════════════════════════════════
          1. LIVE TOP TICKER TELEMETRY
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full overflow-hidden border border-[#1c2738] bg-[#06080a]/95 rounded-2xl backdrop-blur-xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-6 text-[11px] font-mono whitespace-nowrap animate-marquee">
          <span className="flex items-center gap-1.5 text-[#14F195] font-bold">
            <span className="h-2 w-2 rounded-full bg-[#14F195] animate-ping inline-block" />
            {t('market_telemetry_1')}
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_2')} <strong className="text-white">$FOMO (SPL-20)</strong>
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_3')} <strong className="text-[#14F195]">{mintProgressPct.toFixed(2)}%</strong>
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_4')} <strong className="text-[#00FFA3]">100% MINT COMPLETE</strong>
          </span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          2. LOCKED HERO DISPLAY
          ═══════════════════════════════════════════════════════ */}
      <div className="text-center space-y-5 max-w-3xl relative">
        
        {/* Animated Lock Icon with Glowing Aura */}
        <div className="flex justify-center mb-2">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-[#9945FF]/40 via-[#14F195]/30 to-[#00FFA3]/40 rounded-full blur-xl animate-pulse" />
            <div className="relative w-20 h-20 rounded-2xl bg-[#0d1117] border-2 border-[#14F195]/60 flex items-center justify-center shadow-[0_0_40px_rgba(20,241,149,0.35)]">
              <LockKeyhole className="w-10 h-10 text-[#14F195] animate-bounce" />
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14F195]/10 border border-[#14F195]/40 shadow-[0_0_25px_rgba(20,241,149,0.2)]">
          <Lock className="h-3.5 w-3.5 text-[#14F195]" />
          <span className="text-[11px] font-mono font-bold tracking-widest text-[#14F195] uppercase">
            {t('market_badge')}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
          {t('market_title_1')} <span className="text-[#14F195] drop-shadow-[0_0_30px_rgba(20,241,149,0.6)]">{t('market_title_2')}</span>
        </h1>

        <p className="text-gray-300 text-sm sm:text-base font-mono leading-relaxed max-w-2xl mx-auto">
          {t('market_subtitle')}
        </p>
      </div>

      {/* ═══════════════════════════════════════════════════════
          3. MINT UNLOCK PROGRESS CARD
          ═══════════════════════════════════════════════════════ */}
      <div className="w-full cyber-bento-highlight p-6 sm:p-8 space-y-6 relative overflow-hidden border border-[#1c2738] shadow-[0_20px_60px_rgba(0,0,0,0.9)] bg-[#111722] rounded-[22px]">
        
        {/* Header with Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1c2738] pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#14F195] animate-pulse" />
              <h2 className="text-sm sm:text-base font-mono font-bold text-white uppercase tracking-wider">
                {t('market_progress_label')}
              </h2>
            </div>
            <p className="text-xs text-gray-400 font-mono">
              Genesis Token <span className="text-[#14F195] font-bold">$FOMO</span> • Target: 100% Mint Completion
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#14F195]/10 border border-[#14F195]/30 font-mono text-xs text-[#14F195] font-semibold self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-[#14F195] animate-ping" />
            {t('market_status_active_mint')}
          </div>
        </div>

        {/* Big Progress Bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-gray-400">Current Minted: <strong className="text-white font-bold">{Number(fomoToken.minted || '16235100').toLocaleString()} FOMO</strong></span>
            <span className="text-[#14F195] font-bold text-base">{mintProgressPct.toFixed(2)}%</span>
            <span className="text-gray-400">Total Supply: <strong className="text-white font-bold">{Number(fomoToken.max || '21000000').toLocaleString()} FOMO</strong></span>
          </div>

          <div className="relative w-full h-4 bg-black/80 rounded-full overflow-hidden border border-[#1c2738]">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(mintProgressPct, 1.5)}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-[#9945FF] via-[#14F195] to-[#00FFA3] relative"
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </motion.div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-1">
            <span>Remaining to inscribe: <strong className="text-[#f3f7fa]">{remainingSupply} FOMO</strong></span>
            <span className="text-[#14F195] flex items-center gap-1 font-semibold">
              <Lock className="w-3 h-3 inline" /> {t('market_status_locked')}
            </span>
          </div>
        </div>

        {/* Explanatory Banner */}
        <div className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#14F195]/10 border border-[#14F195]/40 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-[#14F195]" />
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
            className="btn-sol-primary w-full sm:w-auto px-8 py-4 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2.5"
          >
            <Zap className="h-4 w-4 fill-current text-black" />
            <span>{t('market_btn_mint_cta')}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/my-inscriptions"
            className="btn-sol-secondary w-full sm:w-auto px-6 py-4 font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <Wallet className="h-4 w-4 text-[#14F195]" />
            <span>{t('market_btn_portfolio_cta')}</span>
          </Link>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          4. LOCKED SNEAK PEEK & ARCHITECTURE CONSOLE
          ═══════════════════════════════════════════════════════ */}
      <div className="w-full cyber-bento-highlight p-6 sm:p-8 space-y-6 relative overflow-hidden border border-[#1c2738] bg-[#111722] rounded-[22px]">
        
        {/* Tab Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1c2738] pb-4">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-[#14F195]" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              {t('market_tab_spec')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActivePreview('orderbook')}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                activePreview === 'orderbook'
                  ? 'bg-[#14F195] text-black font-bold'
                  : 'bg-[#06080A] text-gray-400 hover:text-white'
              }`}
            >
              {t('market_tab_orderbook')}
            </button>
            <button
              onClick={() => setActivePreview('escrow')}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                activePreview === 'escrow'
                  ? 'bg-[#14F195] text-black font-bold'
                  : 'bg-[#06080A] text-gray-400 hover:text-white'
              }`}
            >
              {t('market_tab_escrow')}
            </button>
            <button
              onClick={() => setActivePreview('sweeper')}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                activePreview === 'sweeper'
                  ? 'bg-[#14F195] text-black font-bold'
                  : 'bg-[#06080A] text-gray-400 hover:text-white'
              }`}
            >
              {t('market_tab_sweeper')}
            </button>
          </div>
        </div>

        {/* Tab 1: Orderbook Preview */}
        {activePreview === 'orderbook' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#06080A] border border-[#1c2738] space-y-1">
                <span className="text-[10px] text-gray-500 uppercase">{t('market_stat_floor')}</span>
                <div className="text-sm font-bold text-[#14F195]">~0.045 SOL</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#06080A] border border-[#1c2738] space-y-1">
                <span className="text-[10px] text-gray-500 uppercase">{t('market_stat_listings')}</span>
                <div className="text-sm font-bold text-white">5,420 Inscribed Chunks</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#06080A] border border-[#1c2738] space-y-1">
                <span className="text-[10px] text-gray-500 uppercase">{t('market_stat_settlement')}</span>
                <div className="text-sm font-bold text-[#00FFA3]">Sub-Second Atomic P2P</div>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#1c2738] bg-[#06080A]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0d1117] border-b border-[#1c2738] text-gray-400 uppercase text-[10px]">
                  <tr>
                    <th className="p-3">{t('market_th_ins')}</th>
                    <th className="p-3">{t('market_th_amt')}</th>
                    <th className="p-3">{t('market_th_price')}</th>
                    <th className="p-3">{t('market_th_seller')}</th>
                    <th className="p-3 text-right">{t('market_th_action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1c2738] text-gray-300">
                  <tr className="hover:bg-white/[0.02]">
                    <td className="p-3 text-[#14F195] font-bold">#18524 ($FOMO)</td>
                    <td className="p-3 font-semibold text-white">1,000 FOMO</td>
                    <td className="p-3 text-[#00FFA3] font-bold">45.0 SOL</td>
                    <td className="p-3 text-gray-400">7xKX...sAsU</td>
                    <td className="p-3 text-right">
                      <span className="px-2.5 py-1 rounded bg-[#182232] text-gray-500 text-[10px] font-bold">{t('market_btn_buy')}</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02]">
                    <td className="p-3 text-[#14F195] font-bold">#18519 ($FOMO)</td>
                    <td className="p-3 font-semibold text-white">2,000 FOMO</td>
                    <td className="p-3 text-[#00FFA3] font-bold">90.0 SOL</td>
                    <td className="p-3 text-gray-400">9yM6...SolF</td>
                    <td className="p-3 text-right">
                      <span className="px-2.5 py-1 rounded bg-[#182232] text-gray-500 text-[10px] font-bold">{t('market_btn_buy')}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Calldata Escrow Specification */}
        {activePreview === 'escrow' && (
          <div className="p-5 rounded-xl bg-[#06080A] border border-[#1c2738] space-y-3 font-mono text-xs">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#14F195]" />
              {t('market_escrow_title')}
            </h3>
            <p className="text-gray-300 text-xs leading-relaxed font-sans">
              {t('market_escrow_desc')}
            </p>
            <pre className="p-3 rounded-xl bg-black text-[#00FFA3] text-[11px] overflow-x-auto whitespace-pre-wrap border border-[#1c2738]">
              {`// Atomic Swap SPL-20 Payload Schema:\n{\n  "p": "spl-20",\n  "op": "swap",\n  "tick": "FOMO",\n  "amt": "1000",\n  "seller": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",\n  "price": "45000000000" // 45 SOL in lamports\n}`}
            </pre>
          </div>
        )}

        {/* Tab 3: Sweeper Preview */}
        {activePreview === 'sweeper' && (
          <div className="p-5 rounded-xl bg-[#06080A] border border-[#1c2738] space-y-3 font-mono text-xs">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#14F195]" />
              {t('market_sweeper_title')}
            </h3>
            <p className="text-gray-300 text-xs leading-relaxed font-sans">
              {t('market_sweeper_desc')}
            </p>
          </div>
        )}

      </div>

    </div>
  );
}

export default function MarketPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#14F195]">Loading Solana Marketplace...</div>}>
      <MarketContent />
    </Suspense>
  );
}
