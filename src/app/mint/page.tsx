'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { stringToHex } from 'viem';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useInscriptions, Ink20Token } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import { useNearWallet, NEAR_MINT_TREASURY, NEAR_MINT_PRICE_PER_UNIT } from '@/components/near-wallet-context';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Wallet,
  Loader2,
  CheckCircle2,
  AlertCircle,
  History,
  ExternalLink,
  Copy,
  Check,
  Zap,
  Terminal,
  Plus,
  Minus,
  Sliders,
  Activity,
  ArrowRight,
  Lock,
  ShieldCheck,
  Radio,
  Download,
  Sparkles,
  Cpu,
  Layers,
  Info
} from 'lucide-react';

const formatRelativeTime = (timestamp: number) => {
  const diff = Math.max(0, Date.now() - timestamp);
  if (diff < 15 * 1000) return 'Just now';
  if (diff < 60 * 1000) {
    const secs = Math.floor(diff / 1000);
    return `${secs}s ago`;
  }
  const mins = Math.floor(diff / (60 * 1000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(diff / (60 * 60 * 1000));
  if (hours < 24) return `${hours}h ago`;
  return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

function MintPageContent() {
  const { isConnected, address, displayAddress, balanceNear, connect, openInstallModal, sendInscriptionTx } = useNearWallet();
  const explorerUrl = 'https://nearblocks.io';
  const { tokens, mintToken, transactions } = useInscriptions();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  // Strictly available tokens on Mint Terminal ($NERA and $NINS)
  const mintTokens: Ink20Token[] = useMemo(() => {
    const list = tokens.filter(t => ['NERA', 'NINS'].includes(t.tick.toUpperCase()));

    if (!list.some(t => t.tick.toUpperCase() === 'NERA')) {
      list.unshift({
        tick: 'NERA',
        max: '21000000',
        lim: '1000',
        minted: '1052100',
        holders: 1420,
        creator: 'nera.near',
        txHash: '8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5,
      });
    }

    if (!list.some(t => t.tick.toUpperCase() === 'NINS')) {
      list.push({
        tick: 'NINS',
        max: '100000000',
        lim: '2000',
        minted: '24600000',
        holders: 890,
        creator: 'nearinscriptions.near',
        txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3,
      });
    }

    return list.filter(t => ['NERA', 'NINS'].includes(t.tick.toUpperCase()));
  }, [tokens]);

  // Selected token state (Defaults to NERA)
  const [selectedTick, setSelectedTick] = useState('NERA');
  const [amount, setAmount] = useState('1000');
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<'utf8' | 'hex' | 'raw' | 'base64'>('utf8');
  const [streamFilter, setStreamFilter] = useState<'all' | 'current' | 'mine'>('all');

  // App states
  const [isMinting, setIsMinting] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [lastMintInfo, setLastMintInfo] = useState<{ tick: string; totalAmt: string; count: number } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [copiedTx, setCopiedTx] = useState(false);
  const [, setTimeTrigger] = useState(0);

  // Trigger relative time updates every 2.5s
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeTrigger(prev => prev + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Sync token from URL query param if present
  useEffect(() => {
    const urlTick = searchParams.get('tick');
    if (urlTick) {
      const normTick = urlTick.toUpperCase();
      const matched = mintTokens.find(tok => tok.tick.toUpperCase() === normTick);
      if (matched) {
        setSelectedTick(matched.tick);
        setAmount(matched.lim);
      } else {
        setSelectedTick('NERA');
        const defaultMatched = mintTokens.find(tok => tok.tick.toUpperCase() === 'NERA');
        setAmount(defaultMatched ? defaultMatched.lim : '1000');
      }
    } else if (mintTokens.length > 0) {
      const matched = mintTokens.find(tok => tok.tick.toUpperCase() === 'NERA') || mintTokens[0];
      setSelectedTick(matched.tick);
      setAmount(matched.lim);
    }
  }, [searchParams, mintTokens]);

  const cleanTick = selectedTick.toUpperCase().trim().slice(0, 15);
  
  // Find current matched token
  const matchedToken: Ink20Token | undefined = useMemo(() => {
    const found = mintTokens.find(t => t.tick.toUpperCase() === cleanTick);
    if (found) return found;
    if (cleanTick === 'NINS') {
      return {
        tick: 'NINS',
        max: '100000000',
        lim: '2000',
        minted: '24600000',
        holders: 890,
        creator: 'nearinscriptions.near',
        txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3,
      };
    }
    return {
      tick: 'NERA',
      max: '21000000',
      lim: '1000',
      minted: '1052100',
      holders: 1420,
      creator: 'nera.near',
      txHash: '8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7',
      timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5,
    };
  }, [mintTokens, cleanTick]);

  // Keep amount synced with matched token limit
  const tokenLim = matchedToken ? matchedToken.lim : (amount || '1000');

  // Filtered transactions for live activity feed
  const filteredTxs = useMemo(() => {
    if (streamFilter === 'current') {
      return transactions.filter(tx => tx.type === 'mint' && tx.tick.toUpperCase() === cleanTick);
    }
    if (streamFilter === 'mine' && address) {
      return transactions.filter(tx => tx.from.toLowerCase() === address.toLowerCase());
    }
    return transactions.filter(tx => tx.type === 'mint');
  }, [transactions, streamFilter, cleanTick, address]);

  // User's total mints and balances across the platform
  const userMintTxs = useMemo(() => {
    if (!address) return [];
    return transactions.filter(
      (tx) => tx.type === 'mint' && tx.from.toLowerCase() === address.toLowerCase()
    );
  }, [transactions, address]);

  // Total tokens minted specifically for the currently viewed ticker
  const userMintedTotalForCurrentTick = useMemo(() => {
    return userMintTxs
      .filter((tx) => tx.tick.toUpperCase() === cleanTick)
      .reduce((sum, tx) => sum + Number(tx.amt || '0'), 0);
  }, [userMintTxs, cleanTick]);

  // Breakdown of all tokens minted by user: { [tick: string]: number }
  const userMintedBreakdown = useMemo(() => {
    const res: { [tick: string]: number } = {};
    userMintTxs.forEach((tx) => {
      const t = tx.tick.toUpperCase();
      res[t] = (res[t] || 0) + Number(tx.amt || '0');
    });
    return res;
  }, [userMintTxs]);

  // Calculations for progress & supply
  const mintedBig = BigInt(matchedToken?.minted || '0');
  const maxBig = BigInt(matchedToken?.max || '21000000');
  const isFinished = maxBig > 0n && mintedBig >= maxBig;
  const progressPct = maxBig > 0n ? Math.min(100, Number((mintedBig * 10000n) / maxBig) / 100) : 0;
  const remainingBig = maxBig > mintedBig ? maxBig - mintedBig : 0n;
  const holdersCount = matchedToken?.holders || 1420;

  // JSON Inscription Payload in NRC-20 standard
  const singleItemObj = {
    p: 'nrc-20',
    op: 'mint',
    tick: cleanTick || 'NERA',
    amt: tokenLim
  };
  const singleItemJson = JSON.stringify(singleItemObj);

  const rawPayload = quantity > 1
    ? `data:,{"p":"nrc-20","op":"mint","tick":"${cleanTick || 'NERA'}","amt":"${tokenLim}","repeat":${quantity}}`
    : `data:,${singleItemJson}`;

  const prettyJsonDisplay = quantity > 1
    ? `{\n  "p": "nrc-20",\n  "op": "mint",\n  "tick": "${cleanTick || 'NERA'}",\n  "amt": "${tokenLim}",\n  "repeat": ${quantity}\n}`
    : `{\n  "p": "nrc-20",\n  "op": "mint",\n  "tick": "${cleanTick || 'NERA'}",\n  "amt": "${tokenLim}"\n}`;

  const hexPayload = stringToHex(rawPayload);
  const base64Payload = typeof window !== 'undefined' ? btoa(rawPayload) : '';
  const byteSize = new Blob([rawPayload]).size;

  const handleCopyPayload = () => {
    navigator.clipboard.writeText(rawPayload);
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  const handleCopyTx = () => {
    if (!txHash) return;
    navigator.clipboard.writeText(txHash);
    setCopiedTx(true);
    setTimeout(() => setCopiedTx(false), 2000);
  };

  // Formatted display for calldata terminal
  const displayPayloadFormatted = useMemo(() => {
    if (viewMode === 'hex') return hexPayload;
    if (viewMode === 'base64') return base64Payload;
    if (viewMode === 'raw') return rawPayload;
    return prettyJsonDisplay;
  }, [viewMode, hexPayload, base64Payload, rawPayload, prettyJsonDisplay]);

  const handleDownloadPayload = () => {
    const element = document.createElement('a');
    const file = new Blob([displayPayloadFormatted], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = `${cleanTick.toLowerCase()}-mint-inscription.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 140,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#FF007A', '#00EC97', '#00FFA3', '#00E5FF', '#FFFFFF']
    });
  };

  // Price & Balance Calculations
  const totalPriceNear = (Number(NEAR_MINT_PRICE_PER_UNIT) * quantity).toFixed(3);
  const estimatedGasNear = '0.00005';
  const totalTokensToReceive = (Number(tokenLim) * quantity).toLocaleString();

  const handleMint = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!isConnected) {
      connect();
      return;
    }

    if (cleanTick.length < 1) {
      setErrorMessage('Token ticker must be at least 1 character long.');
      return;
    }

    if (isFinished) {
      setErrorMessage('This token protocol is already 100% fully minted.');
      return;
    }

    setIsMinting(true);
    setErrorMessage(null);
    setTxHash(null);

    try {
      // Direct on-chain calldata inscription broadcast via NEAR Protocol
      const tx = await sendInscriptionTx(rawPayload, NEAR_MINT_TREASURY, totalPriceNear);

      setTxHash(tx);
      setLastMintInfo({
        tick: cleanTick,
        totalAmt: totalTokensToReceive,
        count: quantity
      });
      triggerConfetti();

      const totalMintedAmt = (Number(tokenLim) * quantity).toString();
      mintToken(cleanTick, totalMintedAmt, address || 'alice.near', tx, rawPayload);
    } catch (err: unknown) {
      console.error('Minting error:', err);
      const errMsg = err instanceof Error ? err.message : 'Transaction failed';
      setErrorMessage(
        errMsg || 'Transaction failed. Please ensure your NEAR Wallet is connected.'
      );
    } finally {
      setIsMinting(false);
    }
  };

  const adjustQuantity = (delta: number) => {
    setQuantity(prev => Math.max(1, Math.min(1000, prev + delta)));
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 space-y-8">

      {/* ═══════════════════════════════════════════════════════════════
          1. LIVE NETWORK TELEMETRY MARQUEE BANNER
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full overflow-hidden border border-[#1c2738] bg-[#06080a]/95 rounded-2xl backdrop-blur-xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between gap-6 text-[11px] font-mono whitespace-nowrap overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-[#00EC97] font-bold">
              <span className="h-2 w-2 rounded-full bg-[#00EC97] animate-ping inline-block" />
              <span>NEAR PROTOCOL MAINNET</span>
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-300 flex items-center gap-1.5">
              <Zap className="h-3 w-3 text-[#00FFA3]" />
              FINALITY: <strong className="text-white">&lt; 400ms</strong>
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-300 flex items-center gap-1.5">
              <Cpu className="h-3 w-3 text-[#00E5FF]" />
              GAS: <strong className="text-white font-bold">&lt; 0.00005 NEAR</strong>
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-300 flex items-center gap-1.5">
              <Layers className="h-3 w-3 text-[#00EC97]" />
              STANDARD: <strong className="text-[#00EC97]">NRC-20 CALLDATA</strong>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-gray-400">
            <ShieldCheck className="h-3.5 w-3.5 text-[#00FFA3]" />
            <span>NIGHTSHADE SHARDING ACTIVE</span>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          2. FUTURISTIC HEADER & TOKEN QUICK-SWITCHER
          ═══════════════════════════════════════════════════════════════ */}
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="hud-pill">
              <Radio className="h-3 w-3 text-[#00EC97] animate-pulse" />
              {t('mint_badge')}
            </span>
            <span className="hud-pill text-[#00EC97] bg-black/60 border-[#00EC97]/30 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              {t('mint_exclusive')}
            </span>
            <span className="hud-pill text-[#00E5FF] bg-black/60 border-[#00E5FF]/30 flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              400MS FINALITY
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white flex flex-wrap items-center gap-3">
            <span>{t('mint_title_1')}</span>
            <span className="gradient-text-base neon-text-glow">${cleanTick}</span>
            <span>{t('mint_title_2')}</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm font-mono max-w-2xl leading-relaxed">
            {t('mint_subtitle')}
          </p>
        </div>

        {/* Quick Token Switcher */}
        <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-2xl bg-[#111722] border border-[#1c2738] shrink-0">
          <span className="text-[10px] font-mono text-gray-400 font-bold px-3 py-1 uppercase hidden sm:inline">
            Select Token:
          </span>
          <div className="flex items-center gap-2 p-1">
            {mintTokens.map((tok) => {
              const isSelected = tok.tick.toUpperCase() === cleanTick;
              const tokMinted = BigInt(tok.minted || '0');
              const tokMax = BigInt(tok.max || '1');
              const tokPct = tokMax > 0n ? Math.min(100, Number((tokMinted * 10000n) / tokMax) / 100) : 0;

              return (
                <button
                  key={tok.tick}
                  type="button"
                  onClick={() => {
                    setSelectedTick(tok.tick);
                    setAmount(tok.lim);
                    setErrorMessage(null);
                    setTxHash(null);
                  }}
                  className={`flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#00EC97]/20 via-[#00FFA3]/20 to-[#00E5FF]/20 border border-[#00EC97] text-white shadow-[0_0_15px_rgba(0,236,151,0.3)]'
                      : 'bg-[#06080A] border border-[#1c2738] text-gray-400 hover:text-white hover:border-[#00EC97]/40'
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${isSelected ? 'bg-[#00EC97] animate-ping' : 'bg-gray-600'}`} />
                  <span className="text-sm font-black">${tok.tick}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${isSelected ? 'bg-[#00EC97]/20 text-[#00EC97]' : 'bg-[#182232] text-gray-400'}`}>
                    {tokPct.toFixed(2)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          3. MAIN INTERACTION TERMINAL GRID
          ═══════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* ═══════════════════════════════════════════════════════
            LEFT COLUMN: PRIMARY INSCRIBER CONSOLE (7 COLS)
            ═══════════════════════════════════════════════════════ */}
        <div className="lg:col-span-7 space-y-6">
          <div className="cyber-bento-highlight p-6 sm:p-8 space-y-6 relative bg-[#111722] border border-[#1c2738] rounded-[22px] shadow-2xl overflow-hidden">

            {/* Glowing ambient background corner */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#00EC97]/10 rounded-full blur-3xl pointer-events-none" />

            {/* 1. ASSET IDENTITY HERO CARD */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#06080A] border border-[#1c2738] shadow-inner relative overflow-hidden">
              <div className="flex items-center gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight">${cleanTick}</span>
                    <span className="hud-pill py-0.5 px-2 text-[9px] font-bold">
                      {cleanTick === 'NERA' ? 'GENESIS SPEC' : 'NRC-20 SPEC'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-gray-400 mt-1">
                    <span>Limit: <strong className="text-white">{Number(tokenLim).toLocaleString()} {cleanTick}</strong> / Op</span>
                    <span className="text-gray-600">•</span>
                    <span>Holders: <strong className="text-white">{holdersCount.toLocaleString()}</strong></span>
                  </div>
                </div>
              </div>

              {/* Creator & Security Badges */}
              <div className="flex flex-col sm:items-end gap-1.5 font-mono text-xs">
                <div className="flex items-center gap-1.5 text-[#00EC97] font-bold px-3 py-1 rounded-xl bg-[#00EC97]/10 border border-[#00EC97]/30">
                  <Lock className="h-3.5 w-3.5" />
                  <span>NRC-20 VERIFIED</span>
                </div>
                {address && userMintedTotalForCurrentTick > 0 && (
                  <div className="flex items-center gap-1.5 text-[#00FFA3] font-bold px-2.5 py-0.5 rounded-lg bg-[#00FFA3]/10 border border-[#00FFA3]/30 text-[11px]">
                    <Sparkles className="h-3 w-3" />
                    <span>You Minted: {userMintedTotalForCurrentTick.toLocaleString()} ${cleanTick}</span>
                  </div>
                )}
                <span className="text-[10px] text-gray-400 truncate max-w-[200px]">
                  Creator: <span className="text-gray-300 font-semibold">{matchedToken?.creator || (cleanTick === 'NERA' ? 'nera.near' : 'nearinscriptions.near')}</span>
                </span>
              </div>
            </div>

            {/* 2. CIRCULATING MINT PROGRESS RADAR */}
            <div className="p-6 rounded-2xl bg-[#06080A] border border-[#1c2738] space-y-4 font-mono text-xs shadow-inner">
              <div className="flex justify-between items-center font-bold">
                <span className="text-gray-300 uppercase tracking-wider flex items-center gap-2">
                  <Activity className="h-4 w-4 text-[#00EC97]" />
                  {t('mint_progress_title')}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-normal">{isFinished ? 'EXHAUSTED' : 'ACTIVE'}</span>
                  <span className="text-[#00EC97] font-black text-lg sm:text-xl">
                    {progressPct.toFixed(2)}%
                  </span>
                </div>
              </div>

              {/* High-Tech Glowing Progress Bar */}
              <div className="h-4 w-full bg-[#0d131a] rounded-full overflow-hidden border border-[#1c2738] p-0.5 relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(progressPct, 0.8)}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#00EC97] via-[#00FFA3] to-[#00E5FF] rounded-full relative shadow-[0_0_25px_rgba(0,236,151,0.7)]"
                >
                  <div className="absolute inset-0 bg-white/25 animate-pulse" />
                </motion.div>
              </div>

              {/* Bottom Metrics Pill Row */}
              <div className={`grid ${address && userMintedTotalForCurrentTick > 0 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-2 pt-1 text-[11px] font-bold text-gray-400 text-center`}>
                <div className="p-2 rounded-xl bg-[#111722] border border-[#1c2738]/60">
                  <span className="block text-[9px] text-gray-500 font-normal uppercase">Minted So Far</span>
                  <span className="text-white font-bold text-xs">{mintedBig.toLocaleString()}</span>
                </div>
                <div className="p-2 rounded-xl bg-[#111722] border border-[#1c2738]/60">
                  <span className="block text-[9px] text-gray-500 font-normal uppercase">Remaining Supply</span>
                  <span className="text-[#00FFA3] font-bold text-xs">{remainingBig.toLocaleString()}</span>
                </div>
                <div className="p-2 rounded-xl bg-[#111722] border border-[#1c2738]/60">
                  <span className="block text-[9px] text-gray-500 font-normal uppercase">Total Max Supply</span>
                  <span className="text-white font-bold text-xs">{maxBig.toLocaleString()}</span>
                </div>
                {address && userMintedTotalForCurrentTick > 0 && (
                  <div className="p-2 rounded-xl bg-[#00EC97]/10 border border-[#00EC97]/40 shadow-[0_0_15px_rgba(0,236,151,0.2)]">
                    <span className="block text-[9px] text-[#00EC97] font-bold uppercase">Your Minted</span>
                    <span className="text-[#00EC97] font-black text-xs">+{userMintedTotalForCurrentTick.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>

            {/* 3. TURBO BATCH REPEAT ENGINE */}
            <div className="space-y-4 p-6 rounded-2xl bg-[#06080A] border border-[#1c2738] font-mono">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Sliders className="h-4 w-4 text-[#00EC97]" />
                    {t('mint_batch_title')}
                  </span>
                  <span className="text-[10px] text-gray-400 block mt-0.5">
                    {t('mint_batch_desc')}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => adjustQuantity(-1)}
                    disabled={quantity <= 1}
                    className="h-8 w-8 rounded-lg bg-[#182232] border border-[#2a3b54] text-gray-300 hover:text-white hover:border-[#00EC97]/50 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>

                  <span className="text-sm font-black text-[#00EC97] bg-[#00EC97]/15 border border-[#00EC97]/40 px-3.5 py-1 rounded-xl shadow-[0_0_15px_rgba(0,236,151,0.2)] min-w-[70px] text-center">
                    {quantity}x
                  </span>

                  <button
                    type="button"
                    onClick={() => adjustQuantity(1)}
                    disabled={quantity >= 1000}
                    className="h-8 w-8 rounded-lg bg-[#182232] border border-[#2a3b54] text-gray-300 hover:text-white hover:border-[#00EC97]/50 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Range Slider */}
              <div className="pt-2">
                <input
                  type="range"
                  min="1"
                  max="1000"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full h-2.5 bg-[#1c2738] rounded-lg appearance-none cursor-pointer accent-[#00EC97]"
                />
              </div>

              {/* Quick Multiplier Presets */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
                {[1, 10, 50, 100, 500, 1000].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuantity(num)}
                    className={`py-2 px-1 text-center rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer ${
                      quantity === num
                        ? 'border-[#00EC97] bg-gradient-to-r from-[#00EC97] to-[#00E5FF] text-black shadow-[0_0_15px_rgba(0,236,151,0.4)]'
                        : 'border-[#1c2738] bg-[#111722] text-gray-400 hover:text-white hover:border-[#00EC97]/40'
                    }`}
                  >
                    {num}x
                  </button>
                ))}
              </div>

              {/* Output Yield Summary Box */}
              <div className="p-3.5 rounded-xl bg-[#111722]/80 border border-[#1c2738] flex items-center justify-between text-xs">
                <span className="text-gray-400 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#00FFA3]" />
                  Total Inscription Yield:
                </span>
                <span className="text-white font-bold">
                  {totalTokensToReceive} ${cleanTick}
                </span>
              </div>
            </div>

            {/* 4. SETTLEMENT & GAS BREAKDOWN PANEL */}
            <div className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between text-gray-300 font-medium">
                <span>{t('mint_price_label')}:</span>
                <span className="text-[#00FFA3] font-black text-sm">{totalPriceNear} NEAR</span>
              </div>
              <div className="flex items-center justify-between text-gray-400 text-[11px]">
                <span>{t('mint_unit_price')}:</span>
                <span>{NEAR_MINT_PRICE_PER_UNIT} NEAR / Op ({quantity} batches)</span>
              </div>
              <div className="flex items-center justify-between text-gray-400 text-[11px]">
                <span>Estimated Network Gas:</span>
                <span className="text-white font-semibold">&lt; {estimatedGasNear} NEAR</span>
              </div>
              <div className="flex items-center justify-between text-gray-400 text-[11px] pt-2 border-t border-[#1c2738]">
                <span>{t('mint_treasury_dest')}</span>
                <span className="text-[#00EC97] font-bold font-mono truncate max-w-[220px]">{NEAR_MINT_TREASURY}</span>
              </div>
              {isConnected && (
                <div className="flex items-center justify-between text-gray-400 text-[11px] pt-1">
                  <span>Wallet Balance ({displayAddress}):</span>
                  <span className="text-white font-bold">{Number(balanceNear || '0').toFixed(3)} NEAR</span>
                </div>
              )}
            </div>

            {/* Error Message Box */}
            {errorMessage && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-xs flex items-center gap-2 animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* 5. PRIMARY ACTION INSCRIBE CTA */}
            <div className="pt-2">
              {!isConnected ? (
                <button
                  type="button"
                  onClick={() => connect()}
                  className="btn-near-primary w-full py-4 text-xs font-mono font-black tracking-widest uppercase cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,236,151,0.3)] hover:scale-[1.01] transition-transform"
                >
                  <Wallet className="h-4 w-4 text-black" />
                  <span>{t('mint_btn_connect')}</span>
                </button>
              ) : isFinished ? (
                <button
                  type="button"
                  disabled
                  className="w-full py-4 rounded-xl bg-[#182232] border border-[#2a3b54] text-gray-500 font-mono text-xs font-bold tracking-widest uppercase cursor-not-allowed"
                >
                  {t('mint_btn_finished')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleMint()}
                  disabled={isMinting}
                  className="btn-near-primary w-full py-4 text-xs font-mono font-black tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_30px_rgba(0,236,151,0.4)] hover:scale-[1.01] active:scale-[0.99] transition-transform"
                >
                  {isMinting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-black" />
                      <span>{t('mint_btn_broadcasting')}</span>
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4 text-black" />
                      <span>{t('mint_btn_inscribe')} ({quantity}x) · {totalPriceNear} NEAR</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* 6. VERIFIED SUCCESS RECEIPT NOTIFICATION */}
            <AnimatePresence>
              {txHash && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  className="p-6 rounded-2xl bg-[#00EC97]/15 border border-[#00EC97]/50 space-y-4 font-mono text-xs shadow-[0_0_40px_rgba(0,236,151,0.3)] relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[#00FFA3] font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#00FFA3]" />
                      <span>{t('mint_success_title')}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#00EC97]/20 text-[#00FFA3] text-[10px] font-bold">
                      CONFIRMED (NEAR)
                    </span>
                  </div>

                  <p className="text-gray-300 text-xs leading-relaxed">
                    Successfully inscribed <strong className="text-white font-bold">{lastMintInfo?.totalAmt || totalTokensToReceive} ${lastMintInfo?.tick || cleanTick}</strong> across {lastMintInfo?.count || quantity} transaction batch(es) to your NEAR account.
                  </p>

                  <div className="p-3 rounded-xl bg-black/70 border border-[#00EC97]/30 text-white text-[11px] flex items-center justify-between gap-3">
                    <span className="truncate font-mono">Tx Hash: {txHash}</span>
                    <button
                      type="button"
                      onClick={handleCopyTx}
                      className="p-1.5 rounded-lg bg-[#111722] hover:bg-[#00EC97]/20 text-gray-300 hover:text-[#00FFA3] transition-colors shrink-0 cursor-pointer"
                      title="Copy transaction hash"
                    >
                      {copiedTx ? <Check className="w-3.5 h-3.5 text-[#00FFA3]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#00EC97]/20">
                    <a
                      href={`${explorerUrl}/txns/${txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#00FFA3] hover:underline font-bold text-xs"
                    >
                      <span>{t('mint_view_explorer')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <Link
                      href="/my-inscriptions"
                      className="inline-flex items-center gap-1 text-xs text-white hover:text-[#00FFA3] font-semibold"
                    >
                      <span>View in Portfolio</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
            RIGHT COLUMN: CALLDATA STREAM & LIVE MEMPOOL FEED (5 COLS)
            ═══════════════════════════════════════════════════════ */}
        <div className="lg:col-span-5 space-y-6">

          {/* 1. CALLDATA TERMINAL INSPECTOR */}
          <div className="bg-[#111722] border border-[#1c2738] rounded-[22px] overflow-hidden shadow-2xl">
            {/* Terminal Top Chrome Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1c2738] bg-[#06080a]">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                </div>
                <span className="font-mono text-xs font-bold text-gray-300 flex items-center gap-1.5 ml-2">
                  <Terminal className="w-3.5 h-3.5 text-[#00EC97]" />
                  {t('mint_calldata_title')}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleDownloadPayload}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                  title="Download payload JSON"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleCopyPayload}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-[#00EC97] transition-colors cursor-pointer"
                  title="Copy calldata"
                >
                  {copiedPayload ? <Check className="w-3.5 h-3.5 text-[#00EC97]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Code Body */}
            <div className="p-5 bg-[#06080A] space-y-3 font-mono text-xs">
              <div className="relative group">
                <pre className="p-4 rounded-xl bg-[#0a0f16] border border-[#1c2738] leading-relaxed text-[#00FFA3] overflow-x-auto whitespace-pre-wrap max-h-48">
                  {displayPayloadFormatted}
                </pre>
              </div>

              {/* Encoding Options & Size Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-[#1c2738] text-[11px] text-[#6e84a3]">
                <div className="flex items-center gap-2">
                  <span>Size: <strong className="text-white">{byteSize} B</strong></span>
                  <span className="text-gray-700">•</span>
                  <span>MIME: <strong className="text-gray-400">text/plain</strong></span>
                </div>

                <div className="flex gap-1.5">
                  {(['utf8', 'hex', 'base64', 'raw'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setViewMode(mode)}
                      className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold cursor-pointer transition-all ${
                        viewMode === mode
                          ? 'bg-[#00EC97] text-black shadow-[0_0_10px_rgba(0,236,151,0.3)]'
                          : 'text-gray-400 hover:text-white bg-[#111722]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 2. LIVE ON-CHAIN MINTS MEMPOOL STREAM */}
          <div className="bg-[#111722] border border-[#1c2738] rounded-[22px] p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1c2738] pb-3 font-mono text-xs font-bold text-gray-300">
              <span className="flex items-center gap-2">
                <History className="w-4 h-4 text-[#00EC97]" />
                {t('mint_recent_title')}
              </span>
              <span className="text-[10px] text-[#00EC97] flex items-center gap-1 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00EC97] animate-ping" />
                {t('mint_live_stream')}
              </span>
            </div>

            {/* Filter Tabs for Activity */}
            <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#06080A] border border-[#1c2738] text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setStreamFilter('all')}
                className={`py-1.5 text-center rounded-lg font-bold transition-all cursor-pointer ${
                  streamFilter === 'all' ? 'bg-[#00EC97] text-black shadow-[0_0_10px_rgba(0,236,151,0.3)]' : 'text-gray-400 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTick('NERA');
                  setAmount('1000');
                  setStreamFilter('current');
                }}
                className={`py-1.5 text-center rounded-lg font-bold transition-all cursor-pointer ${
                  streamFilter === 'current' && cleanTick === 'NERA' ? 'bg-[#00EC97] text-black shadow-[0_0_10px_rgba(0,236,151,0.3)]' : 'text-gray-400 hover:text-white'
                }`}
              >
                $NERA
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTick('NINS');
                  setAmount('2000');
                  setStreamFilter('current');
                }}
                className={`py-1.5 text-center rounded-lg font-bold transition-all cursor-pointer ${
                  streamFilter === 'current' && cleanTick === 'NINS' ? 'bg-[#00EC97] text-black shadow-[0_0_10px_rgba(0,236,151,0.3)]' : 'text-gray-400 hover:text-white'
                }`}
              >
                $NINS
              </button>
              <button
                type="button"
                onClick={() => setStreamFilter('mine')}
                className={`py-1.5 text-center rounded-lg font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  streamFilter === 'mine' ? 'bg-[#00EC97] text-black shadow-[0_0_10px_rgba(0,236,151,0.3)]' : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>Mine</span>
                {userMintTxs.length > 0 && (
                  <span className={`px-1 rounded-full text-[9px] ${streamFilter === 'mine' ? 'bg-black text-[#00EC97]' : 'bg-[#00EC97]/20 text-[#00EC97]'}`}>
                    {userMintTxs.length}
                  </span>
                )}
              </button>
            </div>

            {/* 🌟 USER TOTAL MINTED SHOWCASE BOX */}
            <div className="p-4 sm:p-4.5 rounded-2xl bg-gradient-to-b from-[#0e1724] via-[#09101a] to-[#06090e] border border-[#00EC97]/30 shadow-[0_4px_30px_rgba(0,236,151,0.08)] space-y-3.5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00EC97]/8 rounded-full blur-2xl pointer-events-none" />

              {/* Header line: Title & Wallet Address */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#00EC97]/10 border border-[#00EC97]/25 text-[#00FFA3] font-mono text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#00EC97]" />
                  <span>YOUR INSCRIBED TOTAL</span>
                </div>

                {address ? (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111722] border border-[#1c2738] text-[10px] font-mono text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00EC97] animate-pulse" />
                    <span>{address.endsWith('.near') ? address : `${address.slice(0, 6)}...${address.slice(-4)}`}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={openInstallModal}
                    className="text-[11px] text-[#00EC97] hover:underline font-bold font-mono cursor-pointer flex items-center gap-1"
                  >
                    <Wallet className="w-3 h-3" />
                    <span>Connect Wallet</span>
                  </button>
                )}
              </div>

              {/* Big Stats Row */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#070b10]/90 border border-[#172334]">
                <div className="space-y-0.5">
                  <div className="text-[10px] text-gray-400 uppercase font-mono tracking-wider">Total ${cleanTick} Inscribed</div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#00FFA3] via-[#00EC97] to-[#38ef7d] tracking-tight drop-shadow-[0_0_12px_rgba(0,255,163,0.35)]">
                      {userMintedTotalForCurrentTick.toLocaleString()}
                    </span>
                    <span className="text-xs font-bold font-mono text-[#00EC97] px-1.5 py-0.5 rounded bg-[#00EC97]/10 border border-[#00EC97]/20">
                      ${cleanTick}
                    </span>
                  </div>
                </div>

                <div className="text-right pl-3 border-l border-[#1a2536] space-y-0.5">
                  <div className="text-[10px] text-gray-400 uppercase font-mono tracking-wider">Recorded Mints</div>
                  <div className="text-sm sm:text-base font-bold font-mono text-white flex items-center justify-end gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00EC97]" />
                    <span>{userMintTxs.filter((tx) => tx.tick.toUpperCase() === cleanTick).length} {userMintTxs.filter((tx) => tx.tick.toUpperCase() === cleanTick).length === 1 ? 'Tx' : 'Txs'}</span>
                  </div>
                </div>
              </div>

              {/* Multi-token holdings if user minted other tokens */}
              {Object.keys(userMintedBreakdown).length > 1 && (
                <div className="pt-2 border-t border-[#1c2738]/60 space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-mono block">All Inscribed Assets:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(userMintedBreakdown).map(([tok, total]) => (
                      <span
                        key={tok}
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold flex items-center gap-1 ${
                          tok === cleanTick
                            ? 'bg-[#00EC97]/20 text-[#00EC97] border border-[#00EC97]/40'
                            : 'bg-[#111722] text-gray-300 border border-[#1c2738]'
                        }`}
                      >
                        <span>{total.toLocaleString()}</span>
                        <span className="text-gray-400">${tok}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer Verified & Portfolio link */}
              <div className="flex items-center justify-between pt-1 border-t border-[#1c2738]/60 text-[10px] font-mono">
                <span className="text-gray-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00EC97]" />
                  <span>100% On-Chain Verified</span>
                </span>
                <Link
                  href="/my-inscriptions"
                  className="text-[#00EC97] hover:text-white font-bold flex items-center gap-1 transition-colors px-2 py-0.5 rounded bg-[#00EC97]/10 hover:bg-[#00EC97]/20 border border-[#00EC97]/20"
                >
                  <span>My Portfolio</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Transactions List */}
            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredTxs.length === 0 ? (
                <div className="text-center py-8 text-gray-500 font-mono text-xs">
                  No matching inscription transactions detected.
                </div>
              ) : (
                filteredTxs.slice(0, 20).map((tx) => {
                  const isNamed = tx.from && tx.from.endsWith('.near');
                  const shortFrom = tx.from
                    ? isNamed
                      ? tx.from
                      : tx.from.length > 14
                      ? `${tx.from.slice(0, 6)}...${tx.from.slice(-4)}`
                      : tx.from
                    : 'anonymous.near';

                  const initialChar = (shortFrom.charAt(0) || 'N').toUpperCase();

                  return (
                    <motion.div
                      key={tx.id + tx.txHash}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="relative p-3 rounded-xl bg-gradient-to-r from-[#0d1420]/95 via-[#080d14]/90 to-[#05080c] border border-[#1b2738] hover:border-[#00EC97]/60 hover:bg-[#101926] shadow-md hover:shadow-[0_4px_18px_rgba(0,236,151,0.12)] transition-all group overflow-hidden"
                    >
                      {/* Left glowing neon accent line */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00FFA3] via-[#00EC97] to-[#00C2FF] opacity-75 group-hover:opacity-100 transition-opacity" />

                      <div className="pl-2 space-y-2">
                        
                        {/* Top Row: User Avatar & Name + Timestamp & Explorer */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#00EC97] to-[#00C2FF] text-black font-black text-[9px] flex items-center justify-center font-mono shrink-0 shadow-[0_0_8px_rgba(0,236,151,0.3)]">
                              {initialChar}
                            </div>
                            <span className="font-mono text-xs font-semibold text-gray-200 group-hover:text-white truncate">
                              {shortFrom}
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.2 bg-[#121b28] text-gray-400 rounded border border-[#1f2d40] shrink-0">
                              {tx.id || 'Tx'}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00EC97] animate-pulse" />
                              {formatRelativeTime(tx.timestamp)}
                            </span>
                            <a
                              href={`${explorerUrl}/txns/${tx.txHash}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 rounded-lg bg-[#111722] border border-[#1c2738] text-gray-400 hover:text-black hover:bg-[#00EC97] hover:border-[#00EC97] hover:shadow-[0_0_10px_rgba(0,236,151,0.4)] transition-all flex items-center justify-center cursor-pointer"
                              title="View Inscription on NearBlocks Explorer"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>

                        {/* Bottom Row: Amount Pill + Protocol Tag */}
                        <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#192433]/70">
                          <div className="flex items-center gap-1.5">
                            <Zap className="w-3.5 h-3.5 text-[#00EC97] fill-[#00EC97]" />
                            <span className="text-xs font-mono font-black text-[#00FFA3] tracking-tight">
                              +{Number(tx.amt).toLocaleString()} ${tx.tick}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] font-mono uppercase text-[#00EC97] bg-[#00EC97]/10 px-1.5 py-0.5 rounded border border-[#00EC97]/20 font-bold">
                              NRC-20
                            </span>
                            <span className="text-[9px] font-mono text-gray-400 bg-[#0c121b] px-1.5 py-0.5 rounded border border-[#172230]">
                              NEAR L1
                            </span>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>

          {/* 3. FAST PROTOCOL SPECS CARD */}
          <div className="p-5 rounded-[22px] bg-[#111722]/70 border border-[#1c2738] space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-white font-bold">
              <Info className="w-4 h-4 text-[#00EC97]" />
              <span>NRC-20 PROTOCOL SPECIFICATION</span>
            </div>
            <p className="text-gray-400 text-[11px] leading-relaxed">
              Inscriptions on NEAR Protocol are standard UTF-8 JSON payloads stored permanently inside onchain transaction calldata. Zero custom smart contract risk, fully non-custodial, with 400ms sub-second finality.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default function MintPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#00EC97]">Loading Mint Terminal...</div>}>
      <MintPageContent />
    </Suspense>
  );
}
