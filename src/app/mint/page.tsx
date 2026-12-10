'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { stringToHex } from 'viem';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useInscriptions, QRC20Token } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import {
  useRobinhoodWallet,
  ROBINHOOD_MINT_TREASURY,
  ROBINHOOD_MINT_PRICE_PER_UNIT,
  ROBINHOOD_EXPLORER_URL,
  ROBINHOOD_CHAIN_ID,
} from '@/components/robinhood-wallet-context';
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
  Info,
} from 'lucide-react';

const formatRelativeTime = (timestamp: number) => {
  const diff = Math.max(0, Date.now() - timestamp);
  if (diff < 15 * 1000) return 'Just now';
  if (diff < 60 * 1000) return `${Math.floor(diff / 1000)}s ago`;
  const mins = Math.floor(diff / (60 * 1000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(diff / (60 * 60 * 1000));
  if (hours < 24) return `${hours}h ago`;
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const shortAddr = (a: string) =>
  a && a.length > 16 ? `${a.slice(0, 8)}...${a.slice(-6)}` : a;

function MintPageContent() {
  const {
    isConnected,
    address,
    displayAddress,
    balanceEth,
    openInstallModal,
    sendInscriptionTx,
  } = useRobinhoodWallet();
  const { tokens, mintToken, transactions } = useInscriptions();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  // Available tokens on Mint Terminal ($QHOOD Genesis, $HOODI Ecosystem + user deployed)
  const mintTokens: QRC20Token[] = useMemo(() => {
    const list = [...tokens];

    if (!list.some((tk) => tk.tick.toUpperCase() === 'QHOOD')) {
      list.unshift({
        tick: 'QHOOD',
        max: '21000000',
        lim: '1000',
        minted: '1140300',
        holders: 6382,
        creator: ROBINHOOD_MINT_TREASURY,
        txHash:
          '0x9b4e7c2a1f8d63e0a5c491b7d2e84f603a1c5b8d9e7f42a6c0b1d3e5f7a94663',
        timestamp: 1760000000000,
      });
    }

    if (!list.some((tk) => tk.tick.toUpperCase() === 'HOODI')) {
      list.push({
        tick: 'HOODI',
        max: '100000000',
        lim: '5000',
        minted: '23770000',
        holders: 1428,
        creator: '0x4663F0E9B8A12C457D910E3A8B2C5D6F1A4B8810',
        txHash:
          '0x4a2f9e1c7b83d065e4c2a9f1b8d3706e5c4a2b9f8d1e6c3a7b0f5d2e9c4a1237',
        timestamp: 1760259200000,
      });
    }

    return list;
  }, [tokens]);

  const initialUrlTick = searchParams.get('tick')?.toUpperCase() || 'QHOOD';
  const [selectedTick, setSelectedTick] = useState(initialUrlTick);
  const [amount, setAmount] = useState(initialUrlTick === 'HOODI' ? '5000' : '1000');
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<'utf8' | 'hex' | 'raw' | 'base64'>(
    'utf8'
  );
  const [streamFilter, setStreamFilter] = useState<'all' | 'current' | 'mine'>(
    'all'
  );

  const [isMinting, setIsMinting] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [lastMintInfo, setLastMintInfo] = useState<{
    tick: string;
    totalAmt: string;
    count: number;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [copiedTx, setCopiedTx] = useState(false);
  const [, setTimeTrigger] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTimeTrigger((p) => p + 1), 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const urlTick = searchParams.get('tick');
    if (!urlTick) return;
    const normTick = urlTick.toUpperCase();
    const matched = mintTokens.find(
      (tok) => tok.tick.toUpperCase() === normTick
    );
    queueMicrotask(() => {
      if (matched) {
        setSelectedTick(matched.tick);
        setAmount(matched.lim);
      } else {
        setSelectedTick('QHOOD');
        const def = mintTokens.find(
          (tok) => tok.tick.toUpperCase() === 'QHOOD'
        );
        setAmount(def ? def.lim : '1000');
      }
    });
  }, [searchParams, mintTokens]);

  const cleanTick = selectedTick.toUpperCase().trim().slice(0, 15);

  const matchedToken: QRC20Token = useMemo(() => {
    const found = mintTokens.find((tk) => tk.tick.toUpperCase() === cleanTick);
    if (found) return found;
    return mintTokens[0];
  }, [mintTokens, cleanTick]);

  const tokenLim = matchedToken ? matchedToken.lim : amount || '1000';

  const filteredTxs = useMemo(() => {
    if (streamFilter === 'current') {
      return transactions.filter(
        (tx) => tx.type === 'mint' && tx.tick.toUpperCase() === cleanTick
      );
    }
    if (streamFilter === 'mine' && address) {
      return transactions.filter(
        (tx) => tx.from.toLowerCase() === address.toLowerCase()
      );
    }
    return transactions.filter((tx) => tx.type === 'mint');
  }, [transactions, streamFilter, cleanTick, address]);

  const userMintTxs = useMemo(() => {
    if (!address) return [];
    return transactions.filter(
      (tx) =>
        tx.type === 'mint' && tx.from.toLowerCase() === address.toLowerCase()
    );
  }, [transactions, address]);

  const userMintedTotalForCurrentTick = useMemo(() => {
    return userMintTxs
      .filter((tx) => tx.tick.toUpperCase() === cleanTick)
      .reduce((sum, tx) => sum + Number(tx.amt || '0'), 0);
  }, [userMintTxs, cleanTick]);

  const userMintedBreakdown = useMemo(() => {
    const res: { [tick: string]: number } = {};
    userMintTxs.forEach((tx) => {
      const tk = tx.tick.toUpperCase();
      res[tk] = (res[tk] || 0) + Number(tx.amt || '0');
    });
    return res;
  }, [userMintTxs]);

  const mintedBig = BigInt(matchedToken?.minted || '0');
  const maxBig = BigInt(matchedToken?.max || '21000000');
  const isFinished = maxBig > 0n && mintedBig >= maxBig;
  const progressPct =
    maxBig > 0n
      ? Math.min(100, Number((mintedBig * 10000n) / maxBig) / 100)
      : 0;
  const remainingBig = maxBig > mintedBig ? maxBig - mintedBig : 0n;
  const holdersCount = matchedToken?.holders || 6382;

  const singleItemObj = {
    p: 'qrc-20',
    op: 'mint',
    tick: cleanTick || 'QHOOD',
    amt: tokenLim,
  };
  const singleItemJson = JSON.stringify(singleItemObj);

  const rawPayload =
    quantity > 1
      ? `data:,{"p":"qrc-20","op":"mint","tick":"${cleanTick || 'QHOOD'}","amt":"${tokenLim}","repeat":${quantity}}`
      : `data:,${singleItemJson}`;

  const prettyJsonDisplay =
    quantity > 1
      ? `{\n  "p": "qrc-20",\n  "op": "mint",\n  "tick": "${cleanTick || 'QHOOD'}",\n  "amt": "${tokenLim}",\n  "repeat": ${quantity}\n}`
      : `{\n  "p": "qrc-20",\n  "op": "mint",\n  "tick": "${cleanTick || 'QHOOD'}",\n  "amt": "${tokenLim}"\n}`;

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

  const displayPayloadFormatted = useMemo(() => {
    if (viewMode === 'hex') return hexPayload;
    if (viewMode === 'base64') return base64Payload;
    if (viewMode === 'raw') return rawPayload;
    return prettyJsonDisplay;
  }, [viewMode, hexPayload, base64Payload, rawPayload, prettyJsonDisplay]);

  const handleDownloadPayload = () => {
    const element = document.createElement('a');
    const file = new Blob([displayPayloadFormatted], {
      type: 'application/json',
    });
    element.href = URL.createObjectURL(file);
    element.download = `${cleanTick.toLowerCase()}-qrc20-mint.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 140,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#00C805', '#CCFF00', '#7CE800', '#FFFFFF', '#FF5000'],
    });
  };

  const totalPriceEth = (
    Number(ROBINHOOD_MINT_PRICE_PER_UNIT) * quantity
  ).toFixed(4);
  const estimatedGasEth = '0.000005';
  const totalTokensToReceive = (Number(tokenLim) * quantity).toLocaleString();

  const handleMint = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!isConnected) {
      openInstallModal();
      return;
    }

    if (cleanTick.length < 1) {
      setErrorMessage('Token ticker must be at least 1 character long.');
      return;
    }

    if (isFinished) {
      setErrorMessage('This QRC-20 protocol is already 100% minted.');
      return;
    }

    setIsMinting(true);
    setErrorMessage(null);
    setTxHash(null);

    try {
      const tx = await sendInscriptionTx(
        rawPayload,
        ROBINHOOD_MINT_TREASURY,
        totalPriceEth
      );

      setTxHash(tx);
      setLastMintInfo({
        tick: cleanTick,
        totalAmt: totalTokensToReceive,
        count: quantity,
      });
      triggerConfetti();

      const totalMintedAmt = (Number(tokenLim) * quantity).toString();
      mintToken(
        cleanTick,
        totalMintedAmt,
        address || '0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842',
        tx,
        rawPayload
      );
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Transaction failed';
      setErrorMessage(
        errMsg || 'Transaction failed. Ensure your Robinhood Chain wallet is connected.'
      );
    } finally {
      setIsMinting(false);
    }
  };

  const adjustQuantity = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(1000, prev + delta)));
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 space-y-8">
      {/* 1. LIVE ROBINHOOD CHAIN TELEMETRY BANNER */}
      <div className="w-full overflow-hidden border border-white/[0.08] bg-[#050705]/95 rounded-2xl backdrop-blur-xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between gap-6 text-[11px] font-mono whitespace-nowrap overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-[#00C805] font-bold">
              <span className="h-2 w-2 rounded-full bg-[#00C805] animate-ping inline-block" />
              <span>ROBINHOOD CHAIN MAINNET (ID {ROBINHOOD_CHAIN_ID})</span>
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-300 flex items-center gap-1.5">
              <Zap className="h-3 w-3 text-[#CCFF00]" />
              FINALITY: <strong className="text-white">~100ms FCFS</strong>
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-300 flex items-center gap-1.5">
              <Cpu className="h-3 w-3 text-[#00C805]" />
              L2 GAS: <strong className="text-white font-bold">&lt; 0.000005 ETH</strong>
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-300 flex items-center gap-1.5">
              <Layers className="h-3 w-3 text-[#CCFF00]" />
              STANDARD: <strong className="text-[#CCFF00]">QRC-20 QUANTUM CALLDATA</strong>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-gray-400">
            <ShieldCheck className="h-3.5 w-3.5 text-[#00C805]" />
            <span>ZERO FRONT-RUNNING ACTIVE</span>
          </div>
        </div>
      </div>

      {/* 2. HEADER & TOKEN QUICK-SWITCHER */}
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="hud-pill">
              <Radio className="h-3 w-3 text-[#00C805] animate-pulse" />
              {t('mint_badge')}
            </span>
            <span className="hud-pill text-[#00C805] bg-black/60 border-[#00C805]/35 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              {t('mint_exclusive')}
            </span>
            <span className="hud-pill text-[#CCFF00] bg-black/60 border-[#CCFF00]/35 flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              100MS FINALITY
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
        <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] shrink-0 overflow-x-auto">
          <span className="text-[10px] font-mono text-gray-400 font-bold px-3 py-1 uppercase hidden sm:inline">
            Select Token:
          </span>
          <div className="flex items-center gap-2 p-1">
            {mintTokens.slice(0, 4).map((tok) => {
              const isSelected = tok.tick.toUpperCase() === cleanTick;
              const tokMinted = BigInt(tok.minted || '0');
              const tokMax = BigInt(tok.max || '1');
              const tokPct =
                tokMax > 0n
                  ? Math.min(100, Number((tokMinted * 10000n) / tokMax) / 100)
                  : 0;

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
                  className={`flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${isSelected
                    ? 'bg-gradient-to-r from-[#00C805]/25 via-[#7CE800]/15 to-[#CCFF00]/20 border border-[#00C805] text-white shadow-[0_0_18px_rgba(0,200,5,0.35)]'
                    : 'bg-[#050705] border border-white/[0.08] text-gray-400 hover:text-white hover:border-[#00C805]/50'
                    }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${isSelected ? 'bg-[#00C805] animate-ping' : 'bg-gray-600'
                      }`}
                  />
                  <span className="text-sm font-black">${tok.tick}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-semibold ${isSelected
                      ? 'bg-[#00C805]/20 text-[#CCFF00]'
                      : 'bg-[#121712] text-gray-400'
                      }`}
                  >
                    {tokPct.toFixed(2)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. MAIN INTERACTION TERMINAL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: PRIMARY INSCRIBER CONSOLE */}
        <div className="lg:col-span-7 space-y-6">
          <div className="cyber-bento-highlight p-6 sm:p-8 space-y-6 relative bg-[#0B0E0B] border border-white/[0.08] rounded-[22px] shadow-2xl overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#00C805]/12 rounded-full blur-3xl pointer-events-none" />

            {/* ASSET IDENTITY CARD */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#050705] border border-white/[0.08] shadow-inner relative overflow-hidden">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-black overflow-hidden shrink-0 shadow-[0_0_20px_rgba(0,200,5,0.35)]">
                  <img
                    src="/quantum-hood-logo.png"
                    alt={cleanTick}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight">
                      ${cleanTick}
                    </span>
                    <span className="hud-pill py-0.5 px-2 text-[9px] font-bold">
                      {cleanTick === 'QHOOD' ? 'GENESIS #1' : 'QRC-20 SPEC'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-gray-400 mt-1">
                    <span>
                      Limit:{' '}
                      <strong className="text-white">
                        {Number(tokenLim).toLocaleString()} {cleanTick}
                      </strong>{' '}
                      / Op
                    </span>
                    <span className="text-gray-600">•</span>
                    <span>
                      Holders:{' '}
                      <strong className="text-white">
                        {holdersCount.toLocaleString()}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5 font-mono text-xs">
                <div className="flex items-center gap-1.5 text-[#CCFF00] font-bold px-3 py-1 rounded-xl bg-[#00C805]/12 border border-[#00C805]/40">
                  <Lock className="h-3.5 w-3.5 text-[#00C805]" />
                  <span>QRC-20 VERIFIED</span>
                </div>
                {address && userMintedTotalForCurrentTick > 0 && (
                  <div className="flex items-center gap-1.5 text-[#CCFF00] font-bold px-2.5 py-0.5 rounded-lg bg-[#CCFF00]/10 border border-[#CCFF00]/35 text-[11px]">
                    <Sparkles className="h-3 w-3" />
                    <span>
                      You Minted: {userMintedTotalForCurrentTick.toLocaleString()} $
                      {cleanTick}
                    </span>
                  </div>
                )}
                <span className="text-[10px] text-gray-400 truncate max-w-[200px]">
                  Deployer:{' '}
                  <span className="text-gray-300 font-semibold">
                    {shortAddr(matchedToken?.creator || ROBINHOOD_MINT_TREASURY)}
                  </span>
                </span>
              </div>
            </div>

            {/* CIRCULATING MINT PROGRESS RADAR */}
            <div className="p-6 rounded-2xl bg-[#050705] border border-white/[0.08] space-y-4 font-mono text-xs shadow-inner">
              <div className="flex justify-between items-center font-bold">
                <span className="text-gray-300 uppercase tracking-wider flex items-center gap-2">
                  <Activity className="h-4 w-4 text-[#00C805]" />
                  {t('mint_progress_title')}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-normal">
                    {isFinished ? 'EXHAUSTED' : 'ACTIVE'}
                  </span>
                  <span className="text-[#CCFF00] font-black text-lg sm:text-xl">
                    {progressPct.toFixed(2)}%
                  </span>
                </div>
              </div>

              <div className="h-4 w-full bg-[#0A0D0A] rounded-full overflow-hidden border border-white/[0.08] p-0.5 relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(progressPct, 0.8)}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#00C805] via-[#7CE800] to-[#CCFF00] rounded-full relative shadow-[0_0_25px_rgba(0,200,5,0.75)]"
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </motion.div>
              </div>

              <div
                className={`grid ${address && userMintedTotalForCurrentTick > 0
                  ? 'grid-cols-2 sm:grid-cols-4'
                  : 'grid-cols-3'
                  } gap-2 pt-1 text-[11px] font-bold text-gray-400 text-center`}
              >
                <div className="p-2 rounded-xl bg-[#0B0E0B] border border-white/[0.08]">
                  <span className="block text-[9px] text-gray-500 font-normal uppercase">
                    Minted So Far
                  </span>
                  <span className="text-white font-bold text-xs">
                    {mintedBig.toLocaleString()}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-[#0B0E0B] border border-white/[0.08]">
                  <span className="block text-[9px] text-gray-500 font-normal uppercase">
                    Remaining Supply
                  </span>
                  <span className="text-[#CCFF00] font-bold text-xs">
                    {remainingBig.toLocaleString()}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-[#0B0E0B] border border-white/[0.08]">
                  <span className="block text-[9px] text-gray-500 font-normal uppercase">
                    Total Max Supply
                  </span>
                  <span className="text-white font-bold text-xs">
                    {maxBig.toLocaleString()}
                  </span>
                </div>
                {address && userMintedTotalForCurrentTick > 0 && (
                  <div className="p-2 rounded-xl bg-[#00C805]/12 border border-[#00C805]/45 shadow-[0_0_15px_rgba(0,200,5,0.2)]">
                    <span className="block text-[9px] text-[#00C805] font-bold uppercase">
                      Your Minted
                    </span>
                    <span className="text-[#CCFF00] font-black text-xs">
                      +{userMintedTotalForCurrentTick.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* TURBO BATCH REPEAT ENGINE */}
            <div className="space-y-4 p-6 rounded-2xl bg-[#050705] border border-white/[0.08] font-mono">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Sliders className="h-4 w-4 text-[#00C805]" />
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
                    className="h-8 w-8 rounded-lg bg-[#121712] border border-white/[0.12] text-gray-300 hover:text-white hover:border-[#00C805]/60 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>

                  <span className="text-sm font-black text-[#CCFF00] bg-[#00C805]/15 border border-[#00C805]/45 px-3.5 py-1 rounded-xl shadow-[0_0_15px_rgba(0,200,5,0.2)] min-w-[70px] text-center">
                    {quantity}x
                  </span>

                  <button
                    type="button"
                    onClick={() => adjustQuantity(1)}
                    disabled={quantity >= 1000}
                    className="h-8 w-8 rounded-lg bg-[#121712] border border-white/[0.12] text-gray-300 hover:text-white hover:border-[#00C805]/60 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <input
                  type="range"
                  min="1"
                  max="1000"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full h-2.5 bg-white/[0.1] rounded-lg appearance-none cursor-pointer accent-[#CCFF00]"
                />
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
                {[1, 10, 50, 100, 500, 1000].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuantity(num)}
                    className={`py-2 px-1 text-center rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer ${quantity === num
                      ? 'border-[#00C805] bg-gradient-to-r from-[#00C805] to-[#CCFF00] text-black shadow-[0_0_15px_rgba(0,200,5,0.4)]'
                      : 'border-white/[0.08] bg-[#0B0E0B] text-gray-400 hover:text-white hover:border-[#00C805]/50'
                      }`}
                  >
                    {num}x
                  </button>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0E0B] border border-white/[0.08] flex items-center justify-between text-xs">
                <span className="text-gray-400 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#CCFF00]" />
                  Total Inscription Yield:
                </span>
                <span className="text-white font-bold">
                  {totalTokensToReceive} ${cleanTick}
                </span>
              </div>
            </div>

            {/* SETTLEMENT & GAS BREAKDOWN */}
            <div className="p-4 rounded-xl bg-[#050705] border border-white/[0.08] space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between text-gray-300 font-medium">
                <span>{t('mint_price_label')}:</span>
                <span className="text-[#CCFF00] font-black text-sm">
                  {totalPriceEth} ETH
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-400 text-[11px]">
                <span>{t('mint_unit_price')}:</span>
                <span>
                  {ROBINHOOD_MINT_PRICE_PER_UNIT} ETH / Op ({quantity}x batch)
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-400 text-[11px]">
                <span>Estimated Robinhood L2 Gas:</span>
                <span className="text-white font-semibold">
                  &lt; {estimatedGasEth} ETH
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-400 text-[11px] pt-2 border-t border-white/[0.08]">
                <span>{t('mint_treasury_dest')}</span>
                <span className="text-[#00C805] font-bold font-mono truncate max-w-[220px]">
                  {ROBINHOOD_MINT_TREASURY}
                </span>
              </div>
              {isConnected && (
                <div className="flex items-center justify-between text-gray-400 text-[11px] pt-1">
                  <span>Wallet Balance ({displayAddress}):</span>
                  <span className="text-white font-bold">{balanceEth} ETH</span>
                </div>
              )}
            </div>

            {errorMessage && (
              <div className="p-4 rounded-xl bg-[#FF5000]/12 border border-[#FF5000]/40 text-[#FF854D] font-mono text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5000]" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* PRIMARY ACTION CTA */}
            <div className="pt-2">
              {!isConnected ? (
                <button
                  type="button"
                  onClick={() => openInstallModal()}
                  className="btn-rh-primary w-full py-4 text-xs font-mono font-black tracking-widest uppercase cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_32px_rgba(0,200,5,0.35)] hover:scale-[1.01] transition-transform"
                >
                  <Wallet className="h-4 w-4 text-black" />
                  <span>{t('mint_btn_connect')}</span>
                </button>
              ) : isFinished ? (
                <button
                  type="button"
                  disabled
                  className="w-full py-4 rounded-xl bg-[#121712] border border-white/[0.12] text-gray-500 font-mono text-xs font-bold tracking-widest uppercase cursor-not-allowed"
                >
                  {t('mint_btn_finished')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleMint()}
                  disabled={isMinting}
                  className="btn-rh-primary w-full py-4 text-xs font-mono font-black tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_32px_rgba(0,200,5,0.45)] hover:scale-[1.01] active:scale-[0.99] transition-transform"
                >
                  {isMinting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-black" />
                      <span>{t('mint_btn_broadcasting')}</span>
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4 text-black" />
                      <span>
                        {t('mint_btn_inscribe')} ({quantity}x) · {totalPriceEth} ETH
                      </span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* SUCCESS RECEIPT */}
            <AnimatePresence>
              {txHash && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  className="p-6 rounded-2xl bg-[#00C805]/15 border border-[#00C805]/55 space-y-4 font-mono text-xs shadow-[0_0_40px_rgba(0,200,5,0.3)] relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[#CCFF00] font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#00C805]" />
                      <span>{t('mint_success_title')}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#00C805]/25 text-[#CCFF00] text-[10px] font-bold">
                      CHAIN {ROBINHOOD_CHAIN_ID}
                    </span>
                  </div>

                  <p className="text-gray-200 text-xs leading-relaxed">
                    Successfully inscribed{' '}
                    <strong className="text-white font-bold">
                      {lastMintInfo?.totalAmt || totalTokensToReceive} $
                      {lastMintInfo?.tick || cleanTick}
                    </strong>{' '}
                    across {lastMintInfo?.count || quantity}x batch on Robinhood Chain.
                  </p>

                  <div className="p-3 rounded-xl bg-black/75 border border-[#00C805]/35 text-white text-[11px] flex items-center justify-between gap-3">
                    <span className="truncate font-mono">Tx: {txHash}</span>
                    <button
                      type="button"
                      onClick={handleCopyTx}
                      className="p-1.5 rounded-lg bg-[#0B0E0B] hover:bg-[#00C805]/20 text-gray-300 hover:text-[#CCFF00] transition-colors shrink-0 cursor-pointer"
                      title="Copy transaction hash"
                    >
                      {copiedTx ? (
                        <Check className="w-3.5 h-3.5 text-[#00C805]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#00C805]/25">
                    <a
                      href={`${ROBINHOOD_EXPLORER_URL}/tx/${txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#CCFF00] hover:underline font-bold text-xs"
                    >
                      <span>{t('mint_view_explorer')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <Link
                      href="/my-inscriptions"
                      className="inline-flex items-center gap-1 text-xs text-white hover:text-[#CCFF00] font-semibold"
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

        {/* RIGHT COLUMN: CALLDATA INSPECTOR & LIVE SEQUENCER FEED */}
        <div className="lg:col-span-5 space-y-6">
          {/* CALLDATA TERMINAL */}
          <div className="bg-[#0B0E0B] border border-white/[0.08] rounded-[22px] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08] bg-[#050705]">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FF5000]/85 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-[#CCFF00]/85 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-[#00C805]/90 inline-block" />
                </div>
                <span className="font-mono text-xs font-bold text-gray-300 flex items-center gap-1.5 ml-2">
                  <Terminal className="w-3.5 h-3.5 text-[#00C805]" />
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
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-[#00C805] transition-colors cursor-pointer"
                  title="Copy calldata"
                >
                  {copiedPayload ? (
                    <Check className="w-3.5 h-3.5 text-[#00C805]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="p-5 bg-[#050705] space-y-3 font-mono text-xs">
              <pre className="p-4 rounded-xl bg-[#0A0D0A] border border-white/[0.08] leading-relaxed text-[#CCFF00] overflow-x-auto whitespace-pre-wrap max-h-48 break-all">
                {displayPayloadFormatted}
              </pre>

              <div className="flex items-center justify-between pt-2 border-t border-white/[0.08] text-[11px] text-[#768776]">
                <div className="flex items-center gap-2">
                  <span>
                    Size: <strong className="text-white">{byteSize} B</strong>
                  </span>
                  <span className="text-gray-700">•</span>
                  <span>
                    MIME: <strong className="text-gray-400">text/plain</strong>
                  </span>
                </div>

                <div className="flex gap-1.5">
                  {(['utf8', 'hex', 'base64', 'raw'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setViewMode(mode)}
                      className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold cursor-pointer transition-all ${viewMode === mode
                        ? 'bg-[#CCFF00] text-black shadow-[0_0_10px_rgba(0,200,5,0.35)]'
                        : 'text-gray-400 hover:text-white bg-[#0B0E0B]'
                        }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* LIVE ON-CHAIN MINTS MEMPOOL STREAM */}
          <div className="bg-[#0B0E0B] border border-white/[0.08] rounded-[22px] p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-xs font-bold text-gray-300">
              <span className="flex items-center gap-2">
                <History className="w-4 h-4 text-[#00C805]" />
                {t('mint_recent_title')}
              </span>
              <span className="text-[10px] text-[#CCFF00] flex items-center gap-1 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00C805] animate-ping" />
                {t('mint_live_stream')}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#050705] border border-white/[0.08] text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setStreamFilter('all')}
                className={`py-1.5 text-center rounded-lg font-bold transition-all cursor-pointer ${streamFilter === 'all'
                  ? 'bg-[#CCFF00] text-black'
                  : 'text-gray-400 hover:text-white'
                  }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTick('QHOOD');
                  setAmount('1000');
                  setStreamFilter('current');
                }}
                className={`py-1.5 text-center rounded-lg font-bold transition-all cursor-pointer ${streamFilter === 'current' && cleanTick === 'QHOOD'
                  ? 'bg-[#CCFF00] text-black'
                  : 'text-gray-400 hover:text-white'
                  }`}
              >
                $QHOOD
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTick('HOODI');
                  setAmount('5000');
                  setStreamFilter('current');
                }}
                className={`py-1.5 text-center rounded-lg font-bold transition-all cursor-pointer ${streamFilter === 'current' && cleanTick === 'HOODI'
                  ? 'bg-[#CCFF00] text-black'
                  : 'text-gray-400 hover:text-white'
                  }`}
              >
                $HOODI
              </button>
              <button
                type="button"
                onClick={() => setStreamFilter('mine')}
                className={`py-1.5 text-center rounded-lg font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${streamFilter === 'mine'
                  ? 'bg-[#CCFF00] text-black'
                  : 'text-gray-400 hover:text-white'
                  }`}
              >
                <span>Mine</span>
                {userMintTxs.length > 0 && (
                  <span
                    className={`px-1 rounded-full text-[9px] ${streamFilter === 'mine'
                      ? 'bg-black text-[#CCFF00]'
                      : 'bg-[#00C805]/20 text-[#CCFF00]'
                      }`}
                  >
                    {userMintTxs.length}
                  </span>
                )}
              </button>
            </div>

            {/* USER TOTAL MINTED SHOWCASE */}
            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#131C13] via-[#0B100B] to-[#050805] border border-[#00C805]/35 shadow-[0_4px_30px_rgba(0,200,5,0.1)] space-y-3.5 relative overflow-hidden">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#00C805]/12 border border-[#00C805]/30 text-[#CCFF00] font-mono text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#00C805]" />
                  <span>YOUR QUANTUM TOTAL</span>
                </div>

                {address ? (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B0E0B] border border-white/[0.08] text-[10px] font-mono text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00C805] animate-pulse" />
                    <span>{displayAddress}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={openInstallModal}
                    className="text-[11px] text-[#CCFF00] hover:underline font-bold font-mono cursor-pointer flex items-center gap-1"
                  >
                    <Wallet className="w-3 h-3" />
                    <span>Connect Wallet</span>
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#050705]/95 border border-white/[0.08]">
                <div className="space-y-0.5">
                  <div className="text-[10px] text-gray-400 uppercase font-mono tracking-wider">
                    Total ${cleanTick} Inscribed
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl sm:text-3xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#00C805] via-[#7CE800] to-[#CCFF00] tracking-tight">
                      {userMintedTotalForCurrentTick.toLocaleString()}
                    </span>
                    <span className="text-xs font-bold font-mono text-[#CCFF00] px-1.5 py-0.5 rounded bg-[#00C805]/12 border border-[#00C805]/30">
                      ${cleanTick}
                    </span>
                  </div>
                </div>

                <div className="text-right pl-3 border-l border-white/[0.08] space-y-0.5">
                  <div className="text-[10px] text-gray-400 uppercase font-mono tracking-wider">
                    Recorded Mints
                  </div>
                  <div className="text-sm sm:text-base font-bold font-mono text-white flex items-center justify-end gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00C805]" />
                    <span>
                      {
                        userMintTxs.filter(
                          (tx) => tx.tick.toUpperCase() === cleanTick
                        ).length
                      }{' '}
                      Txs
                    </span>
                  </div>
                </div>
              </div>

              {Object.keys(userMintedBreakdown).length > 1 && (
                <div className="pt-2 border-t border-white/[0.08] space-y-1.5">
                  <span className="text-[10px] text-gray-400 font-mono block">
                    All Inscribed Assets:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(userMintedBreakdown).map(([tok, total]) => (
                      <span
                        key={tok}
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold flex items-center gap-1 ${tok === cleanTick
                          ? 'bg-[#00C805]/20 text-[#CCFF00] border border-[#00C805]/45'
                          : 'bg-[#0B0E0B] text-gray-300 border border-white/[0.08]'
                          }`}
                      >
                        <span>{total.toLocaleString()}</span>
                        <span className="text-gray-400">${tok}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-1 border-t border-white/[0.08] text-[10px] font-mono">
                <span className="text-gray-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00C805]" />
                  <span>100% On-Chain Verified</span>
                </span>
                <Link
                  href="/my-inscriptions"
                  className="text-[#CCFF00] hover:text-white font-bold flex items-center gap-1 transition-colors px-2 py-0.5 rounded bg-[#00C805]/12 hover:bg-[#00C805]/20 border border-[#00C805]/30"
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
                filteredTxs.slice(0, 20).map((tx) => (
                  <motion.div
                    key={tx.id + tx.txHash}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative p-3 rounded-xl bg-gradient-to-r from-[#111811] via-[#0B0F0B] to-[#050805] border border-white/[0.08] hover:border-[#00C805]/65 shadow-md transition-all group overflow-hidden"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#CCFF00] via-[#00C805] to-[#009A04] opacity-80 group-hover:opacity-100 transition-opacity" />

                    <div className="pl-2 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-5 h-5 rounded-md bg-[#00C805]/15 border border-[#00C805]/35 text-[#CCFF00] flex items-center justify-center font-mono shrink-0">
                            <Wallet className="w-3 h-3" />
                          </div>
                          <span className="font-mono text-xs font-semibold text-gray-200 group-hover:text-[#CCFF00] transition-colors truncate">
                            {shortAddr(tx.from)}
                          </span>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#0B0E0B] text-gray-400 rounded border border-white/[0.08] shrink-0">
                            {tx.id}
                          </span>
                        </div>

                        <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00C805] animate-pulse" />
                          {formatRelativeTime(tx.timestamp)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/[0.06]">
                        <div className="flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-[#00C805] fill-[#00C805]" />
                          <span className="text-xs font-mono font-black text-[#CCFF00] tracking-tight">
                            +{Number(tx.amt).toLocaleString()} ${tx.tick}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-mono uppercase text-[#00C805] bg-[#00C805]/12 px-1.5 py-0.5 rounded border border-[#00C805]/30 font-bold">
                            QRC-20
                          </span>
                          <span className="text-[9px] font-mono text-gray-400 bg-[#050705] px-1.5 py-0.5 rounded border border-white/[0.08]">
                            RH L2
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* FAST PROTOCOL SPECS CARD */}
          <div className="p-5 rounded-[22px] bg-[#0B0E0B]/85 border border-white/[0.08] space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-white font-bold">
              <Info className="w-4 h-4 text-[#00C805]" />
              <span>QRC-20 QUANTUM SPECIFICATION</span>
            </div>
            <p className="text-gray-400 text-[11px] leading-relaxed">
              Quantum Hood inscriptions embed UTF-8 JSON payloads straight into Robinhood Chain
              EVM calldata settled via Ethereum Blobs. Zero custom contract vulnerabilities, 100%
              non-custodial, with 100ms FCFS finality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MintPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#00C805]">
          Loading Quantum Hood Mint Terminal...
        </div>
      }
    >
      <MintPageContent />
    </Suspense>
  );
}
