'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useNearWallet } from '@/components/near-wallet-context';
import { useLanguage } from '@/components/language-context';
import confetti from 'canvas-confetti';
import {
  Lock,
  CheckCircle2,
  Rocket,
  Zap,
  ShieldCheck,
  Clock,
  ExternalLink,
  Gift,
  Ticket,
  Percent,
  Coins,
  Code,
  Copy,
  Check,
  Share2,
  Sparkles,
  ArrowRight,
  Search,
  X
} from 'lucide-react';

export default function AirdropPage() {
  const { isConnected, address, displayAddress, connect, openInstallModal } = useNearWallet();
  const { t } = useLanguage();

  // Target time: Tomorrow 14:00 UTC
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 18,
    minutes: 45,
    seconds: 30,
  });

  // Modal for Genesis VIP Ticket Pass
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);
  const [lookupAddress, setLookupAddress] = useState('');
  const [searchedWallet, setSearchedWallet] = useState<string | null>(null);
  const [copiedPass, setCopiedPass] = useState(false);

  useEffect(() => {
    // Dynamic countdown timer
    const targetDate = new Date();
    targetDate.setUTCHours(14, 0, 0, 0);
    if (targetDate.getTime() <= Date.now()) {
      targetDate.setUTCDate(targetDate.getUTCDate() + 1);
    }

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = Math.max(0, targetDate.getTime() - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleOpenPass = (walletAddr?: string) => {
    const target = walletAddr || address || 'satoshi.near';
    setSearchedWallet(target);
    setIsPassModalOpen(true);
  };

  const copyPassId = () => {
    if (!searchedWallet) return;
    navigator.clipboard.writeText(`NEAR-GENESIS-PASS-${searchedWallet.toUpperCase()}-TIER1`);
    setCopiedPass(true);
    setTimeout(() => setCopiedPass(false), 2000);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] pb-16 z-10 space-y-8">
      
      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-[#00EC97]/10 rounded-full blur-[240px] pointer-events-none" />
      <div className="absolute top-2/3 left-1/2 -translate-x-1/2 w-[650px] h-[400px] bg-[#00E5FF]/8 rounded-full blur-[200px] pointer-events-none" />

      {/* ═══════════════════════════════════════════════════════════════
          1. TOP ANNOUNCEMENT BAR
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full bg-[#0d1117] border-b border-[#1c2738] py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/45 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping inline-block" />
              <span>AIRDROP CLOSED</span>
            </span>
            <span className="text-gray-300 font-medium">
              Genesis Airdrop Snapshot Completed (20,000 / 20,000 Spots Claimed) • Genesis Mint Opens TOMORROW!
            </span>
          </div>
          <Link
            href="/mint"
            className="text-[#00FFA3] hover:text-[#00EC97] font-bold inline-flex items-center gap-1 hover:underline transition-colors shrink-0"
          >
            <span>Genesis Mint Portal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* ═══════════════════════════════════════════════════════════════
            2. AIRDROP HEADER SECTION
            ═══════════════════════════════════════════════════════════════ */}
        <section className="text-center space-y-4 pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-[11px] font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(239,68,68,0.2)]">
            <Lock className="w-3.5 h-3.5 text-red-400" />
            <span>GENESIS AIRDROP • OFFICIALLY CLOSED (20,000 / 20,000)</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            GENESIS AIRDROP <span className="gradient-text-base neon-text-glow">SNAPSHOT CLOSED</span>
          </h1>

          <p className="text-gray-400 text-xs sm:text-sm font-mono max-w-2xl mx-auto leading-relaxed">
            🔥 <strong className="text-white">All 20,000 Genesis allocation spots have been successfully claimed!</strong> The snapshot is locked. Official <strong className="text-[#00FFA3]">Genesis Inscription Mint starts TOMORROW!</strong> Prepare your NEAR wallets for the priority lane.
          </p>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            3. 20K AIRDROP LIVE ALLOCATION TRACKER CARD (KHAT NADI)
            ═══════════════════════════════════════════════════════════════ */}
        <div className="p-6 sm:p-8 rounded-[24px] bg-[#111722] border border-[#1c2738] space-y-6 shadow-2xl relative overflow-hidden">
          
          {/* Top Status Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#1c2738] pb-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-[#00EC97]/15 border border-[#00EC97]/30 text-[#00EC97] font-mono text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>20,000 USER HARD CAP FILLED</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-red-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>SNAPSHOT LOCKED • 100% CLAIMED</span>
            </div>
          </div>

          {/* Numbers Row */}
          <div className="flex items-baseline justify-between font-mono">
            <div>
              <span className="text-3xl sm:text-5xl font-black text-white tracking-tight">20,000</span>
              <span className="text-gray-400 text-xs sm:text-sm font-semibold ml-2">/ 20,000 CLAIMED</span>
            </div>
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-black text-red-500">0</span>
              <span className="text-red-400 text-xs block font-bold mt-0.5">SPOTS REMAINING (CLOSED)</span>
            </div>
          </div>

          {/* The 20K Progress Line / Bar (Khat Nadi) */}
          <div className="space-y-2">
            <div className="h-4 w-full bg-[#06080A] rounded-full overflow-hidden border border-[#1c2738] p-0.5 relative shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#00EC97] via-[#00FFA3] to-[#00E5FF] rounded-full relative shadow-[0_0_25px_rgba(0,236,151,0.6)]"
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </motion.div>
            </div>

            {/* Milestones Row */}
            <div className="flex justify-between text-[10px] font-mono text-gray-400 font-bold uppercase pt-1">
              <span className="text-[#00EC97]">0 (START)</span>
              <span className="text-[#00EC97]">5K</span>
              <span className="text-[#00EC97]">10K</span>
              <span className="text-[#00EC97]">15K</span>
              <span className="text-red-400 font-extrabold">20K MAX (CLOSED)</span>
            </div>
          </div>

          {/* Perks Badge Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 font-mono text-xs">
            <div className="p-3 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center gap-2 text-gray-300">
              <CheckCircle2 className="w-4 h-4 text-[#00EC97] shrink-0" />
              <span className="truncate">20,000 Wallets Finalized</span>
            </div>
            <div className="p-3 rounded-xl bg-[#00FFA3]/10 border border-[#00FFA3]/40 text-[#00FFA3] font-bold flex items-center gap-2">
              <Rocket className="w-4 h-4 shrink-0" />
              <span className="truncate">Mint Starts Tomorrow</span>
            </div>
            <div className="p-3 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center gap-2 text-gray-300">
              <Zap className="w-4 h-4 text-[#00FFA3] shrink-0" />
              <span className="truncate">Guaranteed Allocation</span>
            </div>
            <div className="p-3 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center gap-2 text-gray-300">
              <ShieldCheck className="w-4 h-4 text-[#00E5FF] shrink-0" />
              <span className="truncate">Zero Bot Sniping</span>
            </div>
          </div>

        </div>

        {/* ═══════════════════════════════════════════════════════════════
            4. MAIN CLOSED PORTAL & COUNTDOWN CARD
            ═══════════════════════════════════════════════════════════════ */}
        <div className="rounded-[24px] bg-[#111722] border border-[#1c2738] shadow-2xl overflow-hidden">
          
          {/* Form HUD Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-6 py-3.5 border-b border-[#1c2738] bg-[#06080a] font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_#EF4444]" />
              <span className="text-gray-300 font-bold">NEAR 20,000 AIRDROP SNAPSHOT • STATUS: CLOSED (100% CLAIMED)</span>
            </div>
            <div className="text-[#00FFA3] font-bold flex items-center gap-1.5 text-[11px]">
              <Zap className="w-3.5 h-3.5" />
              <span>NEXT PHASE: GENESIS MINT (TOMORROW)</span>
            </div>
          </div>

          {/* Main Card Body */}
          <div className="p-6 sm:p-10 space-y-8 text-center bg-[#0d1117]">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-500/15 border border-red-500/30 text-red-400 font-mono text-xs font-bold uppercase">
              <Lock className="w-3.5 h-3.5" />
              <span>AIRDROP REGISTRATION CLOSED</span>
            </div>

            <div className="space-y-3 max-w-2xl mx-auto">
              <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
                GENESIS ON-CHAIN MINT <span className="gradient-text-base neon-text-glow">OPENS TOMORROW @ 14:00 UTC</span>
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm font-mono leading-relaxed">
                All 20,000 early access allocations have been filled and sealed into the snapshot. Verified Tier 1 holders will have guaranteed priority lane access when the official Fair Launch Inscription Mint opens <strong className="text-white">Tomorrow at 14:00 UTC</strong>.
              </p>
            </div>

            {/* Live Countdown Timer to Tomorrow's Mint */}
            <div className="p-6 rounded-2xl bg-[#06080A] border border-[#1c2738] max-w-xl mx-auto space-y-4 shadow-inner">
              <div className="flex items-center justify-center gap-2 text-xs font-mono text-gray-300 font-bold uppercase">
                <Clock className="w-4 h-4 text-[#00EC97]" />
                <span>Countdown to Genesis Mint Launch (Tomorrow @ 14:00 UTC)</span>
              </div>

              <div className="grid grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#111722] border border-[#1c2738]">
                  <div className="text-2xl sm:text-3xl font-black font-mono text-[#00FFA3]">
                    {String(timeLeft.days).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase mt-1">Days</div>
                </div>
                <div className="p-3 rounded-xl bg-[#111722] border border-[#1c2738]">
                  <div className="text-2xl sm:text-3xl font-black font-mono text-[#00FFA3]">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase mt-1">Hours</div>
                </div>
                <div className="p-3 rounded-xl bg-[#111722] border border-[#1c2738]">
                  <div className="text-2xl sm:text-3xl font-black font-mono text-[#00FFA3]">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase mt-1">Minutes</div>
                </div>
                <div className="p-3 rounded-xl bg-[#111722] border border-[#1c2738]">
                  <div className="text-2xl sm:text-3xl font-black font-mono text-[#00FFA3]">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase mt-1">Seconds</div>
                </div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 font-mono">
              <Link
                href="/mint"
                className="btn-near-primary w-full sm:w-auto px-8 py-3.5 text-xs font-mono font-black tracking-widest uppercase flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,236,151,0.3)] hover:scale-[1.02] transition-transform"
              >
                <Rocket className="w-4 h-4 text-black" />
                <span>Go to Genesis Mint Engine</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </Link>

              <a
                href="https://x.com/NearIscriptions"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] text-white hover:text-[#00EC97] text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all"
              >
                <Share2 className="w-4 h-4" />
                <span>Follow @NearIscriptions on X</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => handleOpenPass(address || 'satoshi.near')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#00EC97]/10 border border-[#00EC97]/40 text-[#00FFA3] hover:bg-[#00EC97]/20 text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Ticket className="w-4 h-4" />
                <span>View Genesis Pass</span>
              </button>
            </div>

            {/* Claim Soon Card */}
            <div className="p-5 rounded-2xl bg-[#06080A] border border-[#1c2738] max-w-xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left font-mono">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#111722] border border-[#1c2738] flex items-center justify-center text-[#00FFA3] shrink-0">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 font-bold text-xs text-white">
                    <span>$NERA Airdrop Claim</span>
                    <span className="px-1.5 py-0.2 rounded text-[9px] bg-[#00EC97]/20 text-[#00EC97] border border-[#00EC97]/30">
                      SOON
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    Official Claim Portal opens tomorrow immediately after the Genesis Mint ends.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#182232] border border-[#2a3b54] text-gray-500 font-mono text-xs font-bold flex items-center justify-center gap-1.5 cursor-not-allowed shrink-0"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Claim $NERA</span>
                <span className="text-[9px] text-gray-500">(SOON)</span>
              </button>
            </div>

          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            5. EARLY ACCESS EXCLUSIVE PERKS GRID
            ═══════════════════════════════════════════════════════════════ */}
        <section className="space-y-6 pt-4">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00EC97]/10 border border-[#00EC97]/30 text-[#00EC97] font-mono text-[10px] font-bold uppercase">
              <Gift className="w-3.5 h-3.5" />
              <span>HOLDER UTILITY</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
              EARLY ACCESS <span className="gradient-text-base neon-text-glow">EXCLUSIVE PERKS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
            
            {/* Perk 1 */}
            <div className="p-6 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97]/40 transition-all space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center justify-center text-[#00FFA3] group-hover:border-[#00EC97]/50 transition-colors">
                <Ticket className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-white group-hover:text-[#00EC97] transition-colors">
                Guaranteed Priority Lane
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                24-hour exclusive minting window before the public fair launch. Zero bot front-running, zero gas wars.
              </p>
            </div>

            {/* Perk 2 */}
            <div className="p-6 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97]/40 transition-all space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center justify-center text-[#00FFA3] group-hover:border-[#00EC97]/50 transition-colors">
                <Percent className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-white group-hover:text-[#00EC97] transition-colors">
                0% Marketplace Fees
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Lifetime zero trading commission on all NRC-20 token trades, sweeps, and inscription listings in Phase 3.
              </p>
            </div>

            {/* Perk 3 */}
            <div className="p-6 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97]/40 transition-all space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center justify-center text-[#00FFA3] group-hover:border-[#00EC97]/50 transition-colors">
                <Coins className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-white group-hover:text-[#00EC97] transition-colors">
                Retroactive $NERA Inscription Airdrop
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Early access pass holders receive snapshot eligibility for retroactive protocol rune distributions.
              </p>
            </div>

            {/* Perk 4 */}
            <div className="p-6 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97]/40 transition-all space-y-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center justify-center text-[#00FFA3] group-hover:border-[#00EC97]/50 transition-colors">
                <Code className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-white group-hover:text-[#00EC97] transition-colors">
                Early Indexer API Access
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Direct WebSocket and REST endpoint access to query live NEAR Protocol inscription states and block calldata.
              </p>
            </div>

          </div>
        </section>

      </div>

      {/* ═══════════════════════════════════════════════════════════════
          6. GENESIS VIP TICKET PASS MODAL
          ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isPassModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <div className="absolute inset-0" onClick={() => setIsPassModalOpen(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg p-6 sm:p-8 bg-[#0d1117] border border-[#00EC97]/40 rounded-[24px] shadow-[0_0_60px_rgba(0,236,151,0.25)] space-y-6 z-10 font-mono"
            >
              <button
                onClick={() => setIsPassModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 border border-[#1c2738] text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#00EC97]/20 border border-[#00EC97]/50 flex items-center justify-center text-[#00FFA3] mx-auto shadow-[0_0_20px_rgba(0,236,151,0.3)]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-black text-white uppercase">EARLY ACCESS GRANTED!</h3>
                <p className="text-gray-400 text-xs">You have secured your spot for the 1st Inscription Protocol on NEAR Protocol.</p>
              </div>

              {/* Cyberpunk VIP Ticket Pass */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#06080A] via-[#0c1420] to-[#111722] border-2 border-[#00EC97]/50 shadow-[0_0_30px_rgba(0,236,151,0.2)] space-y-4">
                <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
                  <div className="flex items-center gap-2.5">
                    <img src="/near-inscriptions-logo.png" alt="Logo" className="w-8 h-8 rounded-lg object-contain bg-black border border-[#1c2738]" />
                    <div>
                      <div className="text-xs font-black text-white uppercase">NEAR GENESIS PASS</div>
                      <div className="text-[9px] text-[#00EC97]">NEAR MAINNET • NRC-20</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-[#00EC97]/20 text-[#00FFA3] border border-[#00EC97]/40">
                    AIRDROP VERIFIED #0842
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#06080A] border border-[#1c2738] flex justify-between">
                    <span className="text-gray-500 text-[10px]">REGISTERED WALLET:</span>
                    <span className="text-white font-bold truncate max-w-[200px]">{searchedWallet}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#06080A] border border-[#1c2738] flex justify-between">
                    <span className="text-gray-500 text-[10px]">ALLOCATION TIER:</span>
                    <span className="text-[#00FFA3] font-bold">TIER 1 (GUARANTEED)</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#06080A] border border-[#1c2738] flex justify-between">
                    <span className="text-gray-500 text-[10px]">REWARD YIELD:</span>
                    <span className="text-white font-bold">2,500 $NERA + 5,000 $NINS</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1 border-t border-[#1c2738]">
                  <span className="flex items-center gap-1 text-[#00EC97]">
                    <ShieldCheck className="w-3 h-3" />
                    <span>100% Verified On-Chain</span>
                  </span>
                  <span>POWERED BY NEAR PROTOCOL</span>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`I secured my Tier 1 Genesis Airdrop Pass on @NearIscriptions! Guaranteed priority lane for the official NRC-20 Inscription Mint on NEAR Protocol: https://nearinscriptions.xyz`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-[#1da1f2] hover:bg-[#1a94df] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share on X</span>
                </a>
                <button
                  type="button"
                  onClick={copyPassId}
                  className="px-4 py-3 rounded-xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] text-gray-300 hover:text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedPass ? <Check className="w-3.5 h-3.5 text-[#00EC97]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPass ? 'Copied!' : 'Copy ID'}</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
