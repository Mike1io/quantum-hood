'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Zap,
  ShieldCheck,
  ArrowRight,
  Copy,
  Check,
  Sparkles,
  Terminal,
  Coins,
  Send,
  Radio,
  Boxes,
  HelpCircle,
  Users,
  Rocket,
  CheckCircle2,
  Feather,
  Cpu,
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import {
  useRobinhoodWallet,
  ROBINHOOD_CHAIN_ID,
  ROBINHOOD_MINT_PRICE_PER_UNIT,
} from '@/components/robinhood-wallet-context';

const CHART_SERIES: Record<
  '1H' | '24H' | '7D' | 'ALL',
  { points: string; area: string; endX: number; endY: number; delta: string }
> = {
  '1H': {
    points: '0,92 38,85 74,89 112,72 152,78 190,62 228,66 266,46 304,50 344,34 382,38 420,18',
    area: '0,92 38,85 74,89 112,72 152,78 190,62 228,66 266,46 304,50 344,34 382,38 420,18 420,115 0,115',
    endX: 420,
    endY: 18,
    delta: '+18.4% Mint Velocity (1H)',
  },
  '24H': {
    points: '0,98 42,90 84,82 126,86 168,68 210,72 252,55 294,42 336,48 378,28 420,14',
    area: '0,98 42,90 84,82 126,86 168,68 210,72 252,55 294,42 336,48 378,28 420,14 420,115 0,115',
    endX: 420,
    endY: 14,
    delta: '+64.2% Inscriptions (24H)',
  },
  '7D': {
    points: '0,104 46,96 92,98 138,84 184,74 230,68 276,58 322,40 368,30 420,12',
    area: '0,104 46,96 92,98 138,84 184,74 230,68 276,58 322,40 368,30 420,12 420,115 0,115',
    endX: 420,
    endY: 12,
    delta: '+312% Holders Growth (7D)',
  },
  ALL: {
    points: '0,108 52,102 104,92 156,88 208,74 260,60 312,48 364,26 420,10',
    area: '0,108 52,102 104,92 156,88 208,74 260,60 312,48 364,26 420,10 420,115 0,115',
    endX: 420,
    endY: 10,
    delta: '100% Fair Launch · 0% Team / 0% VC',
  },
};

