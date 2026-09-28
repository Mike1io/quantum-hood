'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Zap, 
  Flame, 
  Layers, 
  ShieldCheck, 
  Cpu, 
  Activity, 
  ArrowRight, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  Terminal, 
  Coins, 
  BarChart3, 
  Search, 
  Sliders, 
  Lock,
  Send,
  Database,
  ArrowUpRight,
  Shield,
  Download,
  CheckCircle2,
  Radio,
  FileCode2,
  RefreshCw,
  TrendingUp,
  Boxes,
  Globe,
  Code2,
  Server,
  Workflow,
  Gauge,
  HelpCircle,
  Users,
  CheckSquare,
  Info
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import { useSolanaWallet } from '@/components/noir-wallet-context';

export default function HomePage() {
  const { tokens, transactions } = useInscriptions();
  const { t } = useLanguage();
  const { isConnected, connect, openInstallModal, address } = useSolanaWallet();
  const explorerUrl = 'https://solscan.io';
  const SOLANA_ORG_URL = 'https://solana.com/';

  const FOMO_CA = '6k1zDFcuNZyYGfanzHcG16gNEV4u2pc5BDmJY5kApump';
  const [heroCaCopied, setHeroCaCopied] = useState(false);

  // Interactive Playground state
  const [studioTab, setStudioTab] = useState<'deploy' | 'mint' | 'transfer'>('deploy');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyHeroCA = () => {
    navigator.clipboard.writeText(FOMO_CA);
    setHeroCaCopied(true);
    setTimeout(() => setHeroCaCopied(false), 2000);
  };

  // Deploy simulator state
  const [deployTick, setDeployTick] = useState('FOMO');
  const [deploySupply, setDeploySupply] = useState('21000000');
  const [deployLimit, setDeployLimit] = useState('1000');

  // Mint simulator state
  const [mintSimTick, setMintSimTick] = useState('FOMO');
  const [mintSimLimit, setMintSimLimit] = useState('1000');
  const [mintSimRepeat, setMintSimRepeat] = useState(10);

  // Transfer simulator state
  const [transferSimTick, setTransferSimTick] = useState('FOMO');
  const [transferSimAmt, setTransferSimAmt] = useState('5000');
  const [transferSimTo, setTransferSimTo] = useState('FYLDXc7zGSVEFN1JEYem4Y1hZx3VWH7bh7EHb9hjoyyG');

  // Mint filter state
  const [mintFilter, setMintFilter] = useState<'all' | 'hot'>('all');

  // Reliable tokens list with rich fallback
  const displayTokens = useMemo(() => {
    if (tokens && tokens.length > 0) return tokens;
    return [
      {
        tick: 'FOMO',
        max: '21000000',
        lim: '1000',
        minted: '19141500', // 91.15%
        holders: 184,
        creator: 'FomoGenesis11111111111111111111111111111111',
        txHash: '5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 7,
      },
      {
        tick: 'SOL',
        max: '42000000',
        lim: '100',
        minted: '17963400', // 42.77%
        holders: 142,
        creator: 'SolanaGenesis11111111111111111111111111111',
        txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKe',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 4,
      },
      {
        tick: 'BONK',
        max: '100000000',
        lim: '5000',
        minted: '300000', // 0.3%
        holders: 210,
        creator: 'BonkSolana11111111111111111111111111111111',
        txHash: '2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3,
      },
      {
        tick: 'WIF',
        max: '21000000',
        lim: '1000',
        minted: '63000', // 0.3%
        holders: 160,
        creator: 'WifHatSolana111111111111111111111111111111',
        txHash: '3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 2,
      },
      {
        tick: 'JUP',
        max: '10000000',
        lim: '500',
        minted: '30000', // 0.3%
        holders: 120,
        creator: 'JupiterSolana1111111111111111111111111111',
        txHash: '1gH3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF',
        timestamp: Date.now() - 1000 * 60 * 60 * 18,
      }
    ];
  }, [tokens]);

  const fomoToken = useMemo(() => displayTokens.find((t) => t.tick.toUpperCase() === 'FOMO') || displayTokens[0], [displayTokens]);
  const fomoMinted = fomoToken ? Number(fomoToken.minted) : 19141500;
  const fomoMax = fomoToken ? Number(fomoToken.max) : 21000000;
  const fomoPct = ((fomoMinted / fomoMax) * 100).toFixed(2);
  const fomoRemaining = fomoMax - fomoMinted;

  const cleanDeployTick = deployTick.trim().toUpperCase() || '____';
  const deployPayload = `{\n  "p": "spl-20",\n  "op": "deploy",\n  "tick": "${cleanDeployTick}",\n  "max": "${deploySupply || '21000000'}",\n  "lim": "${deployLimit || '1000'}"\n}`;

  const mintPayload = mintSimRepeat > 1
    ? `{\n  "p": "spl-20",\n  "op": "mint",\n  "tick": "${mintSimTick.toUpperCase()}",\n  "amt": "${mintSimLimit}",\n  "repeat": ${mintSimRepeat}\n}`
    : `{\n  "p": "spl-20",\n  "op": "mint",\n  "tick": "${mintSimTick.toUpperCase()}",\n  "amt": "${mintSimLimit}"\n}`;

  const transferPayload = `{\n  "p": "spl-20",\n  "op": "transfer",\n  "tick": "${transferSimTick.toUpperCase()}",\n  "amt": "${transferSimAmt}"\n}`;

  const filteredTokens = useMemo(() => {
    if (mintFilter === 'hot') {
      return displayTokens.filter((t) => t.tick.toUpperCase() === 'FOMO');
    }
    return displayTokens;
  }, [displayTokens, mintFilter]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="relative min-h-screen text-[#f3f7fa] overflow-hidden z-10">

      {/* ═══════════════════════════════════════════════════════
          HERO SECTION (FOMO / SOLANA STYLE WITH LIVE RADAR)
         ═══════════════════════════════════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 px-4 sm:px-8 border-b border-[#1c2738] overflow-hidden">
        {/* Radial Hero Glow & Grid Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(153,69,255,0.22)_0%,rgba(20,241,149,0.14)_35%,transparent_70%)] pointer-events-none" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#9945FF]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#14F195]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-[1400px] mx-auto w-full z-10">
          
          {/* Top Live Network Telemetry Strip */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <a
              href="https://x.com/fomo"
              target="_blank"
              rel="noopener noreferrer"
              className="hud-pill border-[#14F195]/40 hover:border-[#14F195] bg-[#111722]/90 text-[#f3f7fa] hover:text-[#14F195] transition-all group cursor-pointer shadow-lg"
              title="Powered by FOMO (https://x.com/fomo)"
            >
              <Flame className="w-3.5 h-3.5 text-[#14F195] group-hover:scale-110 transition-transform" />
              <span className="text-[#8ba3c7] group-hover:text-gray-200">Powered by</span>
              <span className="font-bold text-[#14F195] flex items-center gap-1">
                FOMO
                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3 h-3 fill-current ml-0.5" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </span>
            </a>

            {/* CA Copy Telemetry Pill */}
            <button
              type="button"
              onClick={copyHeroCA}
              className="hud-pill border-[#14F195]/40 hover:border-[#14F195] bg-[#111722]/90 text-[#f3f7fa] transition-all group cursor-pointer shadow-lg flex items-center gap-2"
              title="Click to copy FOMO Contract Address (CA)"
            >
              <span className="w-2 h-2 rounded-full bg-[#14F195] animate-pulse" />
              <span className="text-[#14F195] font-bold">CA:</span>
              <span className="text-gray-300 group-hover:text-white font-mono">{`${FOMO_CA.slice(0, 6)}...${FOMO_CA.slice(-6)}`}</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#14F195]/20 text-[#14F195] group-hover:bg-[#14F195] group-hover:text-black transition-all">
                {heroCaCopied ? 'COPIED!' : 'COPY'}
              </span>
            </button>

            <div className="hud-pill">
              <span className="w-2 h-2 rounded-full bg-[#14F195] animate-ping" />
              <span>{t('home_telemetry_mainnet')}</span>
            </div>
            <div className="hud-pill border-[#9945FF]/40 text-[#b5c4d6]">
              <span className="text-[#9945FF] font-bold">SPL-20</span> {t('home_telemetry_spec')}
            </div>
            <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-gray-400 bg-[#111722]/80 px-3 py-1 rounded-full border border-[#1c2738]">
              <Activity className="w-3.5 h-3.5 text-[#14F195]" />
              <span>{t('home_telemetry_block_time')} <strong className="text-white">~400ms</strong></span>
              <span className="text-gray-600">•</span>
              <span>{t('home_telemetry_gas')} <strong className="text-[#14F195]">&lt; $0.0005</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Hero Typography & Actions (7 Cols) */}
            <div className="lg:col-span-7 space-y-8">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-[1.05]">
                {t('home_hero_title_1')}<br />
                <span className="gradient-text-base neon-text-glow">{t('home_hero_title_accent')}</span><br />
                <span className="text-white">{t('home_hero_title_2')}</span>
              </h1>

              <p className="text-[18px] sm:text-[20px] leading-[1.65] text-[#b5c4d6] max-w-[660px] font-sans">
                {t('home_hero_lede')}
              </p>

              {/* Primary Action Buttons (Tier 1) */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link 
                  href="/mint" 
                  className="btn-sol-primary flex items-center gap-2.5 !py-3.5 !px-6 text-sm font-mono font-bold tracking-wide shadow-[0_0_25px_rgba(20,241,149,0.35)] hover:shadow-[0_0_35px_rgba(20,241,149,0.5)] transition-all group"
                >
                  <Zap className="w-4 h-4 text-black fill-current group-hover:scale-110 transition-transform" />
                  <span>{t('home_btn_mint')}</span>
                  <span className="font-sans ml-0.5 group-hover:translate-x-1 transition-transform">→</span>
                </Link>

                <button
                  onClick={openInstallModal}
                  type="button"
                  className={`btn-sol-secondary flex items-center gap-2.5 !py-3.5 !px-5 text-sm font-mono cursor-pointer transition-all ${
                    isConnected 
                      ? 'border-[#14F195]/40 text-[#14F195] bg-[#14F195]/5' 
                      : 'hover:border-[#9945FF]/80 text-[#f3f7fa]'
                  }`}
                >
                  <img src="/phantom-logo.svg" alt="Solana Wallets" className="w-4 h-4 object-contain rounded-md" />
                  <span>{isConnected ? (t('nav_wallet') + ' Connected') : t('nav_connect_wallet')}</span>
                  {isConnected && <span className="w-2 h-2 rounded-full bg-[#14F195] animate-ping ml-1" />}
                </button>
              </div>

              {/* Ecosystem & Social Toolbar (Tier 2) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {/* CA Direct Action Button */}
                <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#111722]/90 border border-[#14F195]/35 shadow-sm">
                  <button
                    type="button"
                    onClick={copyHeroCA}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#06080A] hover:bg-[#14F195]/10 text-xs font-mono text-gray-300 hover:text-white transition-all cursor-pointer"
                    title={`Copy Contract Address: ${FOMO_CA}`}
                  >
                    <span className="font-bold text-[#14F195]">CA:</span>
                    <span className="text-gray-300 select-all">{`${FOMO_CA.slice(0, 8)}...${FOMO_CA.slice(-8)}`}</span>
                    {heroCaCopied ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
                  </button>
                  <a
                    href={`https://fomo.family/tokens/solana/${FOMO_CA}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg bg-[#FF007A]/20 hover:bg-[#FF007A]/35 text-[#ff77b4] hover:text-white text-xs font-mono font-bold transition-all flex items-center gap-1"
                    title="View on FOMO Family"
                  >
                    <Flame className="w-3 h-3 text-[#FF007A]" />
                    <span>fomo.family</span>
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </a>
                  <a
                    href={`https://pump.fun/coin/${FOMO_CA}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg bg-[#9945FF]/20 hover:bg-[#9945FF]/35 text-[#d8b4fe] hover:text-white text-xs font-mono font-bold transition-all flex items-center gap-1"
                    title="Trade on Pump.fun"
                  >
                    <span>Pump.fun</span>
                    <ExternalLink className="w-3 h-3 opacity-80" />
                  </a>
                </div>

                <a
                  href="https://x.com/fomo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111722]/80 border border-[#14F195]/30 hover:border-[#14F195] hover:bg-[#14F195]/10 text-xs font-mono text-[#f3f7fa] transition-all group shadow-sm"
                  title="Powered by FOMO on X (https://x.com/fomo)"
                >
                  <Flame className="w-3.5 h-3.5 text-[#14F195] group-hover:scale-110 transition-transform" />
                  <span className="text-[#8ba3c7] group-hover:text-gray-200">Powered by</span>
                  <span className="font-bold text-[#14F195]">FOMO</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3 h-3 fill-current text-gray-400 group-hover:text-[#14F195] transition-colors ml-0.5" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href="https://x.com/FomoScription"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111722]/80 border border-[#1c2738] hover:border-[#9945FF]/60 hover:bg-[#9945FF]/10 text-xs font-mono text-[#b5c4d6] hover:text-white transition-all group shadow-sm"
                  title="Follow @FomoScription on X"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3.5 h-3.5 fill-current text-[#9945FF] group-hover:scale-110 transition-transform" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span className="font-semibold">@FomoScription</span>
                </a>

                <Link
                  href="/docs"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111722]/80 border border-[#1c2738] hover:border-gray-500 hover:bg-[#182232] text-xs font-mono text-[#6e84a3] hover:text-white transition-all shadow-sm"
                  title="View Technical Documentation"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#6e84a3]" />
                  <span>{t('nav_docs')}</span>
                </Link>
              </div>

              {/* Verified Trust Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-4 font-mono text-xs text-gray-400">
                <div className="flex items-center gap-1.5 text-gray-300">
                  <ShieldCheck className="w-4 h-4 text-[#14F195]" />
                  <span>{t('home_trust_calldata')}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-300">
                  <Cpu className="w-4 h-4 text-[#9945FF]" />
                  <span>{t('home_trust_tps')}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-300">
                  <Lock className="w-4 h-4 text-[#00FFA3]" />
                  <span>{t('home_trust_safe')}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic $FOMO Genesis Radar Card (5 Cols) */}
            <div className="lg:col-span-5">
              <div className="relative p-6 sm:p-7 rounded-[24px] bg-[#0c121c]/90 border border-[#1c2738] shadow-[0_0_50px_rgba(20,241,149,0.12)] space-y-6 overflow-hidden backdrop-blur-xl">
                
                {/* Glow Background Gradient */}
                <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#14F195]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#9945FF]/20 rounded-full blur-3xl pointer-events-none" />

                {/* Card Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[#1c2738]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-black border border-[#14F195]/40 flex items-center justify-center text-[#14F195] font-black font-mono text-lg shadow-[0_0_15px_rgba(20,241,149,0.3)]">
                      $F
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-black text-xl text-white tracking-tight">$FOMO</span>
                        <span className="hud-pill py-0.5 px-2 text-[9px] font-bold bg-[#14F195]/10 border-[#14F195]/30 text-[#14F195]">
                          {t('hero_card_genesis_badge')}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-gray-400">{t('hero_card_standard')}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-[#14F195] text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-[#14F195]/10 border border-[#14F195]/30">
                    <Radio className="w-3.5 h-3.5 animate-pulse" />
                    <span>{t('hero_card_minting')}</span>
                  </div>
                </div>

                {/* Progress Radar Display */}
                <div className="p-5 rounded-2xl bg-[#06080a] border border-[#1c2738] space-y-3 font-mono">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-[#14F195]" />
                      {t('hero_card_circulating_progress')}
                    </span>
                    <span className="text-[#14F195] font-black text-lg">{fomoPct}%</span>
                  </div>

                  {/* Glowing Progress Bar */}
                  <div className="h-3.5 w-full bg-[#111722] rounded-full overflow-hidden border border-[#1c2738] p-0.5 relative">
                    <div
                      className="h-full bg-gradient-to-r from-[#9945FF] via-[#14F195] to-[#00FFA3] rounded-full relative shadow-[0_0_15px_rgba(20,241,149,0.6)] transition-all duration-1000"
                      style={{ width: `${Math.max(Number(fomoPct), 1.2)}%` }}
                    />
                  </div>

                  {/* 3 Metrics Mini Bento */}
                  <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[10px]">
                    <div className="p-2 rounded-xl bg-[#111722] border border-[#1c2738]/80">
                      <span className="block text-gray-500 uppercase">{t('hero_card_minted')}</span>
                      <strong className="text-white font-bold text-xs">{fomoMinted.toLocaleString()}</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-[#111722] border border-[#1c2738]/80">
                      <span className="block text-gray-500 uppercase">{t('hero_card_remaining')}</span>
                      <strong className="text-[#00FFA3] font-bold text-xs">{fomoRemaining.toLocaleString()}</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-[#111722] border border-[#1c2738]/80">
                      <span className="block text-gray-500 uppercase">{t('hero_card_max_cap')}</span>
                      <strong className="text-white font-bold text-xs">{fomoMax.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>

                {/* Token Spec Summary */}
                <div className="space-y-2 font-mono text-xs text-gray-400">
                  <div className="flex justify-between py-1 border-b border-[#1c2738]/60">
                    <span>{t('hero_card_lim_per_op')}</span>
                    <strong className="text-white">1,000 $FOMO</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#1c2738]/60">
                    <span>{t('hero_card_unique_holders')}</span>
                    <strong className="text-[#14F195]">{fomoToken.holders} wallets</strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>{t('hero_card_fair_launch')}</span>
                    <strong className="text-[#00FFA3]">{t('hero_card_fair_launch_val')}</strong>
                  </div>
                </div>

                {/* Direct Action */}
                <Link
                  href="/mint?tick=FOMO"
                  className="btn-sol-primary w-full py-3.5 text-center flex items-center justify-center gap-2 text-xs font-mono font-black uppercase tracking-wider"
                >
                  <Flame className="w-4 h-4 text-black fill-current" />
                  <span>{t('hero_card_btn_inscribe')}</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 01 / PROTOCOL SPECIFICATION & ARCHITECTURE
         ═══════════════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-24 sm:py-28" id="about">
        <div className="mb-14 max-w-[800px]">
          <div className="font-mono text-xs font-bold text-[#14F195] uppercase tracking-widest mb-2">{t('sec_01_num')}</div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">{t('sec_01_heading')}</h2>
          <p className="text-lg text-[#b5c4d6] mt-3">
            {t('sec_01_desc')}
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="p-7 bg-[#111722] border border-[#1c2738] rounded-2xl hover:border-[#14F195]/40 transition-all space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-[#14F195]/10 border border-[#14F195]/30 flex items-center justify-center text-[#14F195]">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-white">{t('sec_01_card1_title')}</h3>
            <p className="text-sm text-[#b5c4d6] leading-relaxed">
              {t('sec_01_card1_desc')}
            </p>
          </div>

          <div className="p-7 bg-[#111722] border border-[#1c2738] rounded-2xl hover:border-[#9945FF]/40 transition-all space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-[#9945FF]/10 border border-[#9945FF]/30 flex items-center justify-center text-[#9945FF]">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-white">{t('sec_01_card2_title')}</h3>
            <p className="text-sm text-[#b5c4d6] leading-relaxed">
              {t('sec_01_card2_desc')}
            </p>
          </div>

          <div className="p-7 bg-[#111722] border border-[#1c2738] rounded-2xl hover:border-[#00FFA3]/40 transition-all space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-[#00FFA3]/10 border border-[#00FFA3]/30 flex items-center justify-center text-[#00FFA3]">
              <Gauge className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-white">{t('sec_01_card3_title')}</h3>
            <p className="text-sm text-[#b5c4d6] leading-relaxed">
              {t('sec_01_card3_desc')}
            </p>
          </div>

          <div className="p-7 bg-[#111722] border border-[#1c2738] rounded-2xl hover:border-[#FF007A]/40 transition-all space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-[#FF007A]/10 border border-[#FF007A]/30 flex items-center justify-center text-[#FF007A]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-white">{t('sec_01_card4_title')}</h3>
            <p className="text-sm text-[#b5c4d6] leading-relaxed">
              {t('sec_01_card4_desc')}
            </p>
          </div>
        </div>

        {/* Technical Comparison Matrix */}
        <div className="p-8 bg-[#0c121c] border border-[#1c2738] rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight">{t('matrix_title')}</h3>
              <p className="text-sm text-gray-400">{t('matrix_sub')}</p>
            </div>
            <span className="hud-pill py-1 px-3 text-xs font-mono font-bold text-[#14F195] border-[#14F195]/40 bg-[#14F195]/10">
              {t('matrix_badge')}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-[#111722] text-gray-400 uppercase text-[11px] border-b border-[#1c2738]">
                <tr>
                  <th className="py-3.5 px-5">{t('matrix_th_metric')}</th>
                  <th className="py-3.5 px-5 text-[#14F195] font-bold">{t('matrix_th_solana')}</th>
                  <th className="py-3.5 px-5 text-gray-400">{t('matrix_th_btc')}</th>
                  <th className="py-3.5 px-5 text-gray-400">{t('matrix_th_eth')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1c2738]/60 text-gray-300">
                <tr className="hover:bg-[#182232]/50">
                  <td className="py-3.5 px-5 font-bold text-white">{t('matrix_row1_lbl')}</td>
                  <td className="py-3.5 px-5 text-[#14F195] font-bold">{t('matrix_row1_sol')}</td>
                  <td className="py-3.5 px-5 text-gray-400">{t('matrix_row1_btc')}</td>
                  <td className="py-3.5 px-5 text-gray-400">{t('matrix_row1_eth')}</td>
                </tr>
                <tr className="hover:bg-[#182232]/50">
                  <td className="py-3.5 px-5 font-bold text-white">{t('matrix_row2_lbl')}</td>
                  <td className="py-3.5 px-5 text-[#14F195] font-bold">{t('matrix_row2_sol')}</td>
                  <td className="py-3.5 px-5 text-gray-400">$10.00 – $75.00</td>
                  <td className="py-3.5 px-5 text-gray-400">$3.00 – $25.00</td>
                </tr>
                <tr className="hover:bg-[#182232]/50">
                  <td className="py-3.5 px-5 font-bold text-white">{t('matrix_row3_lbl')}</td>
                  <td className="py-3.5 px-5 text-[#14F195] font-bold">{t('matrix_row3_sol')}</td>
                  <td className="py-3.5 px-5 text-gray-400">{t('matrix_row3_btc')}</td>
                  <td className="py-3.5 px-5 text-gray-400">{t('matrix_row3_eth')}</td>
                </tr>
                <tr className="hover:bg-[#182232]/50">
                  <td className="py-3.5 px-5 font-bold text-white">{t('matrix_row4_lbl')}</td>
                  <td className="py-3.5 px-5 text-[#14F195] font-bold">{t('matrix_row4_sol')}</td>
                  <td className="py-3.5 px-5 text-gray-400">~7 TPS</td>
                  <td className="py-3.5 px-5 text-gray-400">~15 – 30 TPS</td>
                </tr>
                <tr className="hover:bg-[#182232]/50">
                  <td className="py-3.5 px-5 font-bold text-white">{t('matrix_row5_lbl')}</td>
                  <td className="py-3.5 px-5 text-[#14F195] font-bold">{t('matrix_row5_sol')}</td>
                  <td className="py-3.5 px-5 text-gray-400">{t('matrix_row5_btc')}</td>
                  <td className="py-3.5 px-5 text-gray-400">{t('matrix_row5_eth')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 02 / INTERACTIVE INSCRIPTION STUDIO (PLAYGROUND)
         ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#090d14] border-t border-b border-[#1c2738] py-24 sm:py-28" id="studio">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[800px]">
              <div className="font-mono text-xs font-bold text-[#14F195] uppercase tracking-widest mb-2">{t('studio_badge')}</div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">{t('studio_title')}</h2>
              <p className="text-lg text-[#b5c4d6] mt-3">
                {t('studio_sub')}
              </p>
            </div>

            {/* Studio Mode Selector Tabs */}
            <div className="flex items-center p-1 bg-[#111722] border border-[#1c2738] rounded-xl font-mono text-xs">
              <button
                onClick={() => setStudioTab('deploy')}
                className={`px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                  studioTab === 'deploy' ? 'bg-[#14F195] text-black shadow-[0_0_10px_rgba(20,241,149,0.3)]' : 'text-gray-400 hover:text-white'
                }`}
              >
                {t('studio_tab_deploy')}
              </button>
              <button
                onClick={() => setStudioTab('mint')}
                className={`px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                  studioTab === 'mint' ? 'bg-[#14F195] text-black shadow-[0_0_10px_rgba(20,241,149,0.3)]' : 'text-gray-400 hover:text-white'
                }`}
              >
                {t('studio_tab_mint')}
              </button>
              <button
                onClick={() => setStudioTab('transfer')}
                className={`px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                  studioTab === 'transfer' ? 'bg-[#14F195] text-black shadow-[0_0_10px_rgba(20,241,149,0.3)]' : 'text-gray-400 hover:text-white'
                }`}
              >
                {t('studio_tab_transfer')}
              </button>
            </div>
          </div>

          {/* Interactive Playground Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Interactive Controls */}
            <div className="lg:col-span-6 p-7 bg-[#111722] border border-[#1c2738] rounded-2xl space-y-6">
              
              {studioTab === 'deploy' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#14F195] font-bold">
                    <FileCode2 className="w-4 h-4" />
                    <span>{t('studio_deploy_heading')}</span>
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-gray-400 uppercase mb-1">{t('studio_deploy_lbl_tick')}</label>
                    <input
                      type="text"
                      maxLength={8}
                      value={deployTick}
                      onChange={(e) => setDeployTick(e.target.value.toUpperCase())}
                      className="w-full bg-[#06080a] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono uppercase font-bold focus:outline-none focus:border-[#14F195]"
                      placeholder="e.g. FOMO, SOL"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-gray-400 uppercase mb-1">{t('studio_deploy_lbl_max')}</label>
                    <input
                      type="number"
                      value={deploySupply}
                      onChange={(e) => setDeploySupply(e.target.value)}
                      className="w-full bg-[#06080a] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono focus:outline-none focus:border-[#14F195]"
                      placeholder="21000000"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-gray-400 uppercase mb-1">{t('studio_deploy_lbl_lim')}</label>
                    <input
                      type="number"
                      value={deployLimit}
                      onChange={(e) => setDeployLimit(e.target.value)}
                      className="w-full bg-[#06080a] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono focus:outline-none focus:border-[#14F195]"
                      placeholder="1000"
                    />
                  </div>
                  <Link href="/deploy" className="btn-sol-primary w-full text-center block mt-2">
                    {t('studio_btn_deploy_full')}
                  </Link>
                </div>
              )}

              {studioTab === 'mint' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#14F195] font-bold">
                    <Zap className="w-4 h-4" />
                    <span>{t('studio_mint_heading')}</span>
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-gray-400 uppercase mb-1">{t('studio_mint_lbl_tick')}</label>
                    <input
                      type="text"
                      value={mintSimTick}
                      onChange={(e) => setMintSimTick(e.target.value.toUpperCase())}
                      className="w-full bg-[#06080a] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono uppercase font-bold focus:outline-none focus:border-[#14F195]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-gray-400 uppercase mb-1">{t('studio_mint_lbl_multiplier')} ({mintSimRepeat}x Ops)</label>
                    <input
                      type="range"
                      min={1}
                      max={500}
                      value={mintSimRepeat}
                      onChange={(e) => setMintSimRepeat(Number(e.target.value))}
                      className="w-full accent-[#14F195] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] font-mono text-gray-500 mt-1">
                      <span>1x (Single)</span>
                      <span>50x</span>
                      <span>250x</span>
                      <span>500x (Turbo Max)</span>
                    </div>
                  </div>
                  <div className="p-3 bg-[#06080a] rounded-xl border border-[#1c2738] flex justify-between items-center text-xs font-mono">
                    <span className="text-gray-400">{t('studio_mint_total_minted')}</span>
                    <strong className="text-[#14F195] font-bold">{(Number(mintSimLimit) * mintSimRepeat).toLocaleString()} {mintSimTick}</strong>
                  </div>
                  <Link href={`/mint?tick=${mintSimTick}`} className="btn-sol-primary w-full text-center block mt-2">
                    {t('studio_btn_mint_full')}
                  </Link>
                </div>
              )}

              {studioTab === 'transfer' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#14F195] font-bold">
                    <Send className="w-4 h-4" />
                    <span>{t('studio_transfer_heading')}</span>
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-gray-400 uppercase mb-1">{t('studio_transfer_lbl_tick')}</label>
                    <input
                      type="text"
                      value={transferSimTick}
                      onChange={(e) => setTransferSimTick(e.target.value.toUpperCase())}
                      className="w-full bg-[#06080a] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono uppercase font-bold focus:outline-none focus:border-[#14F195]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-gray-400 uppercase mb-1">{t('studio_transfer_lbl_amt')}</label>
                    <input
                      type="number"
                      value={transferSimAmt}
                      onChange={(e) => setTransferSimAmt(e.target.value)}
                      className="w-full bg-[#06080a] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono focus:outline-none focus:border-[#14F195]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-gray-400 uppercase mb-1">{t('studio_transfer_lbl_to')}</label>
                    <input
                      type="text"
                      value={transferSimTo}
                      onChange={(e) => setTransferSimTo(e.target.value)}
                      className="w-full bg-[#06080a] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono text-xs focus:outline-none focus:border-[#14F195]"
                    />
                  </div>
                  <Link href="/transfer" className="btn-sol-primary w-full text-center block mt-2">
                    {t('studio_btn_transfer_full')}
                  </Link>
                </div>
              )}

            </div>

            {/* Right Column: Live Inscription Code Preview */}
            <div className="lg:col-span-6 bg-[#06080a] border border-[#1c2738] rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#1c2738] bg-[#0d1117]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="font-mono text-xs text-gray-400 ml-2">spl20_payload.json</span>
                </div>

                <button
                  onClick={() => handleCopy(studioTab === 'deploy' ? deployPayload : studioTab === 'mint' ? mintPayload : transferPayload, 'studio')}
                  className="flex items-center gap-1.5 text-[11px] font-mono text-gray-400 hover:text-[#14F195] transition-colors cursor-pointer"
                >
                  {copiedCode === 'studio' ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode === 'studio' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <pre className="p-6 font-mono text-xs sm:text-sm leading-relaxed text-[#14F195] bg-[#06080a] overflow-x-auto whitespace-pre-wrap">
                {studioTab === 'deploy' && deployPayload}
                {studioTab === 'mint' && mintPayload}
                {studioTab === 'transfer' && transferPayload}
              </pre>

              {/* Protocol Specs Bar */}
              <div className="border-t border-[#1c2738] p-5 bg-[#0a0e14] space-y-2 font-mono text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>{t('studio_spec_version')}</span>
                  <strong className="text-white">{t('studio_spec_version_val')}</strong>
                </div>
                <div className="flex justify-between">
                  <span>{t('studio_spec_bytes')}</span>
                  <strong className="text-[#00FFA3]">
                    {new Blob([studioTab === 'deploy' ? deployPayload : studioTab === 'mint' ? mintPayload : transferPayload]).size} Bytes
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>{t('studio_spec_gas')}</span>
                  <strong className="text-[#14F195] font-bold">&lt; 0.000005 SOL ($0.0007)</strong>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 03 / LIVE MINTS GRID & TOKEN LAUNCHPAD
         ═══════════════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-24 sm:py-28" id="mint">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-[800px]">
            <div className="font-mono text-xs font-bold text-[#14F195] uppercase tracking-widest mb-2">{t('sec_04_num')}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">{t('sec_04_title')}</h2>
            <p className="text-lg text-[#b5c4d6] mt-3">{t('sec_04_sub')}</p>
          </div>

          {/* Filter Bar Chips */}
          <div className="flex gap-2">
            <button
              onClick={() => setMintFilter('all')}
              className={`px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer ${
                mintFilter === 'all'
                  ? 'bg-[#14F195] text-black font-bold shadow-[0_0_15px_rgba(20,241,149,0.3)]'
                  : 'bg-transparent border border-[#2a3b54] text-[#b5c4d6] hover:text-[#f3f7fa]'
              }`}
            >
              {t('sec_04_filter_all')}
            </button>
            <button
              onClick={() => setMintFilter('hot')}
              className={`px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer ${
                mintFilter === 'hot'
                  ? 'bg-[#14F195] text-black font-bold shadow-[0_0_15px_rgba(20,241,149,0.3)]'
                  : 'bg-transparent border border-[#2a3b54] text-[#b5c4d6] hover:text-[#f3f7fa]'
              }`}
            >
              {t('sec_04_filter_genesis')}
            </button>
          </div>
        </div>

        {/* Mint Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTokens.map((token) => {
            const isFOMO = token.tick.toUpperCase() === 'FOMO';
            const cur = Number(token.minted);
            const max = Number(token.max);
            const pct = ((cur / max) * 100).toFixed(2);

            return (
              <div
                key={token.tick}
                className="bg-[#111722] border border-[#1c2738] rounded-2xl p-6 hover:bg-[#182232] hover:border-[#14F195]/40 transition-all space-y-5 shadow-xl group relative overflow-hidden"
              >
                {/* Glow for Genesis */}
                {isFOMO && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#14F195]/10 rounded-full blur-2xl pointer-events-none" />
                )}

                <div className="flex items-center justify-between">
                  <div className="font-mono text-xl font-bold flex items-center gap-2 text-white">
                    <span>${token.tick}</span>
                    {isFOMO && (
                      <span className="font-mono text-[9px] text-[#14F195] bg-[#14F195]/10 border border-[#14F195]/30 px-1.5 py-0.5 rounded font-bold flex items-center gap-1">
                        <Flame className="w-3 h-3 text-[#FF007A]" />
                        {t('sec_04_genesis_tag')}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 border border-[#2a3b54] text-[#14F195] rounded-md font-bold">
                    SPL-20
                  </span>
                </div>

                {/* Progress Wrap */}
                <div className="space-y-2 font-mono text-xs">
                  <div className="h-2.5 bg-[#1c2738] rounded-full overflow-hidden p-0.5">
                    <div
                      className="h-full bg-gradient-to-r from-[#9945FF] via-[#14F195] to-[#00FFA3] rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(Number(pct), 1.5)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[#b5c4d6] text-[11px]">
                    <span>{t('sec_04_progress')}</span>
                    <span className="text-[#14F195] font-bold">{pct}%</span>
                  </div>
                </div>

                {/* Meta Details */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#1c2738] font-mono text-xs">
                  <div>
                    <span className="text-[#6e84a3] text-[10px] block uppercase">{t('sec_04_limit')}</span>
                    <strong className="text-white font-medium text-[12px]">{Number(token.lim).toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-[#6e84a3] text-[10px] block uppercase">{t('sec_04_holders')}</span>
                    <strong className="text-[#14F195] font-medium text-[12px]">{token.holders}</strong>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[#6e84a3] text-[10px] block uppercase">{t('sec_04_max_cap')}</span>
                    <strong className="text-gray-300 font-medium text-[12px]">{Number(token.max).toLocaleString()} ${token.tick}</strong>
                  </div>
                </div>

                <Link
                  href={`/mint?tick=${token.tick}`}
                  className="block w-full py-3 text-center font-mono text-xs border border-[#14F195]/40 rounded-xl text-white bg-[#14F195]/10 hover:bg-[#14F195] hover:text-black transition-all font-bold tracking-wider uppercase"
                >
                  {t('sec_04_btn_mint')}
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/mint" className="btn-sol-secondary">
            {t('sec_04_btn_full')}
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 04 / MARKETPLACE & P2P SWAPS
         ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#090d14] border-t border-b border-[#1c2738] py-24 sm:py-28" id="trade">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          
          <div className="mb-14 max-w-[800px]">
            <div className="font-mono text-xs font-bold text-[#14F195] uppercase tracking-widest mb-2">{t('sec_05_num')}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">{t('sec_05_title')}</h2>
            <p className="text-lg text-[#b5c4d6] mt-3">{t('sec_05_sub')}</p>
          </div>

          {/* Market Table */}
          <div className="border border-[#1c2738] bg-[#111722] rounded-3xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-[#0d1117] border-b border-[#1c2738] text-[#6e84a3] uppercase text-[11px]">
                  <tr>
                    <th className="py-4 px-6">{t('sec_05_th_tick')}</th>
                    <th className="py-4 px-6">{t('sec_05_th_floor')}</th>
                    <th className="py-4 px-6">{t('sec_05_th_vol')}</th>
                    <th className="py-4 px-6">{t('sec_05_th_change')}</th>
                    <th className="py-4 px-6">{t('sec_05_th_holders')}</th>
                    <th className="py-4 px-6">{t('sec_05_th_supply')}</th>
                    <th className="py-4 px-6 text-right">{t('sec_05_th_action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1c2738] text-[#f3f7fa]">
                  <tr className="hover:bg-[#182232] transition-colors">
                    <td className="py-4 px-6 font-semibold flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#06080A] border border-[#14F195]/50 flex items-center justify-center text-[#14F195] text-xs font-bold shadow-[0_0_10px_rgba(20,241,149,0.3)]">
                        F
                      </div>
                      <div>
                        <span className="font-bold text-white text-sm">FOMO</span>
                        <span className="text-[9px] text-[#14F195] ml-2 px-1.5 py-0.5 border border-[rgba(20,241,149,0.3)] rounded bg-[#14F195]/10">{t('sec_04_genesis_tag')}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-bold text-[#14F195]">0.045 SOL</td>
                    <td className="py-4 px-6">14,280 SOL</td>
                    <td className="py-4 px-6 text-[#14F195] font-bold">+48.8%</td>
                    <td className="py-4 px-6 text-[#b5c4d6]">5,420</td>
                    <td className="py-4 px-6 text-[#b5c4d6]">21,000,000</td>
                    <td className="py-4 px-6 text-right">
                      <Link
                        href="/market"
                        className="inline-block px-4 py-2 border border-[#14F195] rounded-xl text-xs text-black bg-[#14F195] hover:bg-white hover:border-white transition-all font-bold shadow-[0_0_15px_rgba(20,241,149,0.3)]"
                      >
                        {t('sec_05_btn_trade')} FOMO
                      </Link>
                    </td>
                  </tr>

                  <tr className="hover:bg-[#182232] transition-colors">
                    <td className="py-4 px-6 font-semibold flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#06080A] border border-[#9945FF]/50 flex items-center justify-center text-[#9945FF] text-xs font-bold">
                        S
                      </div>
                      <span className="font-bold text-white text-sm">SOL</span>
                    </td>
                    <td className="py-4 px-6 font-bold text-[#14F195]">0.012 SOL</td>
                    <td className="py-4 px-6">8,120 SOL</td>
                    <td className="py-4 px-6 text-[#14F195] font-bold">+18.4%</td>
                    <td className="py-4 px-6 text-[#b5c4d6]">1,420</td>
                    <td className="py-4 px-6 text-[#b5c4d6]">42,000,000</td>
                    <td className="py-4 px-6 text-right">
                      <Link
                        href="/market"
                        className="inline-block px-4 py-2 border border-[#2a3b54] rounded-xl text-xs text-[#f3f7fa] hover:bg-[#14F195] hover:text-black hover:border-[#14F195] transition-all font-bold"
                      >
                        {t('sec_05_btn_trade')} SOL
                      </Link>
                    </td>
                  </tr>

                  <tr className="hover:bg-[#182232] transition-colors">
                    <td className="py-4 px-6 font-semibold flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#06080A] border border-[#FF007A]/50 flex items-center justify-center text-[#FF007A] text-xs font-bold">
                        B
                      </div>
                      <span className="font-bold text-white text-sm">BONK</span>
                    </td>
                    <td className="py-4 px-6 font-bold text-[#14F195]">0.008 SOL</td>
                    <td className="py-4 px-6">5,940 SOL</td>
                    <td className="py-4 px-6 text-[#14F195] font-bold">+12.2%</td>
                    <td className="py-4 px-6 text-[#b5c4d6]">2,180</td>
                    <td className="py-4 px-6 text-[#b5c4d6]">100,000,000</td>
                    <td className="py-4 px-6 text-right">
                      <Link
                        href="/market"
                        className="inline-block px-4 py-2 border border-[#2a3b54] rounded-xl text-xs text-[#f3f7fa] hover:bg-[#14F195] hover:text-black hover:border-[#14F195] transition-all font-bold"
                      >
                        {t('sec_05_btn_trade')} BONK
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/market" className="btn-sol-secondary">
              {t('sec_05_btn_full')}
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 05 / WALLET ECOSYSTEM & ONBOARDING GUIDE
         ═══════════════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-24 sm:py-28" id="wallets">
        <div className="mb-14 max-w-[800px]">
          <div className="font-mono text-xs font-bold text-[#14F195] uppercase tracking-widest mb-2">{t('wallets_badge')}</div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">{t('wallets_title')}</h2>
          <p className="text-lg text-[#b5c4d6] mt-3">
            {t('wallets_sub')}
          </p>
        </div>

        {/* 4 Step Onboarding Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="p-7 bg-[#111722] border border-[#1c2738] rounded-2xl space-y-4 relative">
            <div className="w-8 h-8 rounded-full bg-[#14F195]/20 text-[#14F195] font-mono font-bold flex items-center justify-center text-sm">
              1
            </div>
            <h3 className="font-semibold text-base text-white">{t('wallets_step1_title')}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              {t('wallets_step1_desc')}
            </p>
          </div>

          <div className="p-7 bg-[#111722] border border-[#1c2738] rounded-2xl space-y-4 relative">
            <div className="w-8 h-8 rounded-full bg-[#9945FF]/20 text-[#9945FF] font-mono font-bold flex items-center justify-center text-sm">
              2
            </div>
            <h3 className="font-semibold text-base text-white">{t('wallets_step2_title')}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              {t('wallets_step2_desc')}
            </p>
          </div>

          <div className="p-7 bg-[#111722] border border-[#1c2738] rounded-2xl space-y-4 relative">
            <div className="w-8 h-8 rounded-full bg-[#00FFA3]/20 text-[#00FFA3] font-mono font-bold flex items-center justify-center text-sm">
              3
            </div>
            <h3 className="font-semibold text-base text-white">{t('wallets_step3_title')}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              {t('wallets_step3_desc')}
            </p>
          </div>

          <div className="p-7 bg-[#111722] border border-[#1c2738] rounded-2xl space-y-4 relative">
            <div className="w-8 h-8 rounded-full bg-[#FF007A]/20 text-[#FF007A] font-mono font-bold flex items-center justify-center text-sm">
              4
            </div>
            <h3 className="font-semibold text-base text-white">{t('wallets_step4_title')}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              {t('wallets_step4_desc')}
            </p>
          </div>
        </div>

        {/* Supported Wallets Row */}
        <div className="p-6 bg-[#0c121c] border border-[#1c2738] rounded-2xl flex flex-wrap items-center justify-around gap-6">
          <div className="flex items-center gap-2 text-gray-300 font-mono text-xs">
            <img src="/phantom-logo.svg" alt="Phantom" className="w-6 h-6 object-contain rounded-md" />
            <span className="font-bold">Phantom</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 font-mono text-xs">
            <img src="/solflare-logo.svg" alt="Solflare" className="w-6 h-6 object-contain rounded-md" />
            <span className="font-bold">Solflare</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 font-mono text-xs">
            <img src="/backpack-logo.svg" alt="Backpack" className="w-6 h-6 object-contain rounded-md" />
            <span className="font-bold">Backpack</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 font-mono text-xs">
            <img src="/coinbase-logo.svg" alt="Coinbase" className="w-6 h-6 object-contain rounded-md" />
            <span className="font-bold">Coinbase Wallet</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 font-mono text-xs">
            <img src="/okx-logo.svg" alt="OKX" className="w-6 h-6 object-contain rounded-md" />
            <span className="font-bold">OKX Web3</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 06 / FREQUENTLY ASKED QUESTIONS (FAQ)
         ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#090d14] border-t border-b border-[#1c2738] py-24 sm:py-28" id="faq">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          
          <div className="mb-14 max-w-[800px]">
            <div className="font-mono text-xs font-bold text-[#14F195] uppercase tracking-widest mb-2">{t('sec_06_badge')}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">{t('sec_06_title')}</h2>
            <p className="text-lg text-[#b5c4d6] mt-3">{t('sec_06_sub')}</p>
          </div>

          <div className="max-w-[900px] divide-y divide-[#1c2738] font-sans">
            
            <details className="py-6 group cursor-pointer">
              <summary className="list-none flex items-center justify-between text-lg font-medium text-[#f3f7fa]">
                <span>{t('sec_06_q1')}</span>
                <span className="font-mono text-xl text-[#14F195] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#b5c4d6] leading-relaxed">
                {t('sec_06_a1')}
              </p>
            </details>

            <details className="py-6 group cursor-pointer">
              <summary className="list-none flex items-center justify-between text-lg font-medium text-[#f3f7fa]">
                <span>{t('sec_06_q2')}</span>
                <span className="font-mono text-xl text-[#14F195] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#b5c4d6] leading-relaxed">
                {t('sec_06_a2')}
              </p>
            </details>

            <details className="py-6 group cursor-pointer">
              <summary className="list-none flex items-center justify-between text-lg font-medium text-[#f3f7fa]">
                <span>{t('sec_06_q3')}</span>
                <span className="font-mono text-xl text-[#14F195] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#b5c4d6] leading-relaxed">
                {t('sec_06_a3')}
              </p>
            </details>

            <details className="py-6 group cursor-pointer">
              <summary className="list-none flex items-center justify-between text-lg font-medium text-[#f3f7fa]">
                <span>{t('sec_06_q4')}</span>
                <span className="font-mono text-xl text-[#14F195] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#b5c4d6] leading-relaxed">
                {t('sec_06_a4')}
              </p>
            </details>

            <details className="py-6 group cursor-pointer">
              <summary className="list-none flex items-center justify-between text-lg font-medium text-[#f3f7fa]">
                <span>{t('sec_06_q5')}</span>
                <span className="font-mono text-xl text-[#14F195] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#b5c4d6] leading-relaxed">
                {t('sec_06_a5')}
              </p>
            </details>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 07 / CTA BANNER
         ═══════════════════════════════════════════════════════ */}
      <section className="py-32 px-4 sm:px-8 text-center relative border-t border-[#1c2738] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,241,149,0.12)_0%,rgba(153,69,255,0.08)_40%,transparent_70%)] pointer-events-none" />

        <div className="max-w-[850px] mx-auto relative space-y-6">
          <div className="hud-pill mx-auto mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#14F195]" />
            <span>{t('cta_badge')}</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
            {t('cta_title')}
          </h2>

          <p className="text-[18px] sm:text-[20px] text-[#b5c4d6] max-w-[580px] mx-auto font-sans leading-relaxed">
            {t('cta_sub')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/mint?tick=FOMO" className="btn-sol-primary text-sm font-bold flex items-center gap-2">
              <Zap className="w-4 h-4 text-black fill-current" />
              <span>{t('cta_btn_inscribe_fomo')}</span>
            </Link>

            <Link href="/deploy" className="btn-sol-secondary text-sm font-bold flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-[#14F195]" />
              <span>{t('cta_btn_deploy')}</span>
            </Link>

            <button
              onClick={openInstallModal}
              type="button"
              className="btn-sol-secondary flex items-center gap-2 cursor-pointer text-sm"
            >
              <img src="/phantom-logo.svg" alt="Solana" className="w-4 h-4 object-contain rounded-md" />
              <span>{isConnected ? t('nav_wallet') : t('cta_btn_wallet')}</span>
            </button>

            <a
              href="https://x.com/fomo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sol-secondary flex items-center gap-2 text-sm hover:border-[#14F195] text-[#14F195] font-semibold"
              title="Powered by FOMO on X (https://x.com/fomo)"
            >
              <Flame className="w-4 h-4 text-[#14F195]" />
              <span>Powered by FOMO</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3.5 h-3.5 fill-current" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://x.com/FomoScription"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sol-secondary flex items-center gap-2 text-sm hover:border-[#14F195]"
              title="Follow @FomoScription on X"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3.5 h-3.5 fill-current" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>{t('cta_btn_follow')}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
