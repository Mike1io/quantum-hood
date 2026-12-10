'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Zap,
  ShieldCheck,
  Percent,
  Copy,
  Check,
  Share2,
  ArrowRight,
  X,
  Wallet,
  Sparkles,
  Ticket,
  Cpu,
} from 'lucide-react';
import {
  useRobinhoodWallet,
  ROBINHOOD_CHAIN_ID,
} from '@/components/robinhood-wallet-context';

export default function AirdropPage() {
  const { isConnected, address, openInstallModal } = useRobinhoodWallet();

  const [claimedCount, setClaimedCount] = useState(14113);
  const maxCap = 20000;
  const remainingSpots = Math.max(0, maxCap - claimedCount);
  const pct = ((claimedCount / maxCap) * 100).toFixed(1);

  // Interactive 3-Step Whitelist Registration Terminal
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [walletInput, setWalletInput] = useState('');
  const [xHandle, setXHandle] = useState('');
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);

  const activeWallet =
    walletInput.trim() ||
    address ||
    '0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842';

  const handleStep1Continue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletInput.trim() && !address) {
      openInstallModal();
      return;
    }
    setStep(2);
  };

  const handleStep2Continue = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleClaimPass = () => {
    setClaimedCount((prev) => Math.min(maxCap, prev + 1));
    setIsPassModalOpen(true);
    confetti({
      particleCount: 120,
      spread: 85,
      origin: { y: 0.55 },
      colors: ['#CCFF00', '#00C805', '#FFFFFF'],
    });
  };

  const copyPassId = () => {
    navigator.clipboard.writeText(
      `QHOOD-ROBINHOOD-PASS-${activeWallet.slice(0, 10).toUpperCase()}-TIER1`
    );
    setCopiedPass(true);
    setTimeout(() => setCopiedPass(false), 2000);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 pb-20 z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* 1. HEADER SECTION (Matching quantumhood.site/airdrop) */}
        <section className="text-center space-y-4">
          <div className="hud-pill">
            <Cpu className="w-3.5 h-3.5 text-[#CCFF00]" />
            <span>WHITELIST AIRDROP · FIRST 20,000 WALLETS ONLY</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-[54px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
            Claim the <span className="text-[#CCFF00]">20,000 $QHOOD</span>{' '}
            Whitelist Airdrop
          </h1>

          <p className="text-[#8f9b8f] text-sm sm:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            <strong className="text-white font-semibold">
              Only the first 20,000 verified Robinhood Chain wallets qualify for
              Tier 1 Whitelist allocation.
            </strong>{' '}
            Complete the 3 quick verification steps below to mint your Quantum
            Whitelist Pass before the snapshot seals.
          </p>
        </section>

        {/* 2. 20K HARD CAP LIVE TRACKER CARD (WITH RAZOR LIME TOP EDGE) */}
        <div className="cyber-bento-highlight p-6 sm:p-8 rounded-[24px] space-y-6">
          {/* Top Status Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] font-mono text-[10.5px] font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 fill-[#CCFF00]" />
              <span>20,000 WALLET HARD CAP</span>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-[#00C805]">
              <span className="w-2 h-2 rounded-full bg-[#00C805] animate-pulse" />
              <span>LIVE SNAPSHOT · {pct}% CLAIMED</span>
            </div>
          </div>

          {/* Big Tabular Numbers */}
          <div className="flex flex-wrap items-baseline justify-between gap-4 font-mono">
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl sm:text-5xl font-bold text-[#CCFF00] tracking-tight">
                {claimedCount.toLocaleString()}
              </span>
              <span className="text-xs sm:text-sm text-[#7c887c] font-semibold">
                / 20,000 CLAIMED
              </span>
            </div>

            <div className="flex items-baseline gap-2 text-right">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                {remainingSpots.toLocaleString()}
              </span>
              <span className="text-[11px] text-[#7c887c] font-semibold uppercase">
                SPOTS REMAINING
              </span>
            </div>
          </div>

          {/* Sleek Slim Progress Bar (Green -> Volt Lime) */}
          <div className="space-y-2.5">
            <div className="h-2.5 w-full bg-[#151a15] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#00C805] via-[#7CE800] to-[#CCFF00] rounded-full shadow-[0_0_20px_rgba(204,255,0,0.45)]"
              />
            </div>

            <div className="flex justify-between text-[10px] font-mono font-bold uppercase tracking-wider">
              <span className="text-[#CCFF00]">0 (START)</span>
              <span className="text-[#CCFF00]">5K</span>
              <span className="text-[#CCFF00]">10K</span>
              <span className="text-[#6f7b6f]">15K</span>
              <span className="text-[#6f7b6f]">20K MAX (CAP)</span>
            </div>
          </div>

          {/* 4 Perks Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs font-sans">
            <div className="px-3.5 py-3 rounded-xl bg-[#050705] border border-white/[0.07] flex items-center gap-2 text-gray-200 font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0" />
              <span className="truncate">Robinhood Chain ({ROBINHOOD_CHAIN_ID})</span>
            </div>
            <div className="px-3.5 py-3 rounded-xl bg-[#050705] border border-white/[0.07] flex items-center gap-2 text-gray-200 font-medium">
              <Zap className="w-4 h-4 text-[#CCFF00] shrink-0" />
              <span className="truncate">Guaranteed Allocation</span>
            </div>
            <div className="px-3.5 py-3 rounded-xl bg-[#050705] border border-white/[0.07] flex items-center gap-2 text-gray-200 font-medium">
              <Percent className="w-4 h-4 text-[#CCFF00] shrink-0" />
              <span className="truncate">0% Lifetime Market Fee</span>
            </div>
            <div className="px-3.5 py-3 rounded-xl bg-[#050705] border border-white/[0.07] flex items-center gap-2 text-gray-200 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#CCFF00] shrink-0" />
              <span className="truncate">Anti-Sybil Verified</span>
            </div>
          </div>
        </div>

        {/* 3. INTERACTIVE 3-STEP WHITELIST REGISTRATION TERMINAL */}
        <div className="cyber-bento rounded-[24px] overflow-hidden">
          {/* Terminal Top Header Bar */}
          <div className="px-6 py-4 border-b border-white/[0.08] bg-[#070a07] flex items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#00C805] animate-pulse" />
              <span className="font-bold text-white tracking-wider uppercase">
                QUANTUM HOOD · WHITELIST REGISTRATION TERMINAL
              </span>
            </div>
            <span className="text-[#CCFF00] font-bold">STEP {step} / 3</span>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Step Progress Pills */}
            <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
              {[
                { id: 1, label: '01. Verify 0x Wallet' },
                { id: 2, label: '02. Follow @Quantum_hood' },
                { id: 3, label: '03. Mint Whitelist Pass' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id as 1 | 2 | 3)}
                  className={`py-2.5 px-3 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                    step === s.id
                      ? 'bg-[#CCFF00]/12 border-[#CCFF00]/50 text-[#CCFF00]'
                      : step > s.id
                      ? 'bg-[#00C805]/10 border-[#00C805]/30 text-[#00C805]'
                      : 'bg-[#050705] border-white/[0.07] text-[#6f7b6f]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {step === 1 && (
              <form onSubmit={handleStep1Continue} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-white block">
                    Robinhood Chain EVM Wallet Address (0x)
                  </label>
                  <p className="text-xs text-[#889488]">
                    Connect your Robinhood Wallet / MetaMask or paste your 0x address on
                    Chain ID {ROBINHOOD_CHAIN_ID} to check Tier 1 eligibility.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={walletInput || address || ''}
                    onChange={(e) => setWalletInput(e.target.value)}
                    placeholder="0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842"
                    className="flex-1 bg-[#050705] border border-white/[0.1] rounded-xl px-4 py-3 font-mono text-xs text-white placeholder-[#5a665a] focus:outline-none focus:border-[#CCFF00]"
                  />
                  {!isConnected && (
                    <button
                      type="button"
                      onClick={openInstallModal}
                      className="btn-rh-secondary !py-3 !px-5 text-xs shrink-0"
                    >
                      <Wallet className="w-3.5 h-3.5 text-[#CCFF00]" />
                      <span>Connect Wallet</span>
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-rh-primary w-full sm:w-auto !py-3.5 !px-8 text-xs"
                >
                  <span>Verify Eligibility & Continue</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleStep2Continue} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-white block">
                    Follow @Quantum_hood on X & Enter Your Handle
                  </label>
                  <p className="text-xs text-[#889488]">
                    Anti-Sybil verification locks your Tier 1 $QHOOD whitelist pass to your
                    social profile and Robinhood Chain wallet.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://x.com/Quantum_hood"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-rh-secondary !py-3 !px-5 text-xs shrink-0"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#CCFF00]" />
                    <span>Follow @Quantum_hood</span>
                  </a>
                  <input
                    type="text"
                    value={xHandle}
                    onChange={(e) => setXHandle(e.target.value)}
                    placeholder="@your_x_handle"
                    className="flex-1 bg-[#050705] border border-white/[0.1] rounded-xl px-4 py-3 font-mono text-xs text-white placeholder-[#5a665a] focus:outline-none focus:border-[#CCFF00]"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-rh-primary w-full sm:w-auto !py-3.5 !px-8 text-xs"
                >
                  <span>Confirm Verification</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              </form>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-[#00C805]/10 border border-[#00C805]/30 flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#00C805] shrink-0" />
                    <div className="font-mono text-xs">
                      <div className="text-white font-bold">
                        Wallet Eligible for Tier 1 Whitelist Pass
                      </div>
                      <div className="text-[#889488] text-[11px] truncate max-w-[260px] sm:max-w-md">
                        {activeWallet}
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#CCFF00] text-black font-mono text-[10px] font-black">
                    2,500 $QHOOD ALLOCATION
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleClaimPass}
                    className="btn-rh-primary !py-3.5 !px-8 text-xs"
                  >
                    <Ticket className="w-4 h-4 text-black" />
                    <span>Mint Quantum Whitelist Pass</span>
                  </button>

                  <Link
                    href="/mint?tick=QHOOD"
                    className="btn-rh-secondary !py-3.5 !px-6 text-xs"
                  >
                    <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                    <span>Go to Mint Terminal →</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GENESIS VIP PASS MODAL */}
      <AnimatePresence>
        {isPassModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <div
              className="absolute inset-0"
              onClick={() => setIsPassModalOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg p-6 sm:p-8 bg-[#0B0E0B] border border-white/[0.12] rounded-[24px] shadow-[0_24px_80px_rgba(0,0,0,0.95)] space-y-6 z-10 font-mono"
            >
              <button
                onClick={() => setIsPassModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 border border-white/[0.1] text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#CCFF00]/15 border border-[#CCFF00]/45 flex items-center justify-center text-[#CCFF00] mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Quantum Pass Verified!
                </h3>
                <p className="text-[#889488] text-xs font-sans">
                  Your Tier 1 Whitelist allocation is locked for Robinhood Chain (ID{' '}
                  {ROBINHOOD_CHAIN_ID}).
                </p>
              </div>

              <div className="cyber-bento-highlight p-5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/quantum-hood-logo.png"
                      alt="Quantum Hood"
                      className="w-9 h-9 rounded-full object-cover bg-black"
                    />
                    <div>
                      <div className="text-xs font-black text-white uppercase">
                        QUANTUM HOOD PASS
                      </div>
                      <div className="text-[9px] text-[#CCFF00]">
                        ROBINHOOD CHAIN ({ROBINHOOD_CHAIN_ID}) • QRC-20
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-[#CCFF00] text-black">
                    #{claimedCount}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#050705] border border-white/[0.07] flex justify-between">
                    <span className="text-[#6f7b6f] text-[10px]">WALLET:</span>
                    <span className="text-white font-bold truncate max-w-[220px]">
                      {activeWallet}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#050705] border border-white/[0.07] flex justify-between">
                    <span className="text-[#6f7b6f] text-[10px]">ALLOCATION:</span>
                    <span className="text-[#CCFF00] font-bold">
                      2,500 $QHOOD + 5,000 $HOODI
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    'I claimed my Tier 1 Whitelist Pass on @Quantum_hood — The First Quantum Inscription (QRC-20) on Robinhood Chain! https://quantumhood.xyz'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-rh-primary flex-1 !py-3 text-xs"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share on X</span>
                </a>
                <button
                  type="button"
                  onClick={copyPassId}
                  className="btn-rh-secondary !py-3 !px-4 text-xs"
                >
                  {copiedPass ? (
                    <Check className="w-3.5 h-3.5 text-[#CCFF00]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedPass ? 'Copied' : 'Copy ID'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