export default function HomePage() {
  const { tokens } = useInscriptions();
  const { isConnected, openInstallModal, displayAddress } = useRobinhoodWallet();

  // Hero card controls
  const [heroTokenTick, setHeroTokenTick] = useState<'QHOOD' | 'HOODI'>('QHOOD');
  const [chartRange, setChartRange] = useState<'1H' | '24H' | '7D' | 'ALL'>('1H');

  // Interactive Studio state
  const [studioTab, setStudioTab] = useState<'mint' | 'deploy' | 'transfer'>('mint');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [mintSimTick, setMintSimTick] = useState<'QHOOD' | 'HOODI'>('QHOOD');
  const [mintSimRepeat, setMintSimRepeat] = useState<number>(10);
  const mintLimitPerOp = mintSimTick === 'QHOOD' ? 1000 : 5000;
  const mintPricePerUnit = Number(ROBINHOOD_MINT_PRICE_PER_UNIT);

  const [deployTick, setDeployTick] = useState('QHOOD');
  const [deploySupply, setDeploySupply] = useState('21000000');
  const [deployLimit, setDeployLimit] = useState('1000');

  const [transferSimTick, setTransferSimTick] = useState('QHOOD');
  const [transferSimAmt, setTransferSimAmt] = useState('5000');
  const [transferSimTo, setTransferSimTo] = useState(
    '0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842'
  );

  const [tokenFilter, setTokenFilter] = useState<'all' | 'genesis' | 'active'>('all');

  const displayTokens = useMemo(() => {
    if (tokens && tokens.length > 0) return tokens;
    return [
      {
        tick: 'QHOOD',
        max: '21000000',
        lim: '1000',
        minted: '15596700',
        holders: 6382,
        creator: '0x1d81...abed',
        txHash:
          '0x9b4e7c2a1f8d63e0a5c491b7d2e84f603a1c5b8d9e7f42a6c0b1d3e5f7a94663',
        timestamp: 1760000000000,
      },
      {
        tick: 'HOODI',
        max: '100000000',
        lim: '5000',
        minted: '190000',
        holders: 1428,
        creator: '0x4663...8810',
        txHash:
          '0x4a2f9e1c7b83d065e4c2a9f1b8d3706e5c4a2b9f8d1e6c3a7b0f5d2e9c4a1237',
        timestamp: 1760259200000,
      },
    ];
  }, [tokens]);

  const currentHeroToken = useMemo(() => {
    return (
      displayTokens.find((tk) => tk.tick.toUpperCase() === heroTokenTick) ||
      displayTokens[0]
    );
  }, [displayTokens, heroTokenTick]);

  const heroMinted = currentHeroToken ? Number(currentHeroToken.minted) : 15596700;
  const heroMax = currentHeroToken ? Number(currentHeroToken.max) : 21000000;
  const heroPct = ((heroMinted / heroMax) * 100).toFixed(2);
  const activeChart = CHART_SERIES[chartRange];

  const deployPayload = `{\n  "p": "qrc-20",\n  "op": "deploy",\n  "tick": "${deployTick.trim().toUpperCase() || 'QHOOD'}",\n  "max": "${deploySupply || '21000000'}",\n  "lim": "${deployLimit || '1000'}"\n}`;

  const mintPayload =
    mintSimRepeat > 1
      ? `{\n  "p": "qrc-20",\n  "op": "mint",\n  "tick": "${mintSimTick}",\n  "amt": "${mintLimitPerOp}",\n  "repeat": ${mintSimRepeat}\n}`
      : `{\n  "p": "qrc-20",\n  "op": "mint",\n  "tick": "${mintSimTick}",\n  "amt": "${mintLimitPerOp}"\n}`;

  const transferPayload = `{\n  "p": "qrc-20",\n  "op": "transfer",\n  "tick": "${transferSimTick.toUpperCase()}",\n  "amt": "${transferSimAmt}",\n  "to": "${transferSimTo}"\n}`;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredTokens = useMemo(() => {
    if (tokenFilter === 'genesis') {
      return displayTokens.filter((t) => t.tick.toUpperCase() === 'QHOOD');
    }
    if (tokenFilter === 'active') {
      return displayTokens.filter((t) => t.tick.toUpperCase() === 'HOODI');
    }
    return displayTokens;
  }, [displayTokens, tokenFilter]);

  const liveMempool = [
    { account: '0x8A4F...91B2', op: 'MINT', tick: 'QHOOD', count: '10x' },
    { account: '0xE84F...2948', op: 'MINT', tick: 'QHOOD', count: '100x' },
    { account: '0xA91F...61BC', op: 'TRANSFER', tick: 'QHOOD', count: '5,000' },
  ];

  const shortAddr = (a: string) =>
    a && a.length > 14 ? `${a.slice(0, 6)}...${a.slice(-4)}` : a;

  return (
    <div className="relative min-h-screen text-white overflow-hidden z-10 selection:bg-[#CCFF00]/30 selection:text-white">
      {/* ═══════════════════════════════════════════════════════
          SECTION 00: HERO LAUNCH STATION (QUANTUM HOOD SIGNATURE)
         ═══════════════════════════════════════════════════════ */}
      <section className="relative pt-10 pb-20 px-4 sm:px-8 border-b border-white/[0.06] overflow-hidden">
        <div className="relative max-w-[1320px] mx-auto w-full z-10">
          {/* Centered Telemetry Pill Bar (Exact quantumhood.site signature) */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 py-2 rounded-full bg-[#0A0D0A]/95 border border-white/[0.09] text-[11px] font-mono text-[#9ba69b] shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
              <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#00C805] animate-pulse" />
                ROBINHOOD CHAIN · L2
              </span>
              <span className="text-white/20">/</span>
              <span>
                CHAIN ID: <strong className="text-white">{ROBINHOOD_CHAIN_ID}</strong>
              </span>
              <span className="text-white/20">/</span>
              <span>
                TPS: <strong className="text-white">4,737</strong>
              </span>
              <span className="text-white/20 hidden sm:inline">/</span>
              <span className="hidden sm:inline">
                STANDARD: <strong className="text-[#CCFF00]">QRC-20 QUANTUM</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Hero Column — Clean Editorial Title Case */}
            <div className="lg:col-span-6 space-y-7">
              {/* Split Pill Badge */}
              <div className="inline-flex items-center gap-2.5 p-1 pr-4 rounded-full bg-[#0B0F0B] border border-[#CCFF00]/30">
                <span className="px-3 py-1 rounded-full bg-[#CCFF00] text-black font-mono text-[10px] font-black tracking-wider uppercase">
                  FIRST ON ROBINHOOD
                </span>
                <span className="font-mono text-[10.5px] font-semibold tracking-wider text-[#b9c6b9] uppercase">
                  POST-QUANTUM INSCRIPTION PROTOCOL
                </span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[70px] font-bold tracking-[-0.03em] leading-[1.03] text-white">
                The First Quantum <br />
                Inscription on <br />
                <span className="text-[#CCFF00] neon-text-glow">Robinhood.</span>
              </h1>

              <p className="text-[#96a296] text-base sm:text-[17px] font-sans max-w-xl leading-relaxed">
                <strong className="text-white font-semibold">Quantum Hood</strong> pioneers the{' '}
                <strong className="text-white font-semibold">QRC-20</strong> quantum-resistant
                inscription standard natively on{' '}
                <strong className="text-white font-semibold">Robinhood Chain (Layer 2)</strong>.
                Inscribe fair-launch{' '}
                <strong className="text-white font-semibold">$QHOOD</strong> tokens, immutable
                digital artifacts, and lattice-verified proofs with ~100ms FCFS finality and
                sub-cent gas fees.
              </p>

              {/* Engineered For Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0A0E0A] border border-white/[0.08] text-xs font-mono text-[#96a296]">
                <span className="uppercase tracking-wider text-[10px]">ENGINEERED FOR</span>
                <span className="inline-flex items-center gap-1.5 text-white font-sans font-semibold">
                  <Feather className="w-3.5 h-3.5 text-[#CCFF00]" />
                  <span>Robinhood Chain · Arbitrum Orbit L2</span>
                </span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#CCFF00]" />
              </div>

              {/* Pill Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/mint?tick=QHOOD"
                  className="btn-rh-primary !py-3.5 !px-7 text-sm group"
                >
                  <Zap className="w-4 h-4 text-black fill-black" />
                  <span>Mint $QHOOD ({heroPct}%)</span>
                  <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link href="/deploy" className="btn-rh-secondary !py-3.5 !px-6 text-sm">
                  <Rocket className="w-4 h-4 text-[#CCFF00]" />
                  <span>Deploy QRC-20</span>
                </Link>

                {!isConnected ? (
                  <button
                    type="button"
                    onClick={() => openInstallModal()}
                    className="btn-rh-secondary !py-3.5 !px-5 text-sm"
                  >
                    <img
                      src="/robinhood-logo.svg"
                      alt="Robinhood Wallet"
                      className="w-4 h-4 object-contain rounded"
                    />
                    <span>Connect</span>
                  </button>
                ) : (
                  <Link
                    href="/my-inscriptions"
                    className="px-5 py-3.5 rounded-full bg-[#CCFF00]/12 border border-[#CCFF00]/45 text-[#CCFF00] hover:bg-[#CCFF00] hover:text-black text-xs font-mono font-bold transition-all flex items-center gap-2"
                  >
                    <Coins className="w-4 h-4" />
                    <span>{displayAddress}</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Right Hero Column: Iconic Robinhood Live Chart Card */}
            <div className="lg:col-span-6">
              <div className="relative cyber-bento-highlight p-6 sm:p-7 space-y-5 rounded-[26px] overflow-hidden">
                {/* Soft subtle interior lime haze */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#CCFF00]/[0.08] rounded-full blur-3xl pointer-events-none" />

                {/* Card Top Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-black overflow-hidden shadow-[0_0_24px_rgba(204,255,0,0.3)] shrink-0">
                      <img
                        src="/quantum-hood-logo.png"
                        alt="Quantum Hood"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-display font-bold text-base text-white leading-tight">
                        Quantum Hood
                      </div>
                      <div className="font-mono text-[10.5px] text-[#7c887c] tracking-wider uppercase mt-0.5">
                        ${heroTokenTick} · QRC-20 MAINNET
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="hidden sm:flex items-center p-0.5 rounded-full bg-[#050705] border border-white/[0.08] text-[10px] font-mono">
                      {(['QHOOD', 'HOODI'] as const).map((tk) => (
                        <button
                          key={tk}
                          type="button"
                          onClick={() => setHeroTokenTick(tk)}
                          className={`px-2.5 py-1 rounded-full font-bold transition-all cursor-pointer ${
                            heroTokenTick === tk
                              ? 'bg-[#CCFF00] text-black'
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          ${tk}
                        </button>
                      ))}
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00C805]/12 border border-[#00C805]/35 text-[#00C805] text-[10px] font-mono font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00C805] animate-pulse" />
                      <span>L2 SYNCED</span>
                    </div>
                  </div>
                </div>

                {/* Big Supply / Headline Figure */}
                <div className="space-y-1 pt-1">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="font-mono text-3xl sm:text-[38px] font-bold tracking-tight text-white">
                      {heroMax.toLocaleString()}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#CCFF00]">
                      ${heroTokenTick}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-[#00C805] font-semibold">
                      ▲ {activeChart.delta}
                    </span>
                    <span className="text-gray-600">•</span>
                    <span className="text-[#7c887c]">
                      Minted: {heroPct}% ({heroMinted.toLocaleString()})
                    </span>
                  </div>
                </div>

                {/* Live Interactive Robinhood-Style Sparkline Chart */}
                <div className="relative pt-2 pb-1">
                  <svg
                    viewBox="0 0 430 120"
                    className="w-full h-36 overflow-visible"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="qhSparkFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.26" />
                        <stop offset="70%" stopColor="#00C805" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#040604" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <polygon points={activeChart.area} fill="url(#qhSparkFill)" />
                    <polyline
                      points={activeChart.points}
                      fill="none"
                      stroke="#CCFF00"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx={activeChart.endX}
                      cy={activeChart.endY}
                      r="8"
                      fill="#CCFF00"
                      fillOpacity="0.22"
                    />
                    <circle
                      cx={activeChart.endX}
                      cy={activeChart.endY}
                      r="4"
                      fill="#CCFF00"
                    />
                  </svg>

                  {/* Timeframe Tabs (1H, 24H, 7D, ALL) */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-1.5 font-mono text-[11px]">
                      {(['1H', '24H', '7D', 'ALL'] as const).map((tf) => (
                        <button
                          key={tf}
                          type="button"
                          onClick={() => setChartRange(tf)}
                          className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                            chartRange === tf
                              ? 'bg-[#CCFF00] text-black shadow-[0_0_14px_rgba(204,255,0,0.35)]'
                              : 'text-[#7c887c] hover:text-white hover:bg-white/[0.05]'
                          }`}
                        >
                          {tf}
                        </button>
                      ))}
                    </div>

                    <span className="text-[10px] font-mono text-[#7c887c]">
                      Mint Price:{' '}
                      <strong className="text-white">
                        {ROBINHOOD_MINT_PRICE_PER_UNIT} ETH
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Inset Proof & Limit Tiles (Exact match to quantumhood.site) */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-2xl bg-[#050705] border border-white/[0.07]">
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#6f7b6f] block mb-1">
                      QUANTUM PROOF
                    </span>
                    <span className="font-mono text-sm font-bold text-[#CCFF00]">
                      ML-DSA / Lattice
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#050705] border border-white/[0.07]">
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#6f7b6f] block mb-1">
                      MINT LIMIT
                    </span>
                    <span className="font-mono text-sm font-bold text-white">
                      {currentHeroToken?.lim
                        ? Number(currentHeroToken.lim).toLocaleString()
                        : '1,000'}{' '}
                      ${heroTokenTick}
                    </span>
                  </div>
                </div>

                {/* Slim Progress Bar + Action CTA */}
                <div className="space-y-3 pt-1">
                  <div className="w-full h-2 rounded-full bg-[#050705] border border-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#00C805] via-[#7CE800] to-[#CCFF00] transition-all duration-700"
                      style={{ width: `${Math.max(Number(heroPct), 3)}%` }}
                    />
                  </div>

                  <Link
                    href={`/mint?tick=${heroTokenTick}`}
                    className="btn-rh-primary w-full !py-3.5 text-sm font-bold"
                  >
                    <Zap className="w-4 h-4 text-black fill-black" />
                    <span>
                      Execute Mint ${heroTokenTick} ({ROBINHOOD_MINT_PRICE_PER_UNIT} ETH) →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 01: PROTOCOL ARCHITECTURE (SCREENSHOT 2 STYLE)
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-white/[0.06] relative">
        <div className="max-w-[1320px] mx-auto space-y-14">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="hud-pill">
              <Cpu className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span>PROTOCOL ARCHITECTURE</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-white">
              The First <span className="text-[#CCFF00]">Quantum Inscription</span> on
              Robinhood
            </h2>
            <p className="text-[#8f9b8f] font-sans text-sm sm:text-base leading-relaxed">
              Engineered from the ground up for Robinhood Chain’s Arbitrum Orbit L2
              architecture: ~100ms FCFS finality, sub-cent gas, and post-quantum ML-DSA
              state commitments.
            </p>
          </div>

          {/* 4 Calm Institutional Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Zap,
                title: 'Sub-Second Execution',
                desc: 'Robinhood Chain L2’s Arbitrum Orbit Nitro sequencer delivers ~100ms FCFS transaction finality with zero mempool frontrunning.',
              },
              {
                icon: Coins,
                title: 'Sub-Cent Minting',
                desc: 'Inscribe entire collections and turbo-mint $QHOOD tokens for fractions of a cent (< 0.000005 ETH per L2 calldata batch).',
              },
              {
                icon: ShieldCheck,
                title: 'Quantum Immutability',
                desc: 'QRC-20 payloads embed lattice-based ML-DSA hash commitments directly in EVM calldata verified by open decentralized indexers.',
              },
              {
                icon: Feather,
                title: 'Native Robinhood L2',
                desc: 'Full compatibility with Robinhood Wallet, MetaMask, OKX Web3, Rabby, and Blockscout explorer on Chain ID 4663.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="cyber-bento p-7 space-y-5 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#CCFF00]/10 border border-[#CCFF00]/25 flex items-center justify-center text-[#CCFF00] group-hover:bg-[#CCFF00] group-hover:text-black transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="font-display text-lg font-bold text-white tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-[13.5px] text-[#889488] font-sans leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Sequencer Broadcast Strip */}
          <div className="cyber-bento p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#00C805]/12 border border-[#00C805]/35 flex items-center justify-center text-[#00C805]">
                <Radio className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    Live Robinhood Sequencer Feed
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00C805] animate-ping" />
                </div>
                <span className="text-[11px] text-[#7c887c] font-mono">
                  Real-time QRC-20 broadcasts on Chain ID {ROBINHOOD_CHAIN_ID}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {liveMempool.map((item, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1.5 rounded-full bg-[#050705] border border-white/[0.08] flex items-center gap-2"
                >
                  <span className="text-[#CCFF00] font-bold">{item.op}</span>
                  <span className="text-white">
                    {item.count} ${item.tick}
                  </span>
                  <span className="text-[#6f7b6f] text-[10px]">{item.account}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Benchmark Table */}
          <div className="cyber-bento-highlight p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#CCFF00] uppercase tracking-widest">
                  PROTOCOL BENCHMARK
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1 tracking-tight">
                  Why Quantum Hood Outperforms Legacy Standards
                </h3>
              </div>
              <p className="text-xs text-[#889488] font-sans max-w-sm">
                Comparing block finality, gas economics, MEV protection, and batch engine
                capacity across inscription networks.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] text-[#7c887c] uppercase text-[10px]">
                    <th className="py-4 px-5 font-bold">Metric / Feature</th>
                    <th className="py-4 px-5 text-[#CCFF00] font-bold bg-[#CCFF00]/[0.07] rounded-t-xl">
                      Quantum Hood (Robinhood L2)
                    </th>
                    <th className="py-4 px-5">Bitcoin BRC-20</th>
                    <th className="py-4 px-5">Ethereum Ethscriptions</th>
                    <th className="py-4 px-5">Solana SPL-20</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-5 text-gray-300 font-medium">
                      Block Finality
                    </td>
                    <td className="py-4 px-5 text-[#CCFF00] font-bold bg-[#CCFF00]/[0.04]">
                      ~100 Milliseconds
                    </td>
                    <td className="py-4 px-5 text-[#7c887c]">10 – 60 Minutes</td>
                    <td className="py-4 px-5 text-[#7c887c]">12 – 15 Seconds</td>
                    <td className="py-4 px-5 text-[#7c887c]">~400 – 800ms</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-5 text-gray-300 font-medium">
                      Average Gas Cost
                    </td>
                    <td className="py-4 px-5 text-[#00C805] font-bold bg-[#CCFF00]/[0.04]">
                      &lt; $0.005 (&lt; 0.000005 ETH)
                    </td>
                    <td className="py-4 px-5 text-[#7c887c]">$15.00 – $80.00</td>
                    <td className="py-4 px-5 text-[#7c887c]">$5.00 – $25.00</td>
                    <td className="py-4 px-5 text-[#7c887c]">$0.002 – $0.02</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-5 text-gray-300 font-medium">
                      Quantum Security
                    </td>
                    <td className="py-4 px-5 text-[#CCFF00] font-bold bg-[#CCFF00]/[0.04]">
                      ML-DSA Lattice + FCFS
                    </td>
                    <td className="py-4 px-5 text-[#7c887c]">ECDSA Only</td>
                    <td className="py-4 px-5 text-[#7c887c]">Priority Gas Wars</td>
                    <td className="py-4 px-5 text-[#7c887c]">Ed25519 Only</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-5 text-gray-300 font-medium">
                      Turbo Batch Engine
                    </td>
                    <td className="py-4 px-5 text-[#CCFF00] font-bold bg-[#CCFF00]/[0.04]">
                      Up to 1,000x in 1 Tx
                    </td>
                    <td className="py-4 px-5 text-[#7c887c]">1x Single Tx</td>
                    <td className="py-4 px-5 text-[#7c887c]">High Gas Multiplier</td>
                    <td className="py-4 px-5 text-[#7c887c]">Compute Unit Cap</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 02: INTERACTIVE QRC-20 STUDIO
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-white/[0.06] relative">
        <div className="max-w-[1320px] mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="hud-pill">
              <Terminal className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span>QUANTUM WORKBENCH</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-white">
              Interactive <span className="text-[#CCFF00]">QRC-20 Studio</span>
            </h2>
            <p className="text-[#889488] font-sans text-sm sm:text-base">
              Configure batch parameters and inspect live UTF-8 calldata ready for
              Robinhood Chain L2 broadcast.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 cyber-bento p-6 sm:p-8 space-y-6 flex flex-col justify-between">
              <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-full bg-[#050705] border border-white/[0.08]">
                {(
                  [
                    { id: 'mint', label: 'Turbo Mint', icon: Zap },
                    { id: 'deploy', label: 'Deploy Spec', icon: Rocket },
                    { id: 'transfer', label: 'Transfer', icon: Send },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStudioTab(tab.id)}
                      className={`py-2 text-xs font-sans font-bold rounded-full transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        studioTab === tab.id
                          ? 'bg-[#CCFF00] text-black shadow-md'
                          : 'text-[#889488] hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {studioTab === 'mint' && (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-mono text-[#889488] block mb-2 font-bold">
                      1. Target Quantum Inscription
                    </label>
                    <div className="flex gap-2.5">
                      {(['QHOOD', 'HOODI'] as const).map((tk) => (
                        <button
                          key={tk}
                          type="button"
                          onClick={() => setMintSimTick(tk)}
                          className={`flex-1 py-2.5 px-4 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                            mintSimTick === tk
                              ? 'bg-[#CCFF00]/12 border-[#CCFF00] text-[#CCFF00]'
                              : 'bg-[#050705] border-white/[0.08] text-gray-400 hover:text-white'
                          }`}
                        >
                          <span>${tk}</span>
                          <span className="text-[10px] font-normal text-gray-400">
                            {ROBINHOOD_MINT_PRICE_PER_UNIT} ETH
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className="text-[#889488] font-bold">
                        2. Batch Multiplier
                      </span>
                      <span className="text-[#CCFF00] font-black text-sm">
                        {mintSimRepeat}x
                      </span>
                    </div>

                    <div className="flex gap-2 mb-3">
                      {[1, 10, 50, 100, 500, 1000].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setMintSimRepeat(val)}
                          className={`flex-1 py-1.5 rounded-lg border text-[11px] font-mono font-bold transition-all cursor-pointer ${
                            mintSimRepeat === val
                              ? 'bg-[#CCFF00] text-black border-[#CCFF00]'
                              : 'bg-[#050705] border-white/[0.08] text-gray-400 hover:text-white'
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
                      className="w-full accent-[#CCFF00] cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#050705] border border-white/[0.07] text-xs font-mono">
                    <div>
                      <span className="text-[#6f7b6f] text-[10px] block">
                        Total Yield
                      </span>
                      <span className="text-white font-bold">
                        {(mintLimitPerOp * mintSimRepeat).toLocaleString()} $
                        {mintSimTick}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6f7b6f] text-[10px] block">
                        Settlement Cost
                      </span>
                      <span className="text-[#CCFF00] font-bold">
                        {(mintPricePerUnit * mintSimRepeat).toFixed(4)} ETH
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/mint?tick=${mintSimTick}`}
                    className="btn-rh-primary w-full text-center block !py-3.5"
                  >
                    Launch Turbo Mint ({mintSimRepeat}x) →
                  </Link>
                </div>
              )}

              {studioTab === 'deploy' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[11px] font-mono text-[#889488] block mb-1">
                      Ticker Symbol (Max 8 chars)
                    </label>
                    <input
                      type="text"
                      value={deployTick}
                      onChange={(e) =>
                        setDeployTick(e.target.value.toUpperCase().slice(0, 8))
                      }
                      className="w-full bg-[#050705] border border-white/[0.09] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#CCFF00]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-mono text-[#889488] block mb-1">
                        Max Supply Cap
                      </label>
                      <input
                        type="number"
                        value={deploySupply}
                        onChange={(e) => setDeploySupply(e.target.value)}
                        className="w-full bg-[#050705] border border-white/[0.09] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#CCFF00]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono text-[#889488] block mb-1">
                        Mint Limit / Op
                      </label>
                      <input
                        type="number"
                        value={deployLimit}
                        onChange={(e) => setDeployLimit(e.target.value)}
                        className="w-full bg-[#050705] border border-white/[0.09] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#CCFF00]"
                      />
                    </div>
                  </div>
                  <Link
                    href="/deploy"
                    className="btn-rh-primary w-full text-center block mt-2 !py-3.5"
                  >
                    Open Full Deploy Terminal →
                  </Link>
                </div>
              )}

              {studioTab === 'transfer' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-mono text-[#889488] block mb-1">
                        Ticker Symbol
                      </label>
                      <input
                        type="text"
                        value={transferSimTick}
                        onChange={(e) =>
                          setTransferSimTick(e.target.value.toUpperCase())
                        }
                        className="w-full bg-[#050705] border border-white/[0.09] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#CCFF00]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-mono text-[#889488] block mb-1">
                        Amount
                      </label>
                      <input
                        type="number"
                        value={transferSimAmt}
                        onChange={(e) => setTransferSimAmt(e.target.value)}
                        className="w-full bg-[#050705] border border-white/[0.09] rounded-xl px-4 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-[#CCFF00]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-[#889488] block mb-1">
                      Recipient 0x Address
                    </label>
                    <input
                      type="text"
                      value={transferSimTo}
                      onChange={(e) => setTransferSimTo(e.target.value)}
                      className="w-full bg-[#050705] border border-white/[0.09] rounded-xl px-4 py-2.5 font-mono text-xs text-gray-300 focus:outline-none focus:border-[#CCFF00]"
                    />
                  </div>
                  <Link
                    href="/transfer"
                    className="btn-rh-primary w-full text-center block mt-2 !py-3.5"
                  >
                    Open Transfer Terminal →
                  </Link>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 cyber-bento-highlight p-6 sm:p-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5000]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00]/85" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00C805]/90" />
                    <span className="text-[11px] font-mono text-[#889488] ml-2">
                      QRC-20 Calldata Schema Inspector
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        studioTab === 'deploy'
                          ? deployPayload
                          : studioTab === 'mint'
                          ? mintPayload
                          : transferPayload,
                        'studio'
                      )
                    }
                    className="p-1.5 rounded-lg bg-[#050705] hover:bg-white/[0.08] border border-white/[0.08] text-gray-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy payload"
                  >
                    {copiedCode === 'studio' ? (
                      <Check className="w-3.5 h-3.5 text-[#CCFF00]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[#050705] border border-white/[0.07] font-mono text-xs text-[#CCFF00] overflow-x-auto min-h-[168px]">
                  <pre className="whitespace-pre">
                    {studioTab === 'deploy'
                      ? deployPayload
                      : studioTab === 'mint'
                      ? mintPayload
                      : transferPayload}
                  </pre>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/[0.08] text-xs font-mono">
                <div>
                  <span className="text-[#6f7b6f] block text-[10px]">
                    Specification
                  </span>
                  <span className="text-white font-bold">
                    QRC-20 Quantum v1.0
                  </span>
                </div>
                <div>
                  <span className="text-[#6f7b6f] block text-[10px]">
                    Estimated L2 Gas
                  </span>
                  <strong className="text-[#00C805] font-bold">
                    &lt; 0.000005 ETH (&lt; $0.005)
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 03: LIVE LAUNCHPAD
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-white/[0.06] relative">
        <div className="max-w-[1320px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="hud-pill">
                <Boxes className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span>ACTIVE LAUNCHPAD</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-white">
                Live <span className="text-[#CCFF00]">Quantum Mints</span>
              </h2>
              <p className="text-[#889488] font-sans text-sm sm:text-base">
                Verified QRC-20 inscription deployments minting right now on Robinhood Chain.
              </p>
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#0B0E0B] border border-white/[0.08]">
              {(
                [
                  { id: 'all', label: 'All Tokens' },
                  { id: 'genesis', label: 'Genesis ($QHOOD)' },
                  { id: 'active', label: 'Ecosystem ($HOODI)' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTokenFilter(f.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-sans font-bold transition-all cursor-pointer ${
                    tokenFilter === f.id
                      ? 'bg-[#CCFF00] text-black'
                      : 'text-[#889488] hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTokens.map((tok) => {
              const mintedNum = Number(tok.minted);
              const maxNum = Number(tok.max);
              const pct = ((mintedNum / maxNum) * 100).toFixed(2);
              const isGenesis = tok.tick.toUpperCase() === 'QHOOD';

              return (
                <div
                  key={tok.tick}
                  className={`${
                    isGenesis ? 'cyber-bento-highlight' : 'cyber-bento'
                  } p-7 space-y-6 flex flex-col justify-between rounded-[24px]`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center overflow-hidden shadow-[0_0_22px_rgba(204,255,0,0.28)]">
                          <img
                            src="/quantum-hood-logo.png"
                            alt={tok.tick}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-xl text-white">
                              ${tok.tick}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-mono font-bold ${
                                isGenesis
                                  ? 'bg-[#CCFF00] text-black'
                                  : 'bg-[#00C805]/15 text-[#00C805] border border-[#00C805]/35'
                              }`}
                            >
                              {isGenesis ? 'GENESIS #1' : 'ACTIVE'}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#7c887c] font-mono">
                            {shortAddr(tok.creator)} · QRC-20
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[#CCFF00] font-mono font-bold text-xl">
                          {pct}%
                        </span>
                        <span className="text-[10px] text-[#6f7b6f] font-mono block">
                          Minted
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="w-full h-2.5 rounded-full bg-[#050705] border border-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#00C805] via-[#7CE800] to-[#CCFF00]"
                          style={{ width: `${Math.max(Number(pct), 2)}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs font-mono text-[#7c887c]">
                        <span>
                          Limit / Op:{' '}
                          <strong className="text-white">
                            {Number(tok.lim).toLocaleString()}
                          </strong>
                        </span>
                        <span>
                          Max Cap:{' '}
                          <strong className="text-white">
                            {Number(tok.max).toLocaleString()}
                          </strong>
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#050705] border border-white/[0.07] text-xs font-mono">
                      <div>
                        <span className="text-[#6f7b6f] text-[10px] block">
                          Holders
                        </span>
                        <span className="text-white font-bold">
                          {tok.holders.toLocaleString()} wallets
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6f7b6f] text-[10px] block">
                          Unit Mint Fee
                        </span>
                        <span className="text-[#CCFF00] font-bold">
                          {ROBINHOOD_MINT_PRICE_PER_UNIT} ETH
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <Link
                      href={`/mint?tick=${tok.tick}`}
                      className="btn-rh-primary w-full !py-3 text-xs text-center"
                    >
                      Inscribe ${tok.tick} →
                    </Link>
                    <Link
                      href="/market"
                      className="btn-rh-secondary w-full !py-3 text-xs text-center"
                    >
                      Trade on DEX
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 04: SUPPORTED ROBINHOOD CHAIN WALLETS
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-white/[0.06] relative">
        <div className="max-w-[1320px] mx-auto space-y-14">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="hud-pill">
              <Users className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span>ROBINHOOD CHAIN ECOSYSTEM</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-white">
              Compatible <span className="text-[#CCFF00]">EVM Wallets</span>
            </h2>
            <p className="text-[#889488] font-sans text-sm sm:text-base">
              Connect seamlessly with Robinhood Wallet and leading EVM extensions —
              Chain ID {ROBINHOOD_CHAIN_ID} configures automatically.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
            {[
              {
                name: 'Robinhood',
                sub: 'Featured #1',
                icon: '/robinhood-logo.svg',
                url: 'https://robinhood.com/web3-wallet',
                featured: true,
              },
              {
                name: 'MetaMask',
                sub: 'EVM Standard',
                icon: '/metamask-logo.svg',
                url: 'https://metamask.io/',
              },
              {
                name: 'OKX Web3',
                sub: 'Multi-Chain',
                icon: '/okx-logo.svg',
                url: 'https://www.okx.com/web3',
              },
              {
                name: 'Rabby',
                sub: 'Pro DeFi',
                icon: '/rabby-logo.svg',
                url: 'https://rabby.io/',
              },
              {
                name: 'Coinbase',
                sub: 'Smart Wallet',
                icon: '/coinbase-logo.svg',
                url: 'https://www.coinbase.com/wallet',
              },
              {
                name: 'Rainbow',
                sub: 'Orbit L2',
                icon: '/rainbow-logo.svg',
                url: 'https://rainbow.me/',
              },
              {
                name: 'Bitget',
                sub: 'Web3 App',
                icon: '/bitget-logo.svg',
                url: 'https://web3.bitget.com/',
              },
              {
                name: 'Trust Wallet',
                sub: 'Self-Custody',
                icon: '/trustwallet-logo.svg',
                url: 'https://trustwallet.com/',
              },
            ].map((w) => (
              <a
                key={w.name}
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 rounded-2xl flex flex-col items-center gap-2.5 transition-all text-center group ${
                  w.featured
                    ? 'bg-[#0E130E] border border-[#CCFF00]/60 shadow-[0_0_24px_rgba(204,255,0,0.14)]'
                    : 'bg-[#0B0E0B] border border-white/[0.08] hover:border-[#CCFF00]/40'
                }`}
              >
                <img
                  src={w.icon}
                  alt={w.name}
                  className="w-9 h-9 object-contain rounded-lg group-hover:scale-110 transition-transform"
                />
                <span className="font-sans text-xs font-bold text-white">
                  {w.name}
                </span>
                <span
                  className={`text-[9.5px] font-mono ${
                    w.featured ? 'text-[#CCFF00] font-bold' : 'text-[#7c887c]'
                  }`}
                >
                  {w.sub}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 05: FAQ + FINAL CTA
         ═══════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-8 border-b border-white/[0.06] relative">
        <div className="max-w-[920px] mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="hud-pill">
              <HelpCircle className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span>PROTOCOL FAQ</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-white">
              Frequently Asked <span className="text-[#CCFF00]">Questions</span>
            </h2>
          </div>

          <div className="space-y-3.5">
            {[
              {
                q: 'What is Quantum Hood — the First Quantum Inscription on Robinhood?',
                a: 'Quantum Hood introduces the QRC-20 post-quantum inscription standard on Robinhood Chain (Chain ID 4663). Deterministic UTF-8 JSON commands with ML-DSA lattice commitments are embedded directly inside EVM calldata with ~100ms FCFS finality.',
              },
              {
                q: 'Which wallets can I use on Robinhood Chain?',
                a: 'Robinhood Wallet, MetaMask, OKX Web3, Rabby, Coinbase Wallet, Rainbow, Bitget, Trust Wallet, Binance Web3, and Ledger. Connecting auto-configures Chain ID 4663 in one click.',
              },
              {
                q: 'How does the 1,000x turbo batch engine work?',
                a: 'Quantum Hood encodes repeat batch mint multipliers directly into a single EVM calldata transaction on Arbitrum Orbit Nitro, costing fractions of a cent in L2 ETH gas.',
              },
            ].map((item) => (
              <div key={item.q} className="cyber-bento p-6 space-y-2">
                <h3 className="font-display text-base font-bold text-white">
                  {item.q}
                </h3>
                <p className="text-sm text-[#889488] font-sans leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 px-4 sm:px-8 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(204,255,0,0.09)_0%,rgba(0,200,5,0.06)_40%,transparent_72%)] pointer-events-none" />

        <div className="relative max-w-3xl mx-auto space-y-7 z-10">
          <div className="hud-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#CCFF00]" />
            <span>FIRST QUANTUM PROTOCOL INSCRIPTION ON ROBINHOOD</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-[-0.03em] leading-[1.05]">
            Ready to inscribe on <br />
            <span className="text-[#CCFF00] neon-text-glow">Robinhood Chain?</span>
          </h2>

          <p className="text-[#8f9b8f] font-sans text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
            Inscribe Genesis $QHOOD, deploy custom QRC-20 tickers, or trade peer-to-peer
            with 100ms FCFS finality and sub-cent ETH gas.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link href="/mint?tick=QHOOD" className="btn-rh-primary text-sm !py-4 !px-8">
              <Zap className="w-4 h-4 text-black fill-black" />
              <span>Inscribe $QHOOD Genesis ({heroPct}%)</span>
            </Link>

            <Link href="/airdrop" className="btn-rh-secondary text-sm !py-4 !px-7">
              <Sparkles className="w-4 h-4 text-[#FF5000]" />
              <span>Airdrop Sold Out (Post-Mint Claim)</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
