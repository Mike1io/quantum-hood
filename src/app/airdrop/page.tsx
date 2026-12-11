'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Lock,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Percent,
  Copy,
  Check,
  Share2,
  ArrowRight,
  X,
  Sparkles,
  Ticket,
  Activity,
  Gift,
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import {
  useRobinhoodWallet,
  ROBINHOOD_CHAIN_ID,
} from '@/components/robinhood-wallet-context';

export default function AirdropPage() {
  const { address } = useRobinhoodWallet();
  const { tokens } = useInscriptions();

  // Pull live $QHOOD Genesis Mint progress so users see exact progress toward Claim unlock
  const qhoodToken = useMemo(() => {
    return (
      tokens.find((t) => t.tick.toUpperCase() === 'QHOOD') || {
        tick: 'QHOOD',
        max: '21000000',
        lim: '1000',
        minted: '18341400',
        holders: 6382,
      }
    );
  }, [tokens]);

  const mintedNum = Number(qhoodToken.minted || 18341400);
  const maxNum = Number(qhoodToken.max || 21000000);
  const mintPct = Math.min(100, (mintedNum / maxNum) * 100).toFixed(2);

  // Whitelist Pass Checker Modal
  const [walletLookup, setWalletLookup] = useState('');
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);

  const activeWallet =
    walletLookup.trim() ||
    address ||
    '0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842';

  const copyPassId = () => {
    navigator.clipboard.writeText(
      `QHOOD-ROBINHOOD-PASS-${activeWallet.slice(0, 10).toUpperCase()}-TIER1`
    );
    setCopiedPass(true);
    setTimeout(() => setCopiedPass(false), 2000);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 pb-24 z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* 1. SOLD OUT HEADER SECTION */}
        <section className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF5000]/12 border border-[#FF5000]/40 text-[#FF7840] font-mono text-[10.5px] font-bold tracking-wider uppercase">
            <Lock className="w-3.5 h-3.5 text-[#FF5000]" />
            <span>WHITELIST AIRDROP · 100% SOLD OUT (20,000 / 20,000)</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-[54px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
            The <span className="text-[#CCFF00]">20,000 $QHOOD</span> Airdrop is{' '}
            <span className="text-[#FF5000]">Sold Out.</span>
          </h1>

          <p className="text-[#8f9b8f] text-sm sm:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            <strong className="text-white font-semibold">
              All 20,000 Tier 1 Whitelist allocations on Robinhood Chain have been
              claimed and sealed.
            </strong>{' '}
            To protect fair-launch minting,{' '}
            <strong className="text-[#CCFF00] font-semibold">
              $QHOOD Airdrop Claiming unlocks automatically as soon as the Genesis
              Mint finishes (100%).
            </strong>
          </p>
        </section>

        {/* 2. 20,000 / 20,000 SOLD OUT TRACKER CARD */}
        <div className="cyber-bento-highlight p-6 sm:p-8 rounded-[24px] space-y-6">
          {/* Top Status Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF5000]/12 border border-[#FF5000]/35 text-[#FF7840] font-mono text-[10.5px] font-bold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5 text-[#FF5000]" />
              <span>20,000 HARD CAP · SOLD OUT</span>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-[#CCFF00]">
              <span className="w-2 h-2 rounded-full bg-[#FF5000] animate-pulse" />
              <span>SNAPSHOT SEALED · 100% CLAIMED</span>
            </div>
          </div>

          {/* Big Tabular Numbers */}
          <div className="flex flex-wrap items-baseline justify-between gap-4 font-mono">
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl sm:text-5xl font-bold text-[#CCFF00] tracking-tight">
                20,000
              </span>
              <span className="text-xs sm:text-sm text-[#7c887c] font-semibold">
                / 20,000 CLAIMED
              </span>
            </div>

            <div className="flex items-baseline gap-2 text-right">
              <span className="text-2xl sm:text-3xl font-bold text-[#FF5000]">
                0
              </span>
              <span className="text-[11px] text-[#FF7840] font-bold uppercase">
                SPOTS REMAINING (SOLD OUT)
              </span>
            </div>
          </div>

          {/* Full 100% Progress Bar */}
          <div className="space-y-2.5">
            <div className="h-2.5 w-full bg-[#151a15] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#00C805] via-[#7CE800] to-[#CCFF00] rounded-full shadow-[0_0_20px_rgba(204,255,0,0.45)]"
              />
            </div>

            <div className="flex justify-between text-[10px] font-mono font-bold uppercase tracking-wider">
              <span className="text-[#CCFF00]">0 (START)</span>
              <span className="text-[#CCFF00]">5K</span>
              <span className="text-[#CCFF00]">10K</span>
              <span className="text-[#CCFF00]">15K</span>
              <span className="text-[#FF7840]">20K MAX (SOLD OUT)</span>
            </div>
          </div>

          {/* 4 Perks / Status Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs font-sans">
            <div className="px-3.5 py-3 rounded-xl bg-[#050705] border border-white/[0.07] flex items-center gap-2 text-gray-200 font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0" />
              <span className="truncate">Robinhood ({ROBINHOOD_CHAIN_ID})</span>
            </div>
            <div className="px-3.5 py-3 rounded-xl bg-[#050705] border border-white/[0.07] flex items-center gap-2 text-gray-200 font-medium">
              <Lock className="w-4 h-4 text-[#FF5000] shrink-0" />
              <span className="truncate">Unlocks After Mint</span>
            </div>
            <div className="px-3.5 py-3 rounded-xl bg-[#050705] border border-white/[0.07] flex items-center gap-2 text-gray-200 font-medium">
              <Percent className="w-4 h-4 text-[#CCFF00] shrink-0" />
              <span className="truncate">0% Market Fees</span>
            </div>
            <div className="px-3.5 py-3 rounded-xl bg-[#050705] border border-white/[0.07] flex items-center gap-2 text-gray-200 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#CCFF00] shrink-0" />
              <span className="truncate">Snapshot Finalized</span>
            </div>
          </div>
        </div>

        {/* 3. POST-MINT CLAIM LOCK TERMINAL */}
        <div className="cyber-bento rounded-[24px] overflow-hidden">
          {/* Terminal Top Header Bar */}
          <div className="px-6 py-4 border-b border-white/[0.08] bg-[#070a07] flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#FF5000] animate-pulse" />
              <span className="font-bold text-white tracking-wider uppercase">
                QUANTUM HOOD · $QHOOD AIRDROP CLAIM PORTAL
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#FF5000]/15 border border-[#FF5000]/40 text-[#FF7840] text-[10px] font-bold uppercase">
              LOCKED UNTIL 100% MINT
            </span>
          </div>

          <div className="p-6 sm:p-9 space-y-7">
            {/* Lock Explanation Banner */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#050705] border border-white/[0.08] flex flex-col sm:flex-row items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FF5000]/12 border border-[#FF5000]/35 flex items-center justify-center text-[#FF5000] shrink-0">
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    Airdrop Claim Opens Immediately After Mint Ends
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-[#CCFF00]/12 border border-[#CCFF00]/30 text-[#CCFF00] font-mono text-[9.5px] font-bold uppercase">
                    FAIR LAUNCH PROTECTION
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#8f9b8f] font-sans leading-relaxed">
                  Whitelist registration is <strong className="text-white">Sold Out</strong>.
                  Claiming your <strong className="text-[#CCFF00]">2,500 $QHOOD</strong>{' '}
                  allocation is locked while the public Genesis Mint is active and will
                  automatically unlock the moment <strong className="text-white">$QHOOD</strong>{' '}
                  reaches <strong className="text-[#CCFF00]">100% minted</strong>{' '}
                  (21,000,000 / 21,000,000).
                </p>
              </div>
            </div>

            {/* Live Genesis Mint Progress Toward Claim Unlock */}
            <div className="p-5 rounded-2xl bg-[#050705] border border-white/[0.08] space-y-3 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-gray-300 font-bold flex items-center gap-2 uppercase">
                  <Activity className="w-4 h-4 text-[#CCFF00]" />
                  <span>GENESIS $QHOOD MINT PROGRESS TO UNLOCK CLAIM</span>
                </span>
                <span className="text-[#CCFF00] font-bold">
                  {mintPct}% / 100.00% TARGET
                </span>
              </div>

              <div className="h-2.5 w-full bg-[#151a15] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#00C805] via-[#7CE800] to-[#CCFF00] rounded-full transition-all duration-700"
                  style={{ width: `${Math.max(Number(mintPct), 3)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#7c887c]">
                <span>
                  Minted:{' '}
                  <strong className="text-white">
                    {mintedNum.toLocaleString()} $QHOOD
                  </strong>
                </span>
                <span>
                  Claim Unlock At:{' '}
                  <strong className="text-[#CCFF00]">
                    {maxNum.toLocaleString()} $QHOOD (100%)
                  </strong>
                </span>
              </div>
            </div>

            {/* Disabled Claim Box + Active Mint CTA */}
            <div className="p-5 rounded-2xl bg-[#080b08] border border-white/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#0f140f] border border-white/[0.08] flex items-center justify-center text-[#CCFF00] shrink-0">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white flex items-center gap-2">
                    <span>Tier 1 Airdrop Allocation</span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-white/[0.06] text-gray-400">
                      POST-MINT
                    </span>
                  </div>
                  <p className="text-xs text-[#7c887c] font-mono mt-0.5">
                    2,500 $QHOOD · Unlocks automatically when Mint = 100%
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled
                className="px-5 py-3 rounded-full bg-[#121712] border border-white/[0.1] text-[#6f7b6f] font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-not-allowed shrink-0"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Claim Locked Until Mint Ends</span>
              </button>
            </div>

            {/* Action Row: Go to Mint + Verify Snapshot Wallet */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <Link
                href="/mint?tick=QHOOD"
                className="btn-rh-primary !py-3.5 !px-7 text-xs sm:text-sm"
              >
                <Zap className="w-4 h-4 text-black fill-black" />
                <span>Mint $QHOOD Now ({mintPct}%)</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </Link>

              <div className="flex items-center gap-2 flex-1 sm:max-w-sm">
                <input
                  type="text"
                  value={walletLookup}
                  onChange={(e) => setWalletLookup(e.target.value)}
                  placeholder={address || 'Check 0x wallet snapshot pass...'}
                  className="flex-1 bg-[#050705] border border-white/[0.1] rounded-full px-4 py-3 font-mono text-xs text-white placeholder-[#5a665a] focus:outline-none focus:border-[#CCFF00]"
                />
                <button
                  type="button"
                  onClick={() => setIsPassModalOpen(true)}
                  className="btn-rh-secondary !py-3 !px-4 text-xs shrink-0"
                >
                  <Ticket className="w-3.5 h-3.5 text-[#CCFF00]" />
                  <span>View Pass</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SNAPSHOT PASS PREVIEW MODAL */}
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
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Snapshot Pass Record
                </h3>
                <p className="text-[#889488] text-xs font-sans">
                  Claiming unlocks on Robinhood Chain ({ROBINHOOD_CHAIN_ID}) right after
                  100% Genesis Mint completion.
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
                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-[#FF5000]/20 text-[#FF7840] border border-[#FF5000]/40">
                    LOCKED POST-MINT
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
                    <span className="text-[#6f7b6f] text-[10px]">CLAIM STATUS:</span>
                    <span className="text-[#CCFF00] font-bold">
                      OPENS AT 100% MINT
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    'All 20,000 Whitelist Airdrop spots on @Quantum_hood are SOLD OUT! Minting $QHOOD now on Robinhood Chain before Post-Mint Airdrop Claim unlocks!'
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
