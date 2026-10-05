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
  LockKeyhole,
  Coins,
  TrendingUp,
  Flame,
  CheckCircle2,
  Layers,
  Sparkles,
  ArrowUpRight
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
    minted: '16209900',
    holders: 5245,
  };

  const mintedBig = BigInt(neraToken.minted || '16209900');
  const maxBig = BigInt(neraToken.max || '21000000');
  const mintProgressPct = maxBig > 0n ? Math.min(100, Number((mintedBig * 10000n) / maxBig) / 100) : 77.19;
  const remainingSupply = maxBig > mintedBig ? (maxBig - mintedBig).toLocaleString() : '0';

  // Preview tabs
  const [activePreview, setActivePreview] = useState<'orderbook' | 'escrow' | 'sweeper'>('orderbook');
  
  // Quick estimation count
  const [quickCount, setQuickCount] = useState<number>(1);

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
            OFFICIAL LIQUIDITY POOL: <strong className="text-[#00FFA3]">1,000 NEAR</strong>
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            TOP OFFER: <strong className="text-[#00EC97]">0.50 NEAR (5.0x MINT PRICE)</strong>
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
            <span className="text-gray-400">Current Minted: <strong className="text-white font-bold">{Number(neraToken.minted || '16209900').toLocaleString()} NERA</strong></span>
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
          4. OFFICIAL 1,000 NEAR BUYOUT POOL TERMINAL
          ═══════════════════════════════════════════════════════ */}
      <div className="w-full bg-[#111722] border border-[#1c2738] rounded-[22px] p-6 sm:p-8 space-y-6">
        
        {/* Header & Sub-Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1c2738] pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-mono font-bold text-sm">
              <Terminal className="w-4 h-4 text-[#00EC97]" />
              <span>{t('market_tab_spec')}</span>
            </div>
            <p className="text-xs text-gray-400 font-mono">
              Official 1,000 NEAR liquidity pool backing with guaranteed 0.50 NEAR (5.0x) top offer per inscription.
            </p>
          </div>

          {/* Sub-tab Navigation */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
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
                    ? 'border-[#00EC97] bg-[#00EC97]/15 text-[#00EC97] shadow-[0_0_15px_rgba(0,236,151,0.2)]'
                    : 'border-[#1c2738] bg-[#06080A] text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Official 1,000 NEAR Liquidity Pool & 0.50 NEAR Top Offer */}
        {activePreview === 'orderbook' && (
          <div className="space-y-6">
            
            {/* Top Stat Bento Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
              
              {/* Card 1: Total Pool Liquidity */}
              <div className="relative p-4 rounded-xl bg-[#06080A] border border-[#1c2738] overflow-hidden group hover:border-[#00EC97]/50 transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#00EC97]/5 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold tracking-wider mb-1.5">
                  <span>{t('market_stat_pool')}</span>
                  <Coins className="w-3.5 h-3.5 text-[#00EC97]" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-white flex items-baseline gap-1.5">
                  <span>1,000</span>
                  <span className="text-xs text-[#00EC97] font-bold">NEAR</span>
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[#00FFA3] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00FFA3] animate-pulse" />
                  <span>Official Treasury Backing</span>
                </div>
              </div>

              {/* Card 2: Top Offer */}
              <div className="relative p-4 rounded-xl bg-[#06080A] border border-[#00EC97]/40 overflow-hidden group shadow-[0_0_20px_rgba(0,236,151,0.12)]">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#00EC97]/15 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center justify-between text-[#00EC97] text-[10px] uppercase font-bold tracking-wider mb-1.5">
                  <span>{t('market_stat_top_offer')}</span>
                  <Flame className="w-3.5 h-3.5 text-[#00EC97] animate-pulse" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-[#00FFA3] flex items-baseline gap-1.5">
                  <span>0.50</span>
                  <span className="text-xs text-white font-bold">NEAR</span>
                </div>
                <div className="mt-2 flex items-center gap-1 text-[10px] text-[#00EC97] font-bold">
                  <span className="px-1.5 py-0.5 rounded bg-[#00EC97]/20 border border-[#00EC97]/40 text-[9px]">
                    🔥 5.0x / +400% vs Mint
                  </span>
                </div>
              </div>

              {/* Card 3: Mint Price Base */}
              <div className="relative p-4 rounded-xl bg-[#06080A] border border-[#1c2738] overflow-hidden group hover:border-[#00EC97]/50 transition-all">
                <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold tracking-wider mb-1.5">
                  <span>MINT BASE PRICE</span>
                  <TrendingUp className="w-3.5 h-3.5 text-[#00E5FF]" />
                </div>
                <div className="text-xl sm:text-2xl font-black text-white flex items-baseline gap-1.5">
                  <span>0.10</span>
                  <span className="text-xs text-gray-400 font-bold">NEAR</span>
                </div>
                <div className="mt-2 text-[10px] text-[#00FFA3] font-semibold">
                  5x Multiplier to Top Offer
                </div>
              </div>

              {/* Card 4: Settlement Engine */}
              <div className="relative p-4 rounded-xl bg-[#06080A] border border-[#1c2738] overflow-hidden group hover:border-[#00EC97]/50 transition-all">
                <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold tracking-wider mb-1.5">
                  <span>{t('market_stat_settlement')}</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00FFA3]" />
                </div>
                <div className="text-sm font-bold text-[#00FFA3] leading-tight">
                  NRC-20 Calldata Swap
                </div>
                <div className="mt-2 text-[10px] text-gray-400">
                  Zero Slippage • 0% Fee
                </div>
              </div>

            </div>

            {/* Main Professional Showcase Card */}
            <div className="relative p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#0d1420] via-[#080d14] to-[#05080c] border border-[#00EC97]/30 shadow-2xl space-y-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#00EC97]/5 rounded-full blur-3xl pointer-events-none" />

              {/* Header Badge Strip */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1c2738] pb-5">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#00EC97]/15 border border-[#00EC97]/40 text-[#00EC97] text-[11px] font-mono font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,236,151,0.2)]">
                    <Sparkles className="w-3.5 h-3.5 text-[#00EC97]" />
                    OFFICIAL PROTOCOL LIQUIDITY POOL
                  </span>
                  <span className="text-xs font-mono text-gray-400">Vault: <strong className="text-white font-mono">pool.near</strong></span>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#06080A] border border-[#1c2738] font-mono text-xs text-gray-300">
                  <span className="w-2 h-2 rounded-full bg-[#00EC97] animate-ping" />
                  <span>Status: <strong className="text-[#00FFA3]">Active Reserve (1,000 NEAR)</strong></span>
                </div>
              </div>

              {/* Title & Core Summary */}
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                  {t('market_pool_title')}
                </h2>
                <p className="text-sm text-gray-300 font-sans leading-relaxed max-w-3xl">
                  {t('market_pool_desc')}
                </p>
              </div>

              {/* Price Flow Pill */}
              <div className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
                <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
                  <span className="text-gray-500 uppercase text-[10px] block">Mint Price:</span>
                  <span className="text-white font-bold text-sm">0.10 NEAR</span>
                </div>

                <div className="hidden md:flex items-center text-[#00EC97]">
                  <ArrowRight className="w-4 h-4 animate-pulse" />
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
                  <span className="text-gray-500 uppercase text-[10px] block">Top Buyout Offer:</span>
                  <span className="text-[#00FFA3] font-bold text-sm">0.50 NEAR</span>
                </div>

                <div className="hidden md:flex items-center text-[#00EC97]">
                  <ArrowRight className="w-4 h-4 animate-pulse" />
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
                  <span className="text-gray-500 uppercase text-[10px] block">Guaranteed Profit:</span>
                  <span className="px-2.5 py-1 rounded bg-[#00EC97]/20 border border-[#00EC97]/50 text-[#00EC97] font-bold text-xs">
                    🔥 5.0x / +400% ROI
                  </span>
                </div>
              </div>

              {/* 3 Professional Protocol Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 font-mono text-xs">
                <div className="p-4 rounded-xl bg-[#06080A]/80 border border-[#1c2738] space-y-1.5">
                  <div className="text-[#00EC97] font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>1,000 NEAR Depth</span>
                  </div>
                  <p className="text-gray-400 text-[11px] font-sans leading-relaxed">
                    Dedicated protocol treasury pool supporting instant guaranteed buyouts for up to 2,000 inscriptions.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#06080A]/80 border border-[#1c2738] space-y-1.5">
                  <div className="text-[#00FFA3] font-bold flex items-center gap-1.5">
                    <Flame className="w-4 h-4" />
                    <span>0.50 NEAR Top Offer</span>
                  </div>
                  <p className="text-gray-400 text-[11px] font-sans leading-relaxed">
                    Enjoy a locked 5x price multiplier from the 0.10 NEAR mint cost directly upon 100% mint completion.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#06080A]/80 border border-[#1c2738] space-y-1.5">
                  <div className="text-[#00E5FF] font-bold flex items-center gap-1.5">
                    <Zap className="w-4 h-4" />
                    <span>Sub-Second Finality</span>
                  </div>
                  <p className="text-gray-400 text-[11px] font-sans leading-relaxed">
                    Zero-contract atomic calldata swaps executed seamlessly on NEAR Layer 1 with zero protocol fees.
                  </p>
                </div>
              </div>

              {/* Minimalist Quick Calculator & Action Strip */}
              <div className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-gray-400">Quick Buyout Calculator:</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 5, 10, 50].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setQuickCount(count)}
                        className={`px-2.5 py-1 rounded-lg border text-xs font-mono font-bold transition-all cursor-pointer ${
                          quickCount === count
                            ? 'border-[#00EC97] bg-[#00EC97]/20 text-[#00EC97]'
                            : 'border-[#1c2738] bg-[#111722] text-gray-400 hover:text-white'
                        }`}
                      >
                        {count}x Inscription{count > 1 ? 's' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1 font-mono text-xs border-t border-[#1c2738] pt-3">
                  <div className="text-gray-300">
                    Mint Cost: <strong className="text-white font-bold">{(quickCount * 0.1).toFixed(2)} NEAR</strong> ➔ Receive from 1,000 NEAR Pool: <strong className="text-[#00FFA3] font-bold text-sm">{(quickCount * 0.5).toFixed(2)} NEAR</strong> (<span className="text-[#00EC97] font-bold">+{(quickCount * 0.4).toFixed(2)} NEAR Profit</span>)
                  </div>

                  <Link
                    href="/mint"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#00EC97] hover:bg-[#00FFA3] text-black font-mono font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,236,151,0.25)] transition-all"
                  >
                    <span>Mint & Secure 5x Offer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Tab 2: Calldata Escrow */}
        {activePreview === 'escrow' && (
          <div className="space-y-4 font-mono text-xs">
            <h3 className="text-white font-bold text-sm">{t('market_escrow_title')}</h3>
            <p className="text-gray-400 leading-relaxed">
              Official Treasury Calldata payload schema for accepting the 1,000 NEAR liquidity buyout offer at 0.50 NEAR per 1,000 $NERA inscription:
            </p>
            <div className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] text-[#00FFA3] whitespace-pre font-mono text-xs overflow-x-auto shadow-inner">
              {`// Atomic Swap NRC-20 1,000 NEAR Liquidity Buyout Schema:
{
  "p": "nrc-20",
  "op": "pool_buyout",
  "tick": "NERA",
  "amt": "1000",
  "pool_vault": "pool.near",
  "bid_price": "500000000000000000000000", // 0.50 NEAR in yoctoNEAR (5.0x Mint Price)
  "multiplier": "5.0x",
  "total_pool_reserve": "1000000000000000000000000000", // 1,000 NEAR in yoctoNEAR
  "settlement": "calldata_atomic_swap"
}`}
            </div>
          </div>
        )}

        {/* Tab 3: Sweeper */}
        {activePreview === 'sweeper' && (
          <div className="space-y-4 font-mono text-xs">
            <h3 className="text-white font-bold text-sm">{t('market_sweeper_title')}</h3>
            <p className="text-gray-400 leading-relaxed">
              {t('market_sweeper_desc')}
            </p>
            <div className="p-4 rounded-xl bg-[#06080A] border border-[#00EC97]/30 text-[#00EC97] flex flex-col gap-2">
              <div className="flex items-center gap-2 font-bold text-white">
                <Sparkles className="w-4 h-4 text-[#00EC97]" />
                <span>Automated 1,000 NEAR Treasury Liquidity Sweep Router</span>
              </div>
              <div className="text-gray-300">
                ✓ Single-Transaction Multiple Sweep • 100k+ TPS Sharded Settlement • 0% Protocol Fee • Instant 0.50 NEAR Buyout Liquidity
              </div>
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
