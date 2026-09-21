'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { stringToHex } from 'viem';
import { useSearchParams } from 'next/navigation';
import { useInscriptions } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import { useNoirWallet, ZCASH_MINT_TREASURY, ZCASH_MINT_PRICE_PER_UNIT } from '@/components/noir-wallet-context';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Wallet,
  Code,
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
  Shield,
  Download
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
  const { isConnected, isSimulated, address, displayAddress, balanceZec, connect, openInstallModal, sendInscriptionTx } = useNoirWallet();
  const explorerUrl = 'https://blockchair.com/zcash';
  const { tokens, mintToken, transactions } = useInscriptions();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  // Selected token state (Defaults to ZEC)
  const [selectedTick, setSelectedTick] = useState('ZEC');
  const [amount, setAmount] = useState('1000');
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<'utf8' | 'hex'>('utf8');

  // App states
  const [isMinting, setIsMinting] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [, setTimeTrigger] = useState(0);

  // Trigger relative time updates every 2.5s
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeTrigger(prev => prev + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Load tick from URL query param if present
  useEffect(() => {
    const urlTick = searchParams.get('tick');
    if (urlTick) {
      const normTick = urlTick.toUpperCase();
      setSelectedTick(normTick);
      const matchedToken = tokens.find(t => t.tick.toUpperCase() === normTick);
      if (matchedToken) {
        setAmount(matchedToken.lim);
      }
    } else if (tokens.length > 0) {
      const hasZEC = tokens.some(t => t.tick.toUpperCase() === 'ZEC');
      const targetToken = hasZEC ? 'ZEC' : tokens[0].tick;
      setSelectedTick(targetToken);
      const matchedToken = tokens.find(t => t.tick === targetToken);
      setAmount(matchedToken ? matchedToken.lim : '1000');
    }
  }, [searchParams, tokens]);

  const cleanTick = selectedTick.toUpperCase().trim().slice(0, 15);
  const matchedToken = tokens.find(t => t.tick.toUpperCase() === cleanTick || t.tick === selectedTick);

  const mintTxs = transactions.filter(
    (tx) => tx.type === 'mint' && tx.tick.toUpperCase() === cleanTick
  );

  const isFinished = matchedToken ? BigInt(matchedToken.minted) >= BigInt(matchedToken.max) : false;
  const mintedVal = BigInt(matchedToken?.minted || '0');
  const maxVal = BigInt(matchedToken?.max || '1');
  const progressPct = maxVal > 0n ? (Number(mintedVal) / Number(maxVal)) * 100 : 0;

  // JSON Inscription Payload in ZEC-20 standard (always under 512 bytes limit)
  const singleItem = `{"p":"zec-20","op":"mint","tick":"${cleanTick || 'ZEC'}","amt":"${amount || '1000'}"}`;
  const rawPayload = quantity > 1
    ? `data:,{"p":"zec-20","op":"mint","tick":"${cleanTick || 'ZEC'}","amt":"${amount || '1000'}","repeat":${quantity}}`
    : `data:,${singleItem}`;
  const displayPayload = quantity > 1
    ? `data:,{\n  "p": "zec-20",\n  "op": "mint",\n  "tick": "${cleanTick || 'ZEC'}",\n  "amt": "${amount || '1000'}",\n  "repeat": ${quantity}\n}`
    : `data:,{\n  "p": "zec-20",\n  "op": "mint",\n  "tick": "${cleanTick || 'ZEC'}",\n  "amt": "${amount || '1000'}"\n}`;
  const hexPayload = stringToHex(rawPayload);

  const handleCopyPayload = () => {
    navigator.clipboard.writeText(rawPayload);
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FFD15C', '#F4B728', '#00E599', '#ffffff']
    });
  };

  const totalPriceZec = (Number(ZCASH_MINT_PRICE_PER_UNIT) * quantity).toFixed(4);

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      connect();
      return;
    }

    if (cleanTick.length < 1) {
      setErrorMessage('Token Ticker must be at least 1 character long.');
      return;
    }

    if (isFinished) {
      setErrorMessage('This token protocol is already 100% minted.');
      return;
    }

    setIsMinting(true);
    setErrorMessage(null);
    setTxHash(null);

    try {
      // Direct on-chain calldata inscription broadcast via Noir Wallet to Treasury
      const tx = await sendInscriptionTx(rawPayload, ZCASH_MINT_TREASURY, totalPriceZec);

      setTxHash(tx);
      triggerConfetti();

      const totalMintedAmt = (Number(amount) * quantity).toString();
      mintToken(cleanTick, totalMintedAmt, address || ZCASH_MINT_TREASURY, tx, rawPayload);
    } catch (err: unknown) {
      console.error('Minting error:', err);
      const errMsg = err instanceof Error ? err.message : 'Transaction failed';
      setErrorMessage(
        errMsg || 'Transaction failed. Please ensure Noir Wallet is connected and unlocked.'
      );
    } finally {
      setIsMinting(false);
    }
  };

  const adjustQuantity = (delta: number) => {
    setQuantity(prev => Math.max(1, Math.min(500, prev + delta)));
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 space-y-10">

      {/* Top Futuristic Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#F4B728]/20 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="hud-pill">
              <Radio className="h-3 w-3 text-[#F4B728] animate-pulse" />
              {t('mint_badge')}
            </span>
            <span className="hud-pill text-[#00E599] bg-black/60 border-[#00E599]/30 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              {t('mint_exclusive')}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            {t('mint_title_1')} <span className="gradient-text-base neon-text-glow">${cleanTick}</span> {t('mint_title_2')}
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm font-mono max-w-2xl">
            {t('mint_subtitle')}
          </p>
        </div>

        {/* Live Network Health Pill */}
        <div className="flex items-center gap-3 font-mono text-xs bg-black/60 border border-[#F4B728]/25 px-4 py-2.5 rounded-2xl backdrop-blur-md shrink-0">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#00E599] animate-ping" />
            <span className="text-gray-400 text-[10px] font-bold uppercase">{t('mint_gateway_status')}</span>
          </div>
          <span className="text-[#00E599] font-black text-sm">{t('mint_online')}</span>
          <span className="text-gray-600">|</span>
          <span className="text-white font-bold text-xs">{t('mint_network_tag')}</span>
        </div>
      </div>

      {/* Main Grid Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* ═══════════════════════════════════════════════════════
            LEFT COLUMN: PRIMARY INSCRIPTION CONTROL CONSOLE (7 COLS)
           ═══════════════════════════════════════════════════════ */}
        <div className="lg:col-span-7 space-y-6">
          <div className="cyber-bento-highlight p-6 sm:p-8 space-y-6 relative">
            <div className="hud-corner-tl" />
            <div className="hud-corner-tr" />
            <div className="hud-corner-bl" />
            <div className="hud-corner-br" />

            {/* Asset Identity Card */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-black/80 border border-[#F4B728]/30 shadow-inner">
              <div className="flex items-center gap-4">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFD15C] via-[#F4B728] to-[#E59F0B] text-black font-display font-black text-xl shadow-[0_0_25px_rgba(244,183,40,0.5)]">
                  {cleanTick.slice(0, 3)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-2xl font-black text-white">${cleanTick}</span>
                    <span className="hud-pill py-0.5 px-2 text-[9px]">{cleanTick === 'ZEC' ? 'GENESIS' : 'ZEC-20'}</span>
                  </div>
                  <span className="text-xs font-mono text-gray-400 font-bold block mt-0.5">
                    {amount} {cleanTick} / Inscription Op
                  </span>
                </div>
              </div>

              {/* Padlock status */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F4B728]/10 border border-[#F4B728]/30 font-mono text-xs text-[#F4B728] font-bold">
                <Lock className="h-3.5 w-3.5" />
                <span>SPEC VERIFIED</span>
              </div>
            </div>

            {/* Progress Radar Gauge */}
            {matchedToken && (
              <div className="p-5 rounded-2xl bg-black/60 border border-[#F4B728]/20 space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center font-bold">
                  <span className="text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Activity className="h-4 w-4 text-[#F4B728]" />
                    {t('mint_progress_title')}
                  </span>
                  <span className="text-[#F4B728] font-black text-base">{progressPct.toFixed(2)}%</span>
                </div>

                <div className="h-3.5 w-full bg-black rounded-full overflow-hidden border border-[#F4B728]/30 p-0.5 relative">
                  <div
                    className="h-full bg-gradient-to-r from-[#FFD15C] via-[#F4B728] to-[#00E599] rounded-full transition-all duration-500 shadow-[0_0_20px_rgba(244,183,40,0.6)]"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="flex justify-between text-[11px] font-bold text-gray-400 pt-0.5">
                  <span>{mintedVal.toLocaleString()} {t('minted_label')}</span>
                  <span>{maxVal.toLocaleString()} {cleanTick} {t('max_label')}</span>
                </div>
              </div>
            )}

            {/* Turbo Repeat Quantity Console */}
            <div className="space-y-4 p-6 rounded-2xl bg-black/60 border border-[#F4B728]/20 font-mono">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Sliders className="h-4 w-4 text-[#F4B728]" />
                    {t('mint_batch_title')}
                  </span>
                  <span className="text-[10px] text-gray-400 block mt-0.5">
                    {t('mint_batch_desc')}
                  </span>
                </div>

                <span className="text-sm font-black text-[#F4B728] bg-[#F4B728]/15 border border-[#F4B728]/40 px-3.5 py-1 rounded-full shadow-[0_0_15px_rgba(244,183,40,0.2)]">
                  {quantity}x BATCH
                </span>
              </div>

              {/* Slider Component */}
              <div className="pt-2">
                <input
                  type="range"
                  min="1"
                  max="500"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full h-2 bg-black rounded-lg appearance-none cursor-pointer border border-[#F4B728]/30 accent-[#F4B728]"
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-bold mt-1.5">
                  <span>1x</span>
                  <span>100x</span>
                  <span>250x</span>
                  <span>500x</span>
                </div>
              </div>

              {/* Stepper Buttons & Quick Multipliers */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <div className="flex items-center bg-black rounded-xl border border-[#F4B728]/30 p-1">
                  <button
                    type="button"
                    onClick={() => adjustQuantity(-1)}
                    className="p-2 hover:bg-[#F4B728]/20 rounded-lg text-gray-300 hover:text-white transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-bold text-sm text-white">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => adjustQuantity(1)}
                    className="p-2 hover:bg-[#F4B728]/20 rounded-lg text-gray-300 hover:text-white transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 flex-1 overflow-x-auto">
                  {[1, 5, 10, 25, 50, 100, 250, 500].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQuantity(preset)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                        quantity === preset
                          ? 'border-[#F4B728] bg-[#F4B728] text-black shadow-[0_0_15px_rgba(244,183,40,0.4)]'
                          : 'border-[#F4B728]/25 bg-black/60 text-gray-400 hover:text-white'
                      }`}
                    >
                      {preset}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Network Gas & Price Telemetry Box */}
            <div className="p-4 rounded-2xl bg-black/60 border border-[#F4B728]/20 space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-gray-400 text-[10px] uppercase font-bold block">{t('mint_price_label')} ({quantity}X)</span>
                  <span className="text-[#F4B728] font-black text-sm mt-0.5 block">{totalPriceZec} ZEC</span>
                </div>
                <div className="text-right">
                  <span className="text-gray-400 text-[10px] uppercase font-bold block">{t('mint_unit_price')}</span>
                  <span className="text-white font-bold text-xs mt-0.5 block">{t('mint_unit_val')}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#F4B728]/10 flex items-center justify-between text-[11px]">
                <span className="text-gray-400">{t('mint_treasury_dest')}</span>
                <span className="text-gray-300 font-bold" title={ZCASH_MINT_TREASURY}>
                  {ZCASH_MINT_TREASURY.slice(0, 8)}...{ZCASH_MINT_TREASURY.slice(-6)}
                </span>
              </div>
            </div>

            {/* Error Message Box */}
            {errorMessage && (
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/40 text-red-300 font-mono text-xs flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1 leading-relaxed">
                  <span className="font-bold text-red-200 block mb-1">MINT NOTICE:</span>
                  {errorMessage}
                </div>
              </div>
            )}

            {/* Success Hash Box */}
            {txHash && (
              <div className="p-5 rounded-2xl bg-[#00E599]/10 border border-[#00E599]/40 text-white font-mono text-xs space-y-2">
                <div className="flex items-center gap-2 text-[#00E599] font-bold">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>{t('mint_success_title')}</span>
                </div>
                <p className="text-gray-300 text-[11px]">
                  {t('mint_success_sub')} ({totalPriceZec} ZEC sent to treasury).
                </p>
                <div className="pt-2 flex items-center gap-2">
                  <a
                    href={`${explorerUrl}/tx/${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F4B728] hover:underline"
                  >
                    <span>{t('mint_view_explorer')}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* Zero balance notice */}
            {isConnected && !isSimulated && (balanceZec === '0.00' || balanceZec === '0' || parseFloat(balanceZec) < parseFloat(totalPriceZec)) && (
              <div className="p-3.5 rounded-xl bg-[#F4B728]/10 border border-[#F4B728]/30 text-xs font-mono text-[#F4B728] flex items-center gap-2.5">
                <AlertCircle className="h-4 w-4 shrink-0 text-[#F4B728]" />
                <span className="leading-tight">
                  {t('mint_balance_low')} <strong>{balanceZec} ZEC</strong>. {t('mint_balance_req')} <strong>{totalPriceZec} ZEC</strong> + gas.
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div>
              {!isConnected ? (
                <button
                  onClick={connect}
                  type="button"
                  className="btn-cyber-primary w-full py-4 text-xs font-display font-black tracking-widest uppercase flex items-center justify-center gap-2 text-black shadow-[0_0_30px_rgba(244,183,40,0.45)]"
                >
                  <img src="/noir-logo.svg" alt="Noir" className="h-4 w-4" />
                  <span>{t('mint_btn_connect')}</span>
                </button>
              ) : (
                <button
                  onClick={handleMint}
                  disabled={isMinting || isFinished}
                  type="button"
                  className="btn-cyber-primary w-full py-4 text-xs font-display font-black tracking-widest uppercase flex items-center justify-center gap-2 text-black shadow-[0_0_30px_rgba(244,183,40,0.45)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isMinting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-black" />
                      <span>{t('mint_btn_broadcasting')}</span>
                    </>
                  ) : isFinished ? (
                    <span>{t('mint_btn_finished')}</span>
                  ) : (
                    <>
                      <Zap className="h-4 w-4 fill-current text-black" />
                      <span>{t('mint_btn_inscribe')} {quantity}X {cleanTick} ({totalPriceZec} ZEC)</span>
                    </>
                  )}
                </button>
              )}
            </div>

          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
            RIGHT COLUMN: CALLDATA INSPECTOR & LIVE ACTIVITY (5 COLS)
           ═══════════════════════════════════════════════════════ */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Calldata Inspection Card */}
          <div className="cyber-bento p-6 sm:p-7 space-y-5 border border-[#F4B728]/25 relative">
            <div className="hud-corner-tl" />
            <div className="hud-corner-tr" />
            <div className="hud-corner-bl" />
            <div className="hud-corner-br" />

            <div className="flex items-center justify-between border-b border-[#F4B728]/20 pb-3 font-mono text-xs">
              <span className="font-bold text-white uppercase flex items-center gap-1.5">
                <Code className="h-4 w-4 text-[#F4B728]" />
                {t('mint_calldata_title')}
              </span>

              <div className="flex items-center gap-1 bg-black/60 p-1 rounded-xl border border-[#F4B728]/25 text-[10px]">
                <button
                  onClick={() => setViewMode('utf8')}
                  className={`px-2.5 py-1 rounded-lg uppercase font-bold transition-all ${
                    viewMode === 'utf8' ? 'bg-[#F4B728] text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  UTF-8
                </button>
                <button
                  onClick={() => setViewMode('hex')}
                  className={`px-2.5 py-1 rounded-lg uppercase font-bold transition-all ${
                    viewMode === 'hex' ? 'bg-[#F4B728] text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  HEX
                </button>
              </div>
            </div>

            <div className="relative group">
              <pre className="p-4 rounded-2xl bg-black border border-[#F4B728]/30 font-mono text-xs text-[#F4B728] overflow-x-auto break-all max-h-48 scrollbar-thin font-bold">
                {viewMode === 'utf8' ? displayPayload : hexPayload}
              </pre>

              <button
                onClick={handleCopyPayload}
                className="absolute top-3 right-3 p-2 rounded-xl bg-black/80 border border-[#F4B728]/30 text-gray-300 hover:text-white hover:border-[#F4B728]"
                title="Copy calldata"
              >
                {copiedPayload ? <Check className="h-4 w-4 text-[#00E599]" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            <div className="text-[11px] font-mono text-gray-400 flex items-center justify-between pt-1">
              <span>{t('mint_encoding')} {viewMode === 'utf8' ? 'JSON schema' : 'Raw bytecode'}</span>
              <span className="text-[#F4B728] font-bold">{new TextEncoder().encode(rawPayload).length} bytes</span>
            </div>
          </div>

          {/* Official Noir Download Banner */}
          <div className="p-5 rounded-2xl bg-[#F4B728]/10 border border-[#F4B728]/30 flex items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-3">
              <img src="/noir-logo.svg" alt="Noir" className="h-8 w-8 object-contain" />
              <div>
                <span className="font-bold text-white block">Noir Wallet (zkNoir)</span>
                <span className="text-[10px] text-gray-400 block">Chrome Extension ID: mfoghjbpfanob...</span>
              </div>
            </div>

            <a
              href="https://chromewebstore.google.com/detail/noir-wallet/mfoghjbpfanobmnoemoepenjjcmfpmdn"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#F4B728] text-black font-bold uppercase text-[10px] flex items-center gap-1 shadow-md hover:bg-[#FFD15C]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Extension</span>
            </a>
          </div>

          {/* Recent Inscription Activity */}
          <div className="cyber-bento p-6 space-y-4 border border-[#F4B728]/25 relative">
            <div className="flex items-center justify-between border-b border-[#F4B728]/20 pb-3 font-mono text-xs">
              <span className="font-bold text-white uppercase flex items-center gap-1.5">
                <History className="h-4 w-4 text-[#F4B728]" />
                {t('mint_recent_title')}
              </span>
              <span className="text-[10px] text-[#F4B728] font-bold">{t('mint_live_stream')}</span>
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {mintTxs.slice(0, 8).map((tx) => (
                <div
                  key={tx.id}
                  className="p-3 rounded-xl bg-black/60 border border-[#F4B728]/15 flex items-center justify-between font-mono text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="text-white font-bold flex items-center gap-2">
                      <span>+{tx.amt} {tx.tick}</span>
                      <span className="text-[10px] text-gray-400 font-normal">
                        by {tx.from.startsWith('u1') ? `${tx.from.slice(0, 8)}...${tx.from.slice(-4)}` : `${tx.from.slice(0, 7)}...${tx.from.slice(-4)}`}
                      </span>
                    </div>
                    <div className="text-[10px] text-gray-500 truncate max-w-[200px]">
                      {tx.txHash}
                    </div>
                  </div>

                  <span className="text-[10px] text-gray-400 font-bold">
                    {formatRelativeTime(tx.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default function MintPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#F4B728]">
        Loading Zcash Mint Engine...
      </div>
    }>
      <MintPageContent />
    </Suspense>
  );
}
