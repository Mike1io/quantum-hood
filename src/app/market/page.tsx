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
import { useNoirWallet } from '@/components/noir-wallet-context';
import { useLanguage } from '@/components/language-context';

function MarketContent() {
  const { tokens } = useInscriptions();
  const { address, isConnected } = useNoirWallet();
  const { t } = useLanguage();

  // Find Genesis ZEC token stats
  const zecToken = tokens.find((tok) => tok.tick.toUpperCase() === 'ZEC') || {
    tick: 'ZEC',
    max: '21000000',
    lim: '1000',
    minted: '19097400',
    holders: 231,
  };

  const mintedBig = BigInt(zecToken.minted || '19097400');
  const maxBig = BigInt(zecToken.max || '21000000');
  const mintProgressPct = maxBig > 0n ? Math.min(100, Number((mintedBig * 10000n) / maxBig) / 100) : 90.94;
  const remainingSupply = maxBig > mintedBig ? (maxBig - mintedBig).toLocaleString() : '0';

  // Sneak peek tabs
  const [activePreview, setActivePreview] = useState<'orderbook' | 'escrow' | 'sweeper'>('orderbook');

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10 flex flex-col items-center space-y-8">
      
      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#F4B728]/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#f59e0b]/8 rounded-full blur-[180px] pointer-events-none" />

      {/* ═══════════════════════════════════════════════════════════════
          1. LIVE TOP TICKER TELEMETRY
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full overflow-hidden border border-[#f4b728]/30 bg-[#07080a]/95 rounded-2xl backdrop-blur-xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-6 text-[11px] font-mono whitespace-nowrap animate-marquee">
          <span className="flex items-center gap-1.5 text-[#f4b728] font-bold">
            <span className="h-2 w-2 rounded-full bg-[#f4b728] animate-ping inline-block" />
            {t('market_telemetry_1')}
          </span>
          <span className="text-[#8d8477]">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_2')} <strong className="text-white">$ZEC (ZEC-20)</strong>
          </span>
          <span className="text-[#8d8477]">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_3')} <strong className="text-[#f4b728]">{mintProgressPct.toFixed(2)}%</strong>
          </span>
          <span className="text-[#8d8477]">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_4')} <strong className="text-[#00E599]">100% MINT COMPLETE</strong>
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
            <div className="absolute -inset-2 bg-gradient-to-r from-[#f4b728]/40 via-[#f59e0b]/30 to-[#f4b728]/40 rounded-full blur-xl animate-pulse" />
            <div className="relative w-20 h-20 rounded-2xl bg-[#0e0c0a] border-2 border-[#f4b728]/60 flex items-center justify-center shadow-[0_0_40px_rgba(244,183,40,0.35)]">
              <LockKeyhole className="w-10 h-10 text-[#f4b728] animate-bounce" />
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f4b728]/10 border border-[#f4b728]/40 shadow-[0_0_25px_rgba(244,183,40,0.2)]">
          <Lock className="h-3.5 w-3.5 text-[#f4b728]" />
          <span className="text-[11px] font-mono font-bold tracking-widest text-[#f4b728] uppercase">
            {t('market_badge')}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
          {t('market_title_1')} <span className="text-[#f4b728] drop-shadow-[0_0_30px_rgba(244,183,40,0.6)]">{t('market_title_2')}</span>
        </h1>

        <p className="text-gray-300 text-sm sm:text-base font-mono leading-relaxed max-w-2xl mx-auto">
          {t('market_subtitle')}
        </p>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          3. MINT UNLOCK PROGRESS CARD
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full cyber-bento-highlight p-6 sm:p-8 space-y-6 relative overflow-hidden border border-[#f4b728]/40 shadow-[0_20px_60px_rgba(0,0,0,0.9)] bg-[#0c0a08]/90">
        <div className="hud-corner-tl" />
        <div className="hud-corner-tr" />
        <div className="hud-corner-bl" />
        <div className="hud-corner-br" />

        {/* Header with Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2b2621] pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#f4b728] animate-pulse" />
              <h2 className="text-sm sm:text-base font-mono font-bold text-white uppercase tracking-wider">
                {t('market_progress_label')}
              </h2>
            </div>
            <p className="text-xs text-gray-400 font-mono">
              Genesis Token <span className="text-[#f4b728] font-bold">$ZEC</span> • Target: 100% Mint Completion
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f4b728]/10 border border-[#f4b728]/30 font-mono text-xs text-[#f4b728] font-semibold self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-[#f4b728] animate-ping" />
            {t('market_status_active_mint')}
          </div>
        </div>

        {/* Big Progress Bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-gray-400">Current Minted: <strong className="text-white font-bold">{Number(zecToken.minted || '19097400').toLocaleString()} ZEC</strong></span>
            <span className="text-[#f4b728] font-bold text-base">{mintProgressPct.toFixed(2)}%</span>
            <span className="text-gray-400">Total Supply: <strong className="text-white font-bold">{Number(zecToken.max || '21000000').toLocaleString()} ZEC</strong></span>
          </div>

          <div className="relative w-full h-4 bg-black/80 rounded-full overflow-hidden border border-[#2b2621]">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(mintProgressPct, 1.5)}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-[#f4b728] via-[#ffd15c] to-[#00E599] relative"
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </motion.div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-1">
            <span>Remaining to inscribe: <strong className="text-[#faf7f2]">{remainingSupply} ZEC</strong></span>
            <span className="text-[#f4b728] flex items-center gap-1 font-semibold">
              <Lock className="w-3 h-3 inline" /> {t('market_status_locked')}
            </span>
          </div>
        </div>

        {/* Explanatory Banner */}
        <div className="p-4 rounded-xl bg-[#14100b] border border-[#f4b728]/30 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#f4b728]/10 border border-[#f4b728]/40 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-[#f4b728]" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold text-[#faf7f2] uppercase">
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
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#f4b728] hover:bg-[#ffc84a] text-black font-display font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 transition-all shadow-[0_0_30px_rgba(244,183,40,0.45)] hover:scale-[1.02] active:scale-[0.98]"
          >
            <Zap className="h-4 w-4 fill-current text-black" />
            <span>{t('market_btn_mint_cta')}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/my-inscriptions"
            className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#14100b] hover:bg-[#1f1911] border border-[#2b2621] hover:border-[#f4b728]/50 text-gray-300 hover:text-white font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
          >
            <Wallet className="h-4 w-4 text-[#f4b728]" />
            <span>{t('market_btn_portfolio_cta')}</span>
          </Link>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          4. LOCKED SNEAK PEEK & ARCHITECTURE CONSOLE
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full cyber-bento-highlight p-6 sm:p-8 space-y-6 relative overflow-hidden border border-[#2b2621] bg-[#090807]/90">
        <div className="hud-corner-tl" />
        <div className="hud-corner-tr" />
        <div className="hud-corner-bl" />
        <div className="hud-corner-br" />

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2b2621] pb-4">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#f4b728]" />
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              {t('market_tab_spec')}
            </span>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-black/60 border border-[#2b2621] font-mono text-[10px] font-bold">
            {(['orderbook', 'escrow', 'sweeper'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActivePreview(tab)}
                className={`px-3.5 py-1.5 rounded-xl uppercase transition-all ${
                  activePreview === tab
                    ? 'bg-[#f4b728] text-black font-black shadow-[0_0_15px_rgba(244,183,40,0.5)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab === 'orderbook' ? t('market_tab_orderbook') : tab === 'escrow' ? t('market_tab_escrow') : t('market_tab_sweeper')}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Tab Content with Locked Styling */}
        {activePreview === 'orderbook' && (
          <div className="space-y-4 font-mono text-xs relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-black/70 border border-[#2b2621] space-y-2">
                <span className="text-gray-400 text-[10px] uppercase font-bold">{t('market_stat_floor')}</span>
                <div className="text-xl font-bold text-[#f4b728]">0.00025 ZEC</div>
                <span className="text-[10px] text-gray-500">Unlocks at 100% Mint</span>
              </div>
              <div className="p-4 rounded-2xl bg-black/70 border border-[#2b2621] space-y-2">
                <span className="text-gray-400 text-[10px] uppercase font-bold">{t('market_stat_listings')}</span>
                <div className="text-xl font-bold text-white">Queued for Day 1</div>
                <span className="text-[10px] text-gray-500">Zero Contract Custody</span>
              </div>
              <div className="p-4 rounded-2xl bg-black/70 border border-[#2b2621] space-y-2">
                <span className="text-gray-400 text-[10px] uppercase font-bold">{t('market_stat_settlement')}</span>
                <div className="text-xl font-bold text-[#00E599]">Noir Shielded Relay</div>
                <span className="text-[10px] text-gray-400">0 Smart Contract Risk</span>
              </div>
            </div>

            {/* Mock Listings Table with Locked Overlay */}
            <div className="relative overflow-x-auto rounded-2xl border border-[#2b2621] bg-black/60">
              <table className="w-full text-left font-mono text-xs opacity-50 select-none pointer-events-none">
                <thead className="bg-[#07080a] border-b border-[#2b2621] text-gray-400 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">{t('market_th_ins')}</th>
                    <th className="py-3 px-4">{t('market_th_amt')}</th>
                    <th className="py-3 px-4">{t('market_th_price')}</th>
                    <th className="py-3 px-4">{t('market_th_seller')}</th>
                    <th className="py-3 px-4 text-right">{t('market_th_action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2b2621] text-gray-400">
                  <tr>
                    <td className="py-3 px-4 font-bold text-gray-300">#8402 ($ZEC)</td>
                    <td className="py-3 px-4 text-gray-300 font-bold">1,000 ZEC</td>
                    <td className="py-3 px-4 font-bold text-gray-300">0.25 ZEC</td>
                    <td className="py-3 px-4 text-gray-500 text-[11px]">u1upue...plhx</td>
                    <td className="py-3 px-4 text-right">
                      <span className="px-2.5 py-1 rounded bg-black/80 border border-[#2b2621] text-gray-500 text-[10px] font-bold uppercase">
                        {t('market_btn_buy')}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-gray-300">#8405 ($NOIR)</td>
                    <td className="py-3 px-4 text-gray-300 font-bold">1,000 NOIR</td>
                    <td className="py-3 px-4 font-bold text-gray-300">0.12 ZEC</td>
                    <td className="py-3 px-4 text-gray-500 text-[11px]">u1rnzg...f3j2</td>
                    <td className="py-3 px-4 text-right">
                      <span className="px-2.5 py-1 rounded bg-black/80 border border-[#2b2621] text-gray-500 text-[10px] font-bold uppercase">
                        {t('market_btn_buy')}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Glassmorphism Lock Overlay */}
              <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#f4b728]/10 border border-[#f4b728]/40 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-[#f4b728]" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">{t('market_overlay_title')}</h4>
                  <p className="text-gray-400 text-xs max-w-md">{t('market_overlay_subtitle')}</p>
                </div>
                <Link
                  href="/mint"
                  className="px-4 py-2 rounded-lg bg-[#f4b728] hover:bg-[#ffc84a] text-black font-mono font-bold text-[11px] uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(244,183,40,0.3)]"
                >
                  {t('market_overlay_btn')}
                </Link>
              </div>
            </div>
          </div>
        )}

        {activePreview === 'escrow' && (
          <div className="p-6 rounded-2xl bg-black/60 border border-[#2b2621] space-y-3 font-mono text-xs">
            <h3 className="text-[#f4b728] font-bold text-sm uppercase">{t('market_escrow_title')}</h3>
            <p className="text-gray-300 leading-relaxed font-sans">
              {t('market_escrow_desc')}
            </p>
          </div>
        )}

        {activePreview === 'sweeper' && (
          <div className="p-6 rounded-2xl bg-black/60 border border-[#2b2621] space-y-3 font-mono text-xs">
            <h3 className="text-[#f4b728] font-bold text-sm uppercase">{t('market_sweeper_title')}</h3>
            <p className="text-gray-300 leading-relaxed font-sans">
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
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center text-[#f4b728] font-mono text-xs font-bold">
        LOADING ZCASH MARKETPLACE...
      </div>
    }>
      <MarketContent />
    </Suspense>
  );
}

