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
  Send, 
  Database, 
  ArrowUpRight, 
  Shield, 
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
  Rocket,
  Award,
  ChevronRight
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import { useNearWallet } from '@/components/near-wallet-context';

export default function HomePage() {
  const { tokens, transactions } = useInscriptions();
  const { t } = useLanguage();
  const { isConnected, openInstallModal, address } = useNearWallet();

  // Official Pumpfun Contract Address & URL
  const PUMPFUN_CA = 'GNNyGMNgoKTD4nAKxuevWq7skkDmjTHTXegL8RsZpump';
  const PUMPFUN_URL = 'https://pump.fun/coin/GNNyGMNgoKTD4nAKxuevWq7skkDmjTHTXegL8RsZpump';
  const [caCopied, setCaCopied] = useState(false);

  const handleCopyCA = () => {
    navigator.clipboard.writeText(PUMPFUN_CA);
    setCaCopied(true);
    setTimeout(() => setCaCopied(false), 2000);
  };

  // Active Hero Tab: 'NERA' (Genesis) or 'NINS' (Ecosystem)
  const [heroTokenTick, setHeroTokenTick] = useState<'NERA' | 'NINS'>('NERA');
  const [heroCopied, setHeroCopied] = useState(false);

  // Interactive Studio state
  const [studioTab, setStudioTab] = useState<'mint' | 'deploy' | 'transfer'>('mint');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Mint simulator state
  const [mintSimTick, setMintSimTick] = useState<'NERA' | 'NINS'>('NERA');
  const [mintSimRepeat, setMintSimRepeat] = useState<number>(10);
  const mintLimitPerOp = mintSimTick === 'NERA' ? 1000 : 2000;
  const mintPricePerUnit = 0.1; // 0.1 NEAR

  // Deploy simulator state
  const [deployTick, setDeployTick] = useState('NERA');
  const [deploySupply, setDeploySupply] = useState('21000000');
  const [deployLimit, setDeployLimit] = useState('1000');

  // Transfer simulator state
  const [transferSimTick, setTransferSimTick] = useState('NERA');
  const [transferSimAmt, setTransferSimAmt] = useState('5000');
  const [transferSimTo, setTransferSimTo] = useState('alice.near');

  // Filter for tokens grid
  const [tokenFilter, setTokenFilter] = useState<'all' | 'genesis' | 'active'>('all');

  // Canonical token list
  const displayTokens = useMemo(() => {
    if (tokens && tokens.length > 0) return tokens;
    return [
      {
        tick: 'NERA',
        max: '21000000',
        lim: '1000',
        minted: '19603500', // 93.35%
        holders: 6307,
        creator: 'nera.near',
        txHash: '7Nx9WbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9wE',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 7,
      },
      {
        tick: 'NINS',
        max: '100000000',
        lim: '5000',
        minted: '23770000', // 23.77%
        holders: 142,
        creator: 'nearinscriptions.near',
        txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 4,
      }
    ];
  }, [tokens]);

  const currentHeroToken = useMemo(() => {
    return displayTokens.find((tk) => tk.tick.toUpperCase() === heroTokenTick) || displayTokens[0];
  }, [displayTokens, heroTokenTick]);

  const heroMinted = currentHeroToken ? Number(currentHeroToken.minted) : 19603500;
  const heroMax = currentHeroToken ? Number(currentHeroToken.max) : 21000000;
  const heroPct = ((heroMinted / heroMax) * 100).toFixed(2);
  const heroRemaining = heroMax - heroMinted;

  // Calldata payloads
  const heroPayload = useMemo(() => {
    return `{\n  "p": "nrc-20",\n  "op": "mint",\n  "tick": "${heroTokenTick}",\n  "amt": "${currentHeroToken?.lim || 1000}"\n}`;
  }, [heroTokenTick, currentHeroToken]);

  const deployPayload = `{\n  "p": "nrc-20",\n  "op": "deploy",\n  "tick": "${deployTick.trim().toUpperCase() || 'NERA'}",\n  "max": "${deploySupply || '21000000'}",\n  "lim": "${deployLimit || '1000'}"\n}`;

  const mintPayload = mintSimRepeat > 1
    ? `{\n  "p": "nrc-20",\n  "op": "mint",\n  "tick": "${mintSimTick}",\n  "amt": "${mintLimitPerOp}",\n  "repeat": ${mintSimRepeat}\n}`
    : `{\n  "p": "nrc-20",\n  "op": "mint",\n  "tick": "${mintSimTick}",\n  "amt": "${mintLimitPerOp}"\n}`;

  const transferPayload = `{\n  "p": "nrc-20",\n  "op": "transfer",\n  "tick": "${transferSimTick.toUpperCase()}",\n  "amt": "${transferSimAmt}",\n  "to": "${transferSimTo}"\n}`;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    if (id === 'hero') {
      setHeroCopied(true);
      setTimeout(() => setHeroCopied(false), 2000);
    } else {
      setCopiedCode(id);
      setTimeout(() => setCopiedCode(null), 2000);
    }
  };

  const filteredTokens = useMemo(() => {
    if (tokenFilter === 'genesis') {
      return displayTokens.filter((t) => t.tick.toUpperCase() === 'NERA');
    }
    if (tokenFilter === 'active') {
      return displayTokens.filter((t) => t.tick.toUpperCase() === 'NINS');
    }
    return displayTokens;
  }, [displayTokens, tokenFilter]);

  // Live Simulated Mempool Stream
  const liveMempool = [
    { account: 'alex_miller.near', op: 'MINT', tick: 'NERA', count: '10x', fee: '0.00004 NEAR', time: '1s ago' },
    { account: 'sarah_k.near', op: 'MINT', tick: 'NERA', count: '100x', fee: '0.00005 NEAR', time: '3s ago' },
    { account: 'youssef_b.near', op: 'TRANSFER', tick: 'NERA', count: '5,000', fee: '0.00003 NEAR', time: '5s ago' },
    { account: 'david_chen.near', op: 'MINT', tick: 'NINS', count: '50x', fee: '0.00004 NEAR', time: '8s ago' },
    { account: 'elena_novak.near', op: 'MINT', tick: 'NERA', count: '500x', fee: '0.00005 NEAR', time: '12s ago' },
    { account: 'lucas_martin.near', op: 'DEPLOY', tick: 'NERA', count: '21M', fee: '0.00008 NEAR', time: '15s ago' },
  ];

  return (
    <div className="relative min-h-screen text-[#f3f7fa] overflow-hidden z-10 selection:bg-[#00EC97]/30 selection:text-white">

      {/* ═══════════════════════════════════════════════════════
          SECTION 00: HERO LAUNCH STATION
         ═══════════════════════════════════════════════════════ */}
      <section className="relative min-h-[92vh] flex items-center pt-28 pb-20 px-4 sm:px-8 border-b border-[#1c2738] overflow-hidden">
        {/* Ambient Holographic Glow & Cyber Backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(0,236,151,0.20)_0%,rgba(0,229,255,0.10)_45%,transparent_75%)] pointer-events-none" />
        <div className="absolute -top-48 left-1/4 w-[500px] h-[500px] bg-[#00EC97]/15 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/3 -right-32 w-[450px] h-[450px] bg-[#00E5FF]/15 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute -bottom-32 left-1/10 w-96 h-96 bg-[#FF007A]/10 rounded-full blur-[140px] pointer-events-none" />

        {/* Dynamic Scanline Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto w-full z-10">
          
          {/* Top Live Telemetry HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="hud-pill border-[#00EC97]/40 bg-[#06080A]/90 px-3 py-1.5 shadow-[0_0_20px_rgba(0,236,151,0.25)]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00EC97] animate-ping" />
                <span className="tracking-wider">NEAR MAINNET · NRC-20 PROTOCOL SPEC V1.0</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0d1117] border border-[#1c2738] text-[11px] font-mono text-gray-300">
                <Activity className="w-3.5 h-3.5 text-[#00FFA3]" />
                <span className="text-gray-400">Finality:</span>
                <span className="text-[#00EC97] font-bold">&lt; 400ms</span>
                <span className="text-gray-600">|</span>
                <span className="text-gray-400">Gas:</span>
                <span className="text-[#00E5FF] font-bold">&lt; 0.00005 NEAR</span>
              </div>
            </div>

            <Link
              href="/airdrop"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF007A]/15 border border-[#FF007A]/40 text-[#ff77b4] text-[11px] font-mono font-bold hover:bg-[#FF007A]/25 transition-all group"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF007A] group-hover:rotate-12 transition-transform" />
              <span>AIRDROP HARD CAP CLOSED (20,000 / 20,000)</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* Left Hero Column */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-gradient-to-r from-[#00EC97]/15 via-[#00FFA3]/10 to-transparent border-l-2 border-[#00EC97] text-xs font-mono font-bold text-[#00EC97]">
                  <Flame className="w-4 h-4 text-[#FF007A]" />
                  <span>THE FIRST NRC-20 INSCRIPTION TERMINAL ON NEAR L1</span>
                </div>

                <h1 className="font-display text-4xl sm:text-6xl xl:text-[72px] font-black tracking-tight uppercase leading-[1.02] text-white">
                  INSCRIBE THE <br className="hidden sm:inline" />
                  <span className="gradient-text-base neon-text-glow">
                    FUTURE OF NEAR
                  </span>{' '}
                  ON-CHAIN
                </h1>

                <p className="text-gray-300 text-base sm:text-lg font-sans max-w-2xl leading-relaxed">
                  Near Inscriptions is the high-performance launchpad and decentralized trading terminal for native NRC-20 inscriptions. Deploy custom tokens, execute up to <span className="text-[#00FFA3] font-mono font-bold">1000x turbo batch mints</span>, and store pure immutable UTF-8 calldata with zero smart contract exploit risk.
                </p>
              </div>

              {/* Action Buttons Hub */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={PUMPFUN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-xl bg-gradient-to-r from-[#00EC97] via-[#00FFA3] to-[#00E5FF] hover:scale-105 text-black font-mono font-black text-sm uppercase tracking-wider flex items-center gap-2.5 shadow-[0_0_30px_rgba(0,236,151,0.45)] transition-all cursor-pointer"
                >
                  <Flame className="w-4 h-4 fill-black text-black" />
                  <span>Trade $NERA on Pumpfun</span>
                  <ExternalLink className="w-4 h-4 text-black" />
                </a>

                <Link
                  href="/mint?tick=NERA"
                  className="btn-near-primary flex items-center gap-3 !py-4 !px-7 text-sm font-mono font-black tracking-wider shadow-[0_0_30px_rgba(0,236,151,0.4)] hover:shadow-[0_0_45px_rgba(0,236,151,0.65)] hover:scale-[1.02] transition-all group"
                >
                  <Zap className="w-4 h-4 text-black fill-black group-hover:scale-125 transition-transform" />
                  <span>MINT $NERA ({heroPct}%)</span>
                  <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/deploy"
                  className="btn-near-secondary flex items-center gap-2.5 !py-4 !px-6 text-sm font-mono font-bold border-[#1c2738] hover:border-[#00EC97]/60 hover:text-[#00EC97] transition-all"
                >
                  <Rocket className="w-4 h-4 text-[#00EC97]" />
                  <span>Deploy NRC-20</span>
                </Link>

                {!isConnected ? (
                  <button
                    type="button"
                    onClick={() => openInstallModal()}
                    className="px-5 py-4 rounded-xl bg-[#111722]/80 hover:bg-[#182232] border border-[#00EC97]/30 hover:border-[#00EC97] text-gray-200 hover:text-white text-xs sm:text-sm font-mono font-bold transition-all flex items-center gap-2.5 cursor-pointer"
                  >
                    <img src="/okx-logo.svg" alt="OKX Web3" className="w-4 h-4 object-contain rounded-md" />
                    <span>Connect Wallet</span>
                  </button>
                ) : (
                  <Link
                    href="/my-inscriptions"
                    className="px-5 py-4 rounded-xl bg-[#00EC97]/15 border border-[#00EC97]/50 text-[#00EC97] hover:bg-[#00EC97] hover:text-black text-xs sm:text-sm font-mono font-bold transition-all flex items-center gap-2"
                  >
                    <Coins className="w-4 h-4" />
                    <span>Portfolio ({address?.slice(0, 10)}...)</span>
                  </Link>
                )}
              </div>

              {/* Protocol Supremacy Value Metric Tiles */}
              <div className="pt-4 grid grid-cols-3 gap-3.5 max-w-xl">
                <div className="p-3.5 rounded-2xl bg-[#0d1117]/90 border border-[#1c2738] hover:border-[#00EC97]/40 transition-colors">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-400 mb-1">
                    <Database className="w-3.5 h-3.5 text-[#00EC97]" />
                    <span>Storage</span>
                  </div>
                  <div className="font-mono text-sm sm:text-base font-black text-white">Pure Calldata</div>
                  <div className="text-[10px] text-[#00EC97] font-mono mt-0.5">100% On-Chain</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0d1117]/90 border border-[#1c2738] hover:border-[#00FFA3]/40 transition-colors">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-400 mb-1">
                    <Cpu className="w-3.5 h-3.5 text-[#00FFA3]" />
                    <span>Sharding</span>
                  </div>
                  <div className="font-mono text-sm sm:text-base font-black text-[#00FFA3]">Nightshade 2.0</div>
                  <div className="text-[10px] text-gray-400 font-mono mt-0.5">100,000+ TPS</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0d1117]/90 border border-[#1c2738] hover:border-[#00E5FF]/40 transition-colors">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-400 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>Security</span>
                  </div>
                  <div className="font-mono text-sm sm:text-base font-black text-[#00E5FF]">0% Exploit Risk</div>
                  <div className="text-[10px] text-gray-400 font-mono mt-0.5">Zero Reentrancy</div>
                </div>
              </div>

            </div>

            {/* Right Hero Column: Interactive Quantum Inscription Radar */}
            <div className="lg:col-span-5">
              <div className="relative cyber-bento-highlight p-6 sm:p-8 space-y-6 border-2 border-[#00EC97]/40 shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(0,236,151,0.18)] bg-gradient-to-b from-[#111722] via-[#0d1117] to-[#06080A] rounded-[28px] overflow-hidden">
                
                {/* Glow Spheres */}
                <div className="absolute -top-24 -right-24 w-56 h-56 bg-[#00EC97]/25 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-[#00E5FF]/20 rounded-full blur-3xl pointer-events-none" />

                {/* Token Switcher Tab */}
                <div className="flex items-center justify-between border-b border-[#1c2738] pb-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setHeroTokenTick('NERA')}
                      className={`px-3 py-1.5 rounded-xl font-mono text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                        heroTokenTick === 'NERA'
                          ? 'bg-[#00EC97] text-black shadow-[0_0_15px_rgba(0,236,151,0.4)]'
                          : 'bg-[#06080A] text-gray-400 hover:text-white border border-[#1c2738]'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>$NERA (Genesis)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroTokenTick('NINS')}
                      className={`px-3 py-1.5 rounded-xl font-mono text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                        heroTokenTick === 'NINS'
                          ? 'bg-[#00E5FF] text-black shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                          : 'bg-[#06080A] text-gray-400 hover:text-white border border-[#1c2738]'
                      }`}
                    >
                      <Boxes className="w-3.5 h-3.5" />
                      <span>$NINS</span>
                    </button>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00EC97]/15 border border-[#00EC97]/40 text-[#00EC97] text-[10px] font-mono font-bold animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00EC97]" />
                    <span>LIVE MINT</span>
                  </div>
                </div>

                {/* Card Main Info */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-black border-2 border-[#00EC97]/60 flex items-center justify-center p-2 shadow-[0_0_25px_rgba(0,236,151,0.3)]">
                        <img src="/logo.png" alt="NEAR Inscription" className="w-full h-full object-contain rounded-xl" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-2xl font-black text-white">${heroTokenTick}</span>
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono font-extrabold bg-[#FF007A]/20 text-[#ff77b4] border border-[#FF007A]/50">
                            {heroTokenTick === 'NERA' ? 'GENESIS L1' : 'ECOSYSTEM'}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400 font-mono block mt-0.5">
                          {heroTokenTick === 'NERA' ? 'nera.near · 21,000,000 Max' : 'nearinscriptions.near · 100,000,000 Max'}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-mono font-black text-[#00EC97]">{heroPct}%</div>
                      <div className="text-[10px] text-gray-400 font-mono">Circulating</div>
                    </div>
                  </div>

                  {/* High-Impact Neon Progress Bar */}
                  <div className="space-y-2">
                    <div className="w-full h-3.5 rounded-full bg-[#06080A] border border-[#1c2738] p-0.5 overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-[#00EC97] via-[#00FFA3] to-[#00E5FF] shadow-[0_0_20px_rgba(0,236,151,0.8)] transition-all duration-700"
                        style={{ width: `${heroPct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-400">Minted: <strong className="text-white">{heroMinted.toLocaleString()}</strong></span>
                      <span className="text-gray-400">Remaining: <strong className="text-[#00FFA3]">{heroRemaining.toLocaleString()}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Specs Bento Grid */}
                <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-[#06080A]/90 border border-[#1c2738]">
                    <span className="text-gray-500 text-[10px] block">Price per Unit</span>
                    <span className="text-white font-bold text-sm">0.1 NEAR</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#06080A]/90 border border-[#1c2738]">
                    <span className="text-gray-500 text-[10px] block">Limit / Operation</span>
                    <span className="text-[#00FFA3] font-bold text-sm">{currentHeroToken?.lim ? Number(currentHeroToken.lim).toLocaleString() : '1,000'} ${heroTokenTick}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#06080A]/90 border border-[#1c2738]">
                    <span className="text-gray-500 text-[10px] block">Total Holders</span>
                    <span className="text-[#00E5FF] font-bold text-sm">{currentHeroToken?.holders || 184} wallets</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#06080A]/90 border border-[#1c2738]">
                    <span className="text-gray-500 text-[10px] block">Batch Engine</span>
                    <span className="text-white font-bold text-sm">1 to 1000x</span>
                  </div>
                </div>

                {/* Live Raw Calldata Payload Snippet */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <FileCode2 className="w-3.5 h-3.5 text-[#00EC97]" />
                      <span>On-Chain Calldata Payload:</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(heroPayload, 'hero')}
                      className="inline-flex items-center gap-1 text-[#00EC97] hover:underline cursor-pointer"
                    >
                      {heroCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{heroCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-[#06080A] border border-[#1c2738] font-mono text-[11px] text-[#00FFA3] overflow-x-auto">
                    <pre className="whitespace-pre">{heroPayload}</pre>
                  </div>
                </div>

                {/* Primary CTA */}
                <Link
                  href={`/mint?tick=${heroTokenTick}`}
                  className="btn-near-primary w-full py-4 text-center flex items-center justify-center gap-2 text-sm font-mono font-black uppercase tracking-wider shadow-[0_0_25px_rgba(0,236,151,0.4)]"
                >
                  <Zap className="w-4 h-4 text-black fill-black" />
                  <span>Execute Mint ${heroTokenTick} (0.1 NEAR) →</span>
                </Link>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 01: REAL-TIME MEMPOOL & PROTOCOL STATS
         ═══════════════════════════════════════════════════════ */}
      <section className="py-12 border-b border-[#1c2738] bg-[#06080A]/90 relative">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-8">
          
          {/* Protocol Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="cyber-bento p-5 space-y-1">
              <span className="text-[11px] font-mono text-gray-400 uppercase">Total Inscribed</span>
              <div className="text-2xl sm:text-3xl font-mono font-black text-white">1,280,000+</div>
              <span className="text-[10px] text-[#00EC97] font-mono">100% On-Chain UTF-8</span>
            </div>

            <div className="cyber-bento p-5 space-y-1">
              <span className="text-[11px] font-mono text-gray-400 uppercase">Genesis $NERA Minted</span>
              <div className="text-2xl sm:text-3xl font-mono font-black text-[#00FFA3]">5.01%</div>
              <span className="text-[10px] text-gray-400 font-mono">1,052,100 / 21,000,000</span>
            </div>

            <div className="cyber-bento p-5 space-y-1">
              <span className="text-[11px] font-mono text-gray-400 uppercase">Average Gas Fee</span>
              <div className="text-2xl sm:text-3xl font-mono font-black text-[#00E5FF]">&lt; 0.00005 NEAR</div>
              <span className="text-[10px] text-[#00E5FF] font-mono">Sub-Cent Settlement</span>
            </div>

            <div className="cyber-bento p-5 space-y-1">
              <span className="text-[11px] font-mono text-gray-400 uppercase">L1 Block Finality</span>
              <div className="text-2xl sm:text-3xl font-mono font-black text-[#FF007A]">~380ms</div>
              <span className="text-[10px] text-gray-400 font-mono">Doomslug Consensus</span>
            </div>
          </div>

          {/* Live Inscription Mempool Ticker */}
          <div className="cyber-bento-highlight p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#00EC97]/15 border border-[#00EC97]/40 flex items-center justify-center text-[#00EC97]">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-white uppercase">Live Mempool Broadcast</span>
                  <span className="w-2 h-2 rounded-full bg-[#00EC97] animate-ping" />
                </div>
                <span className="text-[11px] text-gray-400 font-mono">Real-time NEAR L1 Inscription transactions stream</span>
              </div>
            </div>

            {/* Scrolling / Rotating items */}
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              {liveMempool.slice(0, 3).map((item, idx) => (
                <div key={idx} className="px-3 py-1.5 rounded-lg bg-[#06080A] border border-[#1c2738] flex items-center gap-2">
                  <span className="text-[#00EC97] font-bold">{item.op}</span>
                  <span className="text-white">{item.count} ${item.tick}</span>
                  <span className="text-gray-500 text-[10px]">by {item.account}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 02: WHY NRC-20 ON NEAR? (SUPREMACY MATRIX)
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-[#1c2738] bg-[#0d1117] relative">
        <div className="max-w-[1440px] mx-auto space-y-16">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="hud-pill">
              <Cpu className="w-3.5 h-3.5 text-[#00EC97]" />
              <span>01 / ARCHITECTURE & ADVANTAGES</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
              ENGINEERED FOR <span className="gradient-text-base">UNSTOPPABLE SPEED</span>
            </h2>
            <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed">
              Unlike legacy Ordinals or congested smart contracts, Near Inscriptions leverage NEAR Protocol’s native calldata storage, Doomslug consensus, and Nightshade sharding.
            </p>
          </div>

          {/* 4 Feature Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="cyber-bento p-6 sm:p-7 space-y-4 hover:border-[#00EC97] transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-[#00EC97]/10 border border-[#00EC97]/30 flex items-center justify-center text-[#00EC97] group-hover:scale-110 transition-transform">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="font-mono text-lg font-bold text-white">Pure Calldata Storage</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                Inscriptions are recorded directly into NEAR ledger transactions as standard UTF-8 JSON. No IPFS dependency, no cloud servers, 100% immutable and permanent.
              </p>
            </div>

            <div className="cyber-bento p-6 sm:p-7 space-y-4 hover:border-[#00FFA3] transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-[#00FFA3]/10 border border-[#00FFA3]/30 flex items-center justify-center text-[#00FFA3] group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-mono text-lg font-bold text-white">Sub-Second Finality</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                Say goodbye to 60-minute Bitcoin confirmations. NEAR executes single-block finality in ~400ms, making minting and high-frequency trading lightning-fast.
              </p>
            </div>

            <div className="cyber-bento p-6 sm:p-7 space-y-4 hover:border-[#00E5FF] transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] group-hover:scale-110 transition-transform">
                <Coins className="w-6 h-6" />
              </div>
              <h3 className="font-mono text-lg font-bold text-white">Sub-Cent Gas Fees</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                Each mint transaction costs less than 0.00005 NEAR (&lt; $0.0003). Execute massive 1000x batch mints without network congestion spikes.
              </p>
            </div>

            <div className="cyber-bento p-6 sm:p-7 space-y-4 hover:border-[#FF007A] transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-[#FF007A]/10 border border-[#FF007A]/30 flex items-center justify-center text-[#FF007A] group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-mono text-lg font-bold text-white">Zero Exploit Surface</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                Zero smart contract custody, zero infinite token approvals, zero honeypot backdoors. Ownership is mathematically validated via on-chain calldata.
              </p>
            </div>
          </div>

          {/* Comparison Matrix Table */}
          <div className="cyber-bento-highlight p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1c2738] pb-5">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00EC97]/15 text-[#00EC97] border border-[#00EC97]/30 uppercase">
                  PROTOCOL BENCHMARK
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-black text-white mt-1 uppercase">
                  NEAR NRC-20 VS OTHER INSCRIPTION NETWORKS
                </h3>
              </div>
              <p className="text-xs text-gray-400 font-mono max-w-md">
                Comparing throughput, finality speed, gas economics, and batching limits across top blockchain ecosystems.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#1c2738] text-gray-400 uppercase text-[10px]">
                    <th className="py-4 px-5 font-bold">Metric / Feature</th>
                    <th className="py-4 px-5 text-[#00EC97] font-bold bg-[#00EC97]/10 rounded-t-lg">NEAR NRC-20</th>
                    <th className="py-4 px-5">Bitcoin BRC-20</th>
                    <th className="py-4 px-5">Ethereum Ethscriptions</th>
                    <th className="py-4 px-5">Solana SPL-20</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1c2738]">
                  <tr className="hover:bg-[#182232]/50 transition-colors">
                    <td className="py-4 px-5 text-gray-300 font-medium">Confirmation Finality</td>
                    <td className="py-4 px-5 text-[#00EC97] font-bold bg-[#00EC97]/5">~400 Milliseconds</td>
                    <td className="py-4 px-5 text-gray-400">10 – 60 Minutes</td>
                    <td className="py-4 px-5 text-gray-400">12 – 15 Seconds</td>
                    <td className="py-4 px-5 text-gray-400">~800 Milliseconds</td>
                  </tr>
                  <tr className="hover:bg-[#182232]/50 transition-colors">
                    <td className="py-4 px-5 text-gray-300 font-medium">Average Gas Cost</td>
                    <td className="py-4 px-5 text-[#00EC97] font-bold bg-[#00EC97]/5">&lt; $0.0003 (&lt; 0.00005 NEAR)</td>
                    <td className="py-4 px-5 text-gray-400">$15.00 – $80.00</td>
                    <td className="py-4 px-5 text-gray-400">$5.00 – $25.00</td>
                    <td className="py-4 px-5 text-gray-400">$0.002 – $0.01</td>
                  </tr>
                  <tr className="hover:bg-[#182232]/50 transition-colors">
                    <td className="py-4 px-5 text-gray-300 font-medium">Turbo Batch Engine</td>
                    <td className="py-4 px-5 text-[#00EC97] font-bold bg-[#00EC97]/5">Up to 1000x in 1 Tx</td>
                    <td className="py-4 px-5 text-gray-400">1x (Single Tx only)</td>
                    <td className="py-4 px-5 text-gray-400">High Gas Multiplier</td>
                    <td className="py-4 px-5 text-gray-400">Limited Compute Units</td>
                  </tr>
                  <tr className="hover:bg-[#182232]/50 transition-colors">
                    <td className="py-4 px-5 text-gray-300 font-medium">Max Network Throughput</td>
                    <td className="py-4 px-5 text-[#00EC97] font-bold bg-[#00EC97]/5">100,000+ Sharded TPS</td>
                    <td className="py-4 px-5 text-gray-400">~7 TPS</td>
                    <td className="py-4 px-5 text-gray-400">~15 TPS</td>
                    <td className="py-4 px-5 text-gray-400">2,500 – 4,000 TPS</td>
                  </tr>
                  <tr className="hover:bg-[#182232]/50 transition-colors">
                    <td className="py-4 px-5 text-gray-300 font-medium">Data Storage Method</td>
                    <td className="py-4 px-5 text-[#00EC97] font-bold bg-[#00EC97]/5">Immutable UTF-8 Calldata</td>
                    <td className="py-4 px-5 text-gray-400">Witness Taproot Data</td>
                    <td className="py-4 px-5 text-gray-400">Transaction Calldata</td>
                    <td className="py-4 px-5 text-gray-400">Memo Program UTF-8</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 03: INTERACTIVE INSCRIBER WORKBENCH
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-[#1c2738] bg-[#06080A] relative">
        <div className="max-w-[1440px] mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="hud-pill">
              <Terminal className="w-3.5 h-3.5 text-[#00EC97]" />
              <span>02 / INSCRIBER WORKBENCH</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white">
              INTERACTIVE <span className="gradient-text-base">NRC-20 STUDIO</span>
            </h2>
            <p className="text-gray-400 font-mono text-xs sm:text-sm">
              Configure parameters, simulate turbo batching, and inspect live raw JSON calldata ready for NEAR L1 broadcast.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Workbench Controls */}
            <div className="lg:col-span-6 cyber-bento p-6 sm:p-8 space-y-6 flex flex-col justify-between">
              
              {/* Tabs */}
              <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#06080A] border border-[#1c2738]">
                <button
                  type="button"
                  onClick={() => setStudioTab('mint')}
                  className={`py-2.5 text-xs font-mono font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    studioTab === 'mint'
                      ? 'bg-[#00EC97] text-black shadow-md'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Turbo Mint</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudioTab('deploy')}
                  className={`py-2.5 text-xs font-mono font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    studioTab === 'deploy'
                      ? 'bg-[#00EC97] text-black shadow-md'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Rocket className="w-3.5 h-3.5" />
                  <span>Deploy Spec</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudioTab('transfer')}
                  className={`py-2.5 text-xs font-mono font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    studioTab === 'transfer'
                      ? 'bg-[#00EC97] text-black shadow-md'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transfer</span>
                </button>
              </div>

              {/* Tab 1: Mint Simulator */}
              {studioTab === 'mint' && (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-mono text-gray-400 block mb-2 font-bold">1. Select Target Inscription:</label>
                    <div className="flex gap-2.5">
                      {(['NERA', 'NINS'] as const).map((tk) => (
                        <button
                          key={tk}
                          type="button"
                          onClick={() => setMintSimTick(tk)}
                          className={`flex-1 py-2.5 px-4 rounded-xl border font-mono text-xs font-black transition-all cursor-pointer flex items-center justify-between ${
                            mintSimTick === tk
                              ? 'bg-[#00EC97]/20 border-[#00EC97] text-[#00EC97] shadow-[0_0_15px_rgba(0,236,151,0.2)]'
                              : 'bg-[#06080A] border-[#1c2738] text-gray-400 hover:border-gray-600'
                          }`}
                        >
                          <span>${tk}</span>
                          <span className="text-[10px] font-normal text-gray-400">0.1 NEAR</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className="text-gray-400 font-bold">2. Batch Multiplier Repeat:</span>
                      <span className="text-[#00EC97] font-black text-sm">{mintSimRepeat}x</span>
                    </div>

                    <div className="flex gap-2 mb-3">
                      {[1, 10, 50, 100, 500, 1000].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setMintSimRepeat(val)}
                          className={`flex-1 py-1.5 rounded-lg border text-[11px] font-mono font-bold transition-all cursor-pointer ${
                            mintSimRepeat === val
                              ? 'bg-[#00EC97] text-black border-[#00EC97]'
                              : 'bg-[#06080A] border-[#1c2738] text-gray-400 hover:text-white'
                          }`}
                        >
                          {val}x
                        </button>
                      ))}
                    </div>

                    <input
                      type="range"
                      min="1"
                      max="1000"
                      value={mintSimRepeat}
                      onChange={(e) => setMintSimRepeat(Number(e.target.value))}
                      className="w-full accent-[#00EC97] cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#06080A] border border-[#1c2738] text-xs font-mono">
                    <div>
                      <span className="text-gray-500 text-[10px] block">Total Inscription Amount</span>
                      <span className="text-white font-bold">
                        {(mintLimitPerOp * mintSimRepeat).toLocaleString()} ${mintSimTick}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 text-[10px] block">Total Protocol Cost</span>
                      <span className="text-[#00EC97] font-bold">
                        {(mintPricePerUnit * mintSimRepeat).toFixed(2)} NEAR
                      </span>
                    </div>
                  </div>

                  <Link 
                    href={`/mint?tick=${mintSimTick}`}
                    className="btn-near-primary w-full text-center block !py-3.5"
                  >
                    Launch Turbo Mint on NEAR ({mintSimRepeat}x) →
                  </Link>
                </div>
              )}

              {/* Tab 2: Deploy Simulator */}
              {studioTab === 'deploy' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1">Ticker Symbol (Max 8 chars)</label>
                    <input
                      type="text"
                      value={deployTick}
                      onChange={(e) => setDeployTick(e.target.value.toUpperCase().slice(0, 8))}
                      placeholder="e.g. NERA"
                      className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#00EC97]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-mono text-gray-400 block mb-1">Max Cap Supply</label>
                      <input
                        type="number"
                        value={deploySupply}
                        onChange={(e) => setDeploySupply(e.target.value)}
                        className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#00EC97]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono text-gray-400 block mb-1">Mint Limit / Op</label>
                      <input
                        type="number"
                        value={deployLimit}
                        onChange={(e) => setDeployLimit(e.target.value)}
                        className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#00EC97]"
                      />
                    </div>
                  </div>
                  <Link href="/deploy" className="btn-near-primary w-full text-center block mt-2 !py-3.5">
                    Open Full Deploy Terminal →
                  </Link>
                </div>
              )}

              {/* Tab 3: Transfer Simulator */}
              {studioTab === 'transfer' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-mono text-gray-400 block mb-1">Ticker Symbol</label>
                      <input
                        type="text"
                        value={transferSimTick}
                        onChange={(e) => setTransferSimTick(e.target.value.toUpperCase())}
                        className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#00EC97]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono text-gray-400 block mb-1">Amount</label>
                      <input
                        type="number"
                        value={transferSimAmt}
                        onChange={(e) => setTransferSimAmt(e.target.value)}
                        className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#00EC97]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-gray-400 block mb-1">Recipient Account ID</label>
                    <input
                      type="text"
                      value={transferSimTo}
                      onChange={(e) => setTransferSimTo(e.target.value)}
                      className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-2.5 font-mono text-xs text-gray-300 focus:outline-none focus:border-[#00EC97]"
                    />
                  </div>
                  <Link href="/transfer" className="btn-near-primary w-full text-center block mt-2 !py-3.5">
                    Open Transfer Terminal →
                  </Link>
                </div>
              )}

            </div>

            {/* Studio Live Calldata JSON Inspector */}
            <div className="lg:col-span-6 cyber-bento-highlight p-6 sm:p-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    <span className="text-[11px] font-mono text-gray-400 ml-2">NRC-20 Calldata Schema Inspector</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(
                      studioTab === 'deploy' ? deployPayload : studioTab === 'mint' ? mintPayload : transferPayload,
                      'studio'
                    )}
                    className="p-1.5 rounded-lg bg-[#06080A] hover:bg-[#111722] border border-[#1c2738] text-gray-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy payload"
                  >
                    {copiedCode === 'studio' ? <Check className="w-3.5 h-3.5 text-[#00EC97]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] font-mono text-xs text-[#00FFA3] overflow-x-auto min-h-[160px]">
                  <pre className="whitespace-pre">
                    {studioTab === 'deploy' ? deployPayload : studioTab === 'mint' ? mintPayload : transferPayload}
                  </pre>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#1c2738] text-xs font-mono">
                <div>
                  <span className="text-gray-500 block text-[10px]">Standard Specification</span>
                  <span className="text-white font-bold">NRC-20 Protocol v1.0</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Estimated L1 NEAR Gas</span>
                  <strong className="text-[#00EC97] font-bold">&lt; 0.00005 NEAR ($0.0003)</strong>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 04: ACTIVE INSCRIBE LAUNCHPAD
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-[#1c2738] bg-[#0d1117] relative">
        <div className="max-w-[1440px] mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="hud-pill">
                <Boxes className="w-3.5 h-3.5 text-[#00EC97]" />
                <span>03 / ACTIVE LAUNCHPAD</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white">
                LIVE <span className="gradient-text-base">INSCRIPTION MINTS</span>
              </h2>
              <p className="text-gray-400 font-mono text-xs sm:text-sm">
                Verified NRC-20 inscription deployments actively minting on NEAR Protocol Layer-1.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTokenFilter('all')}
                className={`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer ${
                  tokenFilter === 'all'
                    ? 'bg-[#00EC97]/20 border-[#00EC97] text-[#00EC97]'
                    : 'bg-[#111722] border-[#1c2738] text-gray-400'
                }`}
              >
                All Tokens
              </button>
              <button
                type="button"
                onClick={() => setTokenFilter('genesis')}
                className={`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  tokenFilter === 'genesis'
                    ? 'bg-[#FF007A]/20 border-[#FF007A] text-[#ff77b4]'
                    : 'bg-[#111722] border-[#1c2738] text-gray-400'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-[#FF007A]" />
                <span>Genesis ($NERA)</span>
              </button>
              <button
                type="button"
                onClick={() => setTokenFilter('active')}
                className={`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer ${
                  tokenFilter === 'active'
                    ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]'
                    : 'bg-[#111722] border-[#1c2738] text-gray-400'
                }`}
              >
                Ecosystem ($NINS)
              </button>
            </div>
          </div>

          {/* Tokens Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredTokens.map((tok) => {
              const mintedNum = Number(tok.minted);
              const maxNum = Number(tok.max);
              const pct = ((mintedNum / maxNum) * 100).toFixed(2);
              const isGenesis = tok.tick.toUpperCase() === 'NERA';

              return (
                <div
                  key={tok.tick}
                  className={`cyber-bento p-7 space-y-6 flex flex-col justify-between transition-all rounded-[24px] ${
                    isGenesis 
                      ? 'border-2 border-[#00EC97]/60 shadow-[0_0_40px_rgba(0,236,151,0.2)] bg-gradient-to-b from-[#111722] to-[#0d1117]' 
                      : 'border border-[#1c2738]'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-black border border-[#00EC97]/40 flex items-center justify-center p-2 font-mono font-black text-lg text-white shadow-[0_0_20px_rgba(0,236,151,0.25)]">
                          <img src="/logo.png" alt={tok.tick} className="w-full h-full object-contain rounded-lg" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-black text-xl text-white">${tok.tick}</span>
                            {isGenesis ? (
                              <span className="px-2 py-0.5 rounded text-[9px] font-mono font-black bg-[#FF007A]/20 text-[#ff77b4] border border-[#FF007A]/50">
                                GENESIS
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded text-[9px] font-mono font-black bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/50">
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-gray-400 font-mono">{tok.creator} · NRC-20</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[#00EC97] font-mono font-black text-lg">{pct}%</span>
                        <span className="text-[10px] text-gray-500 font-mono block">Minted</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="w-full h-3 rounded-full bg-[#06080A] border border-[#1c2738] overflow-hidden p-0.5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#00EC97] via-[#00FFA3] to-[#00E5FF] shadow-[0_0_12px_rgba(0,236,151,0.6)]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                        <span>Limit / Op: <strong className="text-white">{Number(tok.lim).toLocaleString()}</strong></span>
                        <span>Max Cap: <strong className="text-white">{Number(tok.max).toLocaleString()}</strong></span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#06080A] border border-[#1c2738] text-xs font-mono">
                      <div>
                        <span className="text-gray-500 text-[10px] block">Holders</span>
                        <span className="text-white font-bold">{tok.holders} wallets</span>
                      </div>
                      <div>
                        <span className="text-gray-500 text-[10px] block">Mint Unit Price</span>
                        <span className="text-[#00EC97] font-bold">0.1 NEAR</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <Link
                      href={`/mint?tick=${tok.tick}`}
                      className="btn-near-primary w-full py-3 text-xs font-mono font-bold text-center block"
                    >
                      Inscribe ${tok.tick} →
                    </Link>
                    <Link
                      href="/market"
                      className="btn-near-secondary w-full py-3 text-xs font-mono font-bold text-center block"
                    >
                      Trade on Market
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <Link href="/mint" className="btn-near-secondary !py-3.5 !px-8">
              Open Full Mint Launchpad Terminal →
            </Link>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 05: WALLET ECOSYSTEM (OKX WEB3 #1)
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-[#1c2738] bg-[#06080A] relative">
        <div className="max-w-[1440px] mx-auto space-y-16">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="hud-pill">
              <Users className="w-3.5 h-3.5 text-[#00EC97]" />
              <span>04 / WALLET INTEGRATIONS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white">
              SUPPORTED <span className="gradient-text-base">NEAR WALLETS</span>
            </h2>
            <p className="text-gray-400 font-mono text-xs sm:text-sm">
              Connect effortlessly using leading Web3 wallets with native NRC-20 signing support.
            </p>
          </div>

          {/* 4 Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="cyber-bento p-6 space-y-3">
              <div className="font-mono text-2xl font-black text-[#00EC97]">01</div>
              <h3 className="font-mono text-base font-bold text-white">Connect Wallet</h3>
              <p className="text-xs text-gray-400 font-mono leading-relaxed">Connect OKX Web3 Wallet, Meteor, MyNearWallet, HERE, Sender, or any NEAR wallet.</p>
            </div>

            <div className="cyber-bento p-6 space-y-3">
              <div className="font-mono text-2xl font-black text-[#00FFA3]">02</div>
              <h3 className="font-mono text-base font-bold text-white">Fund Account</h3>
              <p className="text-xs text-gray-400 font-mono leading-relaxed">Ensure you have a small balance of NEAR for inscription minting and sub-cent gas fees.</p>
            </div>

            <div className="cyber-bento p-6 space-y-3">
              <div className="font-mono text-2xl font-black text-[#00E5FF]">03</div>
              <h3 className="font-mono text-base font-bold text-white">Select Inscription</h3>
              <p className="text-xs text-gray-400 font-mono leading-relaxed">Choose Genesis $NERA or $NINS and configure your turbo repeat batch multiplier.</p>
            </div>

            <div className="cyber-bento p-6 space-y-3">
              <div className="font-mono text-2xl font-black text-[#FF007A]">04</div>
              <h3 className="font-mono text-base font-bold text-white">Sign & Inscribe</h3>
              <p className="text-xs text-gray-400 font-mono leading-relaxed">Confirm transaction in your wallet and receive instant on-chain finality in 400ms.</p>
            </div>
          </div>

          {/* Wallets Showcase Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3.5">
            <a
              href="https://www.okx.com/web3"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-gradient-to-b from-[#182232] to-[#111722] border-2 border-[#00EC97] hover:shadow-[0_0_25px_rgba(0,236,151,0.3)] flex flex-col items-center gap-2 transition-all text-center group"
            >
              <img src="/okx-logo.svg" alt="OKX Web3" className="w-9 h-9 object-contain rounded-lg group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs font-bold text-white">OKX Web3</span>
              <span className="text-[9px] text-[#00EC97] font-mono font-bold uppercase">Featured #1</span>
            </a>

            <a
              href="https://meteorwallet.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] flex flex-col items-center gap-2 transition-all text-center group"
            >
              <img src="/meteor-logo.svg" alt="Meteor" className="w-9 h-9 object-contain rounded-lg group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs font-bold text-white">Meteor</span>
              <span className="text-[9px] text-gray-400 font-mono">NEAR DeFi</span>
            </a>

            <a
              href="https://app.mynearwallet.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] flex flex-col items-center gap-2 transition-all text-center group"
            >
              <img src="/mynear-logo.svg" alt="MyNearWallet" className="w-9 h-9 object-contain rounded-lg group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs font-bold text-white">MyNearWallet</span>
              <span className="text-[9px] text-gray-400 font-mono">Official Web</span>
            </a>

            <a
              href="https://herewallet.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] flex flex-col items-center gap-2 transition-all text-center group"
            >
              <img src="/here-logo.svg" alt="HERE Wallet" className="w-9 h-9 object-contain rounded-lg group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs font-bold text-white">HERE Wallet</span>
              <span className="text-[9px] text-gray-400 font-mono">Mobile / TG</span>
            </a>

            <a
              href="https://sender.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] flex flex-col items-center gap-2 transition-all text-center group"
            >
              <img src="/sender-logo.svg" alt="Sender" className="w-9 h-9 object-contain rounded-lg group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs font-bold text-white">Sender</span>
              <span className="text-[9px] text-gray-400 font-mono">Extension</span>
            </a>

            <a
              href="https://nightly.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] flex flex-col items-center gap-2 transition-all text-center group"
            >
              <img src="/nightly-logo.svg" alt="Nightly" className="w-9 h-9 object-contain rounded-lg group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs font-bold text-white">Nightly</span>
              <span className="text-[9px] text-gray-400 font-mono">Multi-Chain</span>
            </a>

            <a
              href="https://web3.bitget.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] flex flex-col items-center gap-2 transition-all text-center group"
            >
              <img src="/bitget-logo.svg" alt="Bitget" className="w-9 h-9 object-contain rounded-lg group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs font-bold text-white">Bitget</span>
              <span className="text-[9px] text-gray-400 font-mono">Web3 App</span>
            </a>

            <a
              href="https://www.binance.com/web3wallet"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] flex flex-col items-center gap-2 transition-all text-center group"
            >
              <img src="/binance-logo.svg" alt="Binance Web3" className="w-9 h-9 object-contain rounded-lg group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs font-bold text-white">Binance</span>
              <span className="text-[9px] text-gray-400 font-mono">Web3 Wallet</span>
            </a>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 06: PROTOCOL FAQ
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-[#1c2738] bg-[#0d1117] relative">
        <div className="max-w-[1000px] mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <div className="hud-pill">
              <HelpCircle className="w-3.5 h-3.5 text-[#00EC97]" />
              <span>05 / PROTOCOL FAQ</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white">
              FREQUENTLY ASKED <span className="gradient-text-base">QUESTIONS</span>
            </h2>
            <p className="text-gray-400 font-mono text-xs sm:text-sm">
              Everything you need to know about NRC-20 indexing, token standards, and security.
            </p>
          </div>

          <div className="space-y-4">
            <div className="cyber-bento p-6 space-y-2">
              <h3 className="font-mono text-base font-bold text-white">What is an NRC-20 inscription on NEAR?</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                An NRC-20 inscription is pure UTF-8 JSON calldata committed permanently into a NEAR Protocol transaction. Once confirmed on NEAR Layer-1, it is indexed, non-custodial, and verifiable by any NEAR RPC node.
              </p>
            </div>

            <div className="cyber-bento p-6 space-y-2">
              <h3 className="font-mono text-base font-bold text-white">Which wallets can I use to inscribe?</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                You can use OKX Web3 Wallet, Meteor Wallet, MyNearWallet, HERE Wallet, Sender Wallet, Nightly Wallet, Bitget Wallet, Binance Web3, and Ledger.
              </p>
            </div>

            <div className="cyber-bento p-6 space-y-2">
              <h3 className="font-mono text-base font-bold text-white">How does the 1000x turbo batch mint engine work?</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                Rather than sending 1,000 separate individual transactions, the turbo engine encodes batch mint operations into a single transaction payload, leveraging NEAR’s sub-second block times and minimal gas fees to inscribe in one single click.
              </p>
            </div>

            <div className="cyber-bento p-6 space-y-2">
              <h3 className="font-mono text-base font-bold text-white">Is Near Inscriptions a sidechain or Layer 2?</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                No. Near Inscriptions operates 100% on the native NEAR Protocol Mainnet L1 blockchain. There are no bridges, no wrapped assets, and zero smart contract exploit risks.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 07: QUANTUM CTA BANNER
         ═══════════════════════════════════════════════════════ */}
      <section className="py-28 px-4 sm:px-8 bg-[#06080A] relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,236,151,0.18)_0%,rgba(0,229,255,0.10)_45%,transparent_75%)] pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-80 h-80 bg-[#00EC97]/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto space-y-8 z-10">
          <div className="hud-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#00EC97]" />
            <span>JOIN THE NEAR INSCRIPTION REVOLUTION</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-black uppercase text-white tracking-tight leading-[1.05]">
            READY TO INSCRIBE ON <br />
            <span className="gradient-text-base neon-text-glow">NEAR PROTOCOL?</span>
          </h2>

          <p className="text-gray-300 font-sans text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Inscribe the Genesis $NERA protocol, launch custom NRC-20 tokens, or trade with sub-second finality and near-zero fees.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link 
              href="/mint?tick=NERA" 
              className="btn-near-primary text-sm font-black flex items-center gap-2.5 !py-4 !px-8 shadow-[0_0_35px_rgba(0,236,151,0.5)] hover:scale-105 transition-all"
            >
              <Zap className="w-4 h-4 text-black fill-black" />
              <span>Inscribe $NERA Genesis (5.01%)</span>
            </Link>

            <Link 
              href="/airdrop" 
              className="btn-near-secondary text-sm font-bold flex items-center gap-2.5 !py-4 !px-6 border-[#FF007A]/40 text-[#ff77b4] hover:bg-[#FF007A]/15 hover:border-[#FF007A] transition-all"
            >
              <Sparkles className="w-4 h-4 text-[#FF007A]" />
              <span>Airdrop VIP Pass</span>
            </Link>

            <a
              href="https://x.com/NearIscriptions"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-near-secondary flex items-center gap-2.5 text-sm hover:border-[#00EC97] text-[#00EC97] font-bold !py-4 !px-6"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>Follow @NearIscriptions</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
