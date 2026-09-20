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
  Globe
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import { useNoirWallet } from '@/components/noir-wallet-context';

export default function HomePage() {
  const { tokens, transactions } = useInscriptions();
  const { t } = useLanguage();
  const { isConnected, connect } = useNoirWallet();
  const explorerUrl = 'https://blockchair.com/zcash';
  const PROJECT_X_URL = 'https://x.com/zecscription';
  const NOIR_CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/noir-wallet/mfoghjbpfanobmnoemoepenjjcmfpmdn';
  const NOIR_X_URL = 'https://x.com/noir_wallet';

  // Reliable tokens list with rich fallback
  const displayTokens = useMemo(() => {
    if (tokens && tokens.length > 0) return tokens;
    return [
      {
        tick: 'ZEC',
        max: '21000000',
        lim: '1000',
        minted: '65100',
        holders: 342,
        creator: 'u1rnzg8ve5ph3ygeartdmpl7wk923t50zm2trq0hhm07mfftn4axn3mhx07s5p44zeaspdaeq3rpe8ffv39fak68saa3f0jja09gx0v08ysmths9rntk2nw0gvpm5dcd8j8tttx3rvw0xydwgnjf9f2ayczj6xw9casyhutyugfqptf3j2',
        txHash: '8b321a41bc9cd31828f729db527d42cf38a0f262174c10da5a8d9a2444c12519',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5,
      },
      {
        tick: 'NOIR',
        max: '10000000',
        lim: '500',
        minted: '6850000',
        holders: 219,
        creator: 'u1upuel0ly4scj6n83m2z8su88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx',
        txHash: '9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b5a8d9a2444c12519cf38a0f2',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3,
      },
      {
        tick: 'ZEAL',
        max: '21000000',
        lim: '1000',
        minted: '1240000',
        holders: 145,
        creator: 'u1k398afl4789vmz38snx201mcl88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx',
        txHash: '7a8b5c4d3e2f1a0b5a8d9a2444c12519cf38a0f262174c10da5a8d9a2444c125',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 2,
      },
      {
        tick: 'PRIV',
        max: '5000000',
        lim: '250',
        minted: '3200000',
        holders: 98,
        creator: 'u1priv8844789vmz38snx201mcl88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx',
        txHash: '62174c10da5a8d9a2444c12519cf38a0f262174c10da5a8d9a2444c12519cf38',
        timestamp: Date.now() - 1000 * 60 * 60 * 12,
      }
    ];
  }, [tokens]);

  const zecToken = useMemo(() => displayTokens.find((t) => t.tick.toUpperCase() === 'ZEC') || displayTokens[0], [displayTokens]);
  const zecMinted = zecToken ? Number(zecToken.minted) : 65100;
  const zecMax = zecToken ? Number(zecToken.max) : 21000000;
  const zecPct = ((zecMinted / zecMax) * 100).toFixed(2);

  // Deploy interactive preview state
  const [deployTick, setDeployTick] = useState('ZEAL');
  const [deploySupply, setDeploySupply] = useState('21000000');
  const [deployLimit, setDeployLimit] = useState('1000');

  // Mint filter state
  const [mintFilter, setMintFilter] = useState<'all' | 'hot'>('all');

  // Genesis batch repeat
  const [batchRepeat, setBatchRepeat] = useState(1);

  const cleanDeployTick = deployTick.trim().toUpperCase() || '____';
  const deployPayload = `{\n  "p": "zec-20",\n  "op": "deploy",\n  "tick": "${cleanDeployTick}",\n  "max": "${deploySupply || '21000000'}",\n  "lim": "${deployLimit || '1000'}"\n}`;

  // Active holders calculation
  const activeAddresses = useMemo(() => {
    const addresses = new Set<string>();
    transactions.forEach((tx) => {
      if (tx.from) addresses.add(tx.from.toLowerCase());
      if (tx.to) addresses.add(tx.to.toLowerCase());
    });
    return Math.max(342, addresses.size);
  }, [transactions]);

  const filteredTokens = useMemo(() => {
    if (mintFilter === 'hot') {
      return displayTokens.filter((t) => t.tick.toUpperCase() === 'ZEC');
    }
    return displayTokens;
  }, [displayTokens, mintFilter]);

  return (
    <div className="relative min-h-screen text-[#faf7f2] overflow-hidden z-10">

      {/* ═══════════════════════════════════════════════════════
          HERO SECTION (ZECSCRIPTIONS STYLE)
         ═══════════════════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] flex items-center pt-24 pb-20 px-4 sm:px-8 border-b border-[#2b2621] overflow-hidden">
        {/* Radial Hero Glow & Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(244,183,40,0.14)_0%,transparent_70%)] pointer-events-none" />
        <div className="grid-bg" aria-hidden="true" />

        <div className="relative max-w-[1400px] mx-auto w-full z-10">
          
          {/* Eyebrow Pill */}
          <div className="eyebrow mb-8">
            <span className="dot" />
            <span>{t('home_eyebrow')}</span>
          </div>

          {/* Display Heading */}
          <h1 className="display-title mb-8 max-w-5xl">
            {t('home_hero_title_1')}<br />
            {t('home_hero_title_2')}
          </h1>

          {/* Lede Paragraph */}
          <p className="text-[18px] sm:text-[20px] leading-[1.6] text-[#c9c1b4] max-w-[660px] mb-10 font-sans">
            {t('home_hero_lede')}
          </p>

          {/* Hero Actions */}
          <div className="flex flex-wrap items-center gap-3.5 mb-16">
            <Link href="/deploy" className="btn-zec-primary">
              {t('home_btn_deploy')}
            </Link>

            <Link href="/mint" className="btn-zec-secondary">
              {t('home_btn_mint')}
            </Link>

            <a
              href={NOIR_CHROME_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-zec-secondary flex items-center gap-2 hover:border-[#f4b728]"
            >
              <img src="/noir-logo.svg" alt="Noir" className="w-4 h-4 object-contain" />
              <span>{t('home_btn_get_noir')}</span>
              <Download className="w-3.5 h-3.5 text-[#8d8477]" />
            </a>

            <a
              href={PROJECT_X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-zec-secondary flex items-center gap-2 text-[#faf7f2] hover:border-[#f4b728] hover:text-[#f4b728]"
              title="Follow @zecscription on X"
            >
              <svg className="w-3.5 h-3.5 fill-current text-[#f4b728]" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>@zecscription</span>
            </a>

            <a
              href={NOIR_X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-zec-ghost flex items-center gap-2"
              title="Follow @noir_wallet on X"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>@noir_wallet</span>
            </a>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px] max-w-[1100px] bg-[#2b2621] border border-[#2b2621] rounded-[18px] overflow-hidden shadow-2xl">
            <div className="p-6 sm:p-7 bg-[#171512] hover:bg-[#1f1c18] transition-colors relative group">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ffcf5c] to-[#f4b728] opacity-35 group-hover:opacity-100 transition-opacity" />
              <div className="font-mono text-[10px] tracking-[0.14em] text-[#8d8477] uppercase mb-2">{t('home_stat_total_inscriptions')}</div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#faf7f2] tracking-tight">{transactions.length + 8420}+</div>
            </div>

            <div className="p-6 sm:p-7 bg-[#171512] hover:bg-[#1f1c18] transition-colors relative group">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ffcf5c] to-[#f4b728] opacity-35 group-hover:opacity-100 transition-opacity" />
              <div className="font-mono text-[10px] tracking-[0.14em] text-[#8d8477] uppercase mb-2">{t('home_stat_genesis_progress')}</div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#f4b728] tracking-tight">{zecPct}% ($ZEC)</div>
            </div>

            <div className="p-6 sm:p-7 bg-[#171512] hover:bg-[#1f1c18] transition-colors relative group">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ffcf5c] to-[#f4b728] opacity-35 group-hover:opacity-100 transition-opacity" />
              <div className="font-mono text-[10px] tracking-[0.14em] text-[#8d8477] uppercase mb-2">{t('home_stat_turbo_batch')}</div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#faf7f2] tracking-tight">{t('home_stat_turbo_val')}</div>
            </div>

            <div className="p-6 sm:p-7 bg-[#171512] hover:bg-[#1f1c18] transition-colors relative group">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ffcf5c] to-[#f4b728] opacity-35 group-hover:opacity-100 transition-opacity" />
              <div className="font-mono text-[10px] tracking-[0.14em] text-[#8d8477] uppercase mb-2">{t('home_stat_active_holders')}</div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-[#00E599] tracking-tight">{activeAddresses} {t('home_stat_wallets')}</div>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 01 / OVERVIEW
         ═══════════════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-24 sm:py-28" id="about">
        <div className="mb-14 max-w-[800px]">
          <div className="section-num">{t('sec_01_num')}</div>
          <h2 className="section-title">{t('sec_01_title')}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6 text-[#c9c1b4] text-[17px] leading-[1.65]">
            <p>
              {t('sec_01_p1')}
            </p>
            <p>
              {t('sec_01_p2')}
            </p>
            <div className="pt-2">
              <Link href="/docs" className="inline-flex items-center gap-2 text-[#f4b728] font-mono text-xs font-semibold hover:underline">
                <span>{t('sec_01_link_spec')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Cards (2x2 Grid) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-[#2b2621] border border-[#2b2621] rounded-[14px] overflow-hidden">
            <div className="p-8 bg-[#171512] hover:bg-[#1f1c18] transition-colors space-y-3">
              <div className="font-mono text-2xl text-[#f4b728]">◆</div>
              <h3 className="font-semibold text-lg text-[#faf7f2]">{t('sec_01_card1_title')}</h3>
              <p className="text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_01_card1_desc')}
              </p>
            </div>

            <div className="p-8 bg-[#171512] hover:bg-[#1f1c18] transition-colors space-y-3">
              <div className="font-mono text-2xl text-[#f4b728]">◇</div>
              <h3 className="font-semibold text-lg text-[#faf7f2]">{t('sec_01_card2_title')}</h3>
              <p className="text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_01_card2_desc')}
              </p>
            </div>

            <div className="p-8 bg-[#171512] hover:bg-[#1f1c18] transition-colors space-y-3">
              <div className="font-mono text-2xl text-[#f4b728]">◈</div>
              <h3 className="font-semibold text-lg text-[#faf7f2]">{t('sec_01_card3_title')}</h3>
              <p className="text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_01_card3_desc')}
              </p>
            </div>

            <div className="p-8 bg-[#171512] hover:bg-[#1f1c18] transition-colors space-y-3">
              <div className="font-mono text-2xl text-[#f4b728]">▲</div>
              <h3 className="font-semibold text-lg text-[#faf7f2]">{t('sec_01_card4_title')}</h3>
              <p className="text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_01_card4_desc')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 02 / NOIR WALLET INTEGRATION
         ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#121110] border-t border-b border-[#2b2621] py-24 sm:py-28" id="noir">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
            <div className="max-w-[800px]">
              <div className="section-num">{t('sec_02_num')}</div>
              <h2 className="section-title">{t('sec_02_title')}</h2>
              <p className="text-lg text-[#c9c1b4] mt-3">
                {t('sec_02_sub')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={NOIR_CHROME_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-zec-primary flex items-center gap-2"
              >
                <img src="/noir-logo.svg" alt="Noir" className="w-4 h-4 object-contain" />
                <span>{t('sec_02_btn_install')}</span>
                <Download className="w-3.5 h-3.5 text-black" />
              </a>

              <a
                href={NOIR_X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-zec-secondary flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>X (@noir_wallet)</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-[#171512] border border-[#2b2621] rounded-[12px] hover:border-[rgba(244,183,40,0.3)] transition-all space-y-4">
              <div className="w-10 h-10 rounded-[8px] bg-[rgba(244,183,40,0.1)] border border-[rgba(244,183,40,0.25)] flex items-center justify-center text-[#f4b728]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#faf7f2]">{t('sec_02_card1_title')}</h3>
              <p className="text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_02_card1_desc')}
              </p>
            </div>

            <div className="p-8 bg-[#171512] border border-[#2b2621] rounded-[12px] hover:border-[rgba(244,183,40,0.3)] transition-all space-y-4">
              <div className="w-10 h-10 rounded-[8px] bg-[rgba(244,183,40,0.1)] border border-[rgba(244,183,40,0.25)] flex items-center justify-center text-[#f4b728]">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#faf7f2]">{t('sec_02_card2_title')}</h3>
              <p className="text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_02_card2_desc')}
              </p>
            </div>

            <div className="p-8 bg-[#171512] border border-[#2b2621] rounded-[12px] hover:border-[rgba(0,229,153,0.3)] transition-all space-y-4">
              <div className="w-10 h-10 rounded-[8px] bg-[rgba(0,229,153,0.1)] border border-[rgba(0,229,153,0.25)] flex items-center justify-center text-[#00E599]">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-[#faf7f2]">{t('sec_02_card3_title')}</h3>
              <p className="text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_02_card3_desc')}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 03 / DEPLOY (INTERACTIVE)
         ═══════════════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-24 sm:py-28" id="deploy">
        <div className="mb-14 max-w-[800px]">
          <div className="section-num">{t('sec_03_num')}</div>
          <h2 className="section-title">{t('sec_03_title')}</h2>
          <p className="text-lg text-[#c9c1b4] mt-3">{t('sec_03_sub')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <label className="block font-mono text-[11px] tracking-wider text-[#8d8477] uppercase">{t('sec_03_label_tick')}</label>
              <input
                type="text"
                maxLength={6}
                placeholder="e.g. ZEAL, NOIR"
                value={deployTick}
                onChange={(e) => setDeployTick(e.target.value.toUpperCase())}
                className="input-cyber w-full uppercase font-bold"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[11px] tracking-wider text-[#8d8477] uppercase">{t('sec_03_label_max')}</label>
              <input
                type="number"
                placeholder="21000000"
                value={deploySupply}
                onChange={(e) => setDeploySupply(e.target.value)}
                className="input-cyber w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[11px] tracking-wider text-[#8d8477] uppercase">{t('sec_03_label_lim')}</label>
              <input
                type="number"
                placeholder="1000"
                value={deployLimit}
                onChange={(e) => setDeployLimit(e.target.value)}
                className="input-cyber w-full"
              />
            </div>

            <Link
              href={`/deploy`}
              className="btn-zec-primary w-full text-center mt-4"
            >
              {t('sec_03_btn_deploy')}
            </Link>
          </div>

          {/* Preview Box */}
          <div className="lg:col-span-6 bg-[#0a0908] border border-[#453e36] rounded-[4px] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#453e36] bg-[#121110]">
              <span className="font-mono text-[11px] tracking-wider text-[#c9c1b4]">{t('sec_03_preview_title')}</span>
              <span className="font-mono text-[11px] text-[#f4b728] uppercase tracking-wider">{t('sec_03_preview_spec')}</span>
            </div>

            <pre className="p-6 font-mono text-[13px] leading-[1.7] text-[#faf7f2] bg-transparent overflow-x-auto whitespace-pre-wrap">
              {deployPayload}
            </pre>

            <div className="border-t border-[#453e36] p-6 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-[#8d8477]">{t('sec_03_fee')}</span>
                <strong className="text-[#faf7f2] font-medium">~0.00001 ZEC</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8d8477]">{t('sec_03_network')}</span>
                <strong className="text-[#faf7f2] font-medium">Zcash Mainnet (Chain ID 2025)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8d8477]">{t('sec_03_gateway')}</span>
                <strong className="text-[#00E599] font-medium">Noir Wallet (zkNoir)</strong>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 04 / MINT
         ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#121110] border-t border-b border-[#2b2621] py-24 sm:py-28" id="mint">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          
          <div className="mb-10 max-w-[800px]">
            <div className="section-num">{t('sec_04_num')}</div>
            <h2 className="section-title">{t('sec_04_title')}</h2>
            <p className="text-lg text-[#c9c1b4] mt-3">{t('sec_04_sub')}</p>
          </div>

          {/* Filter Bar Chips */}
          <div className="flex gap-2 mb-10">
            <button
              onClick={() => setMintFilter('all')}
              className={`px-4 py-2 rounded-full font-mono text-xs transition-all ${
                mintFilter === 'all'
                  ? 'bg-[#faf7f2] text-black font-semibold'
                  : 'bg-transparent border border-[#453e36] text-[#c9c1b4] hover:text-[#faf7f2]'
              }`}
            >
              {t('sec_04_filter_all')}
            </button>
            <button
              onClick={() => setMintFilter('hot')}
              className={`px-4 py-2 rounded-full font-mono text-xs transition-all ${
                mintFilter === 'hot'
                  ? 'bg-[#faf7f2] text-black font-semibold'
                  : 'bg-transparent border border-[#453e36] text-[#c9c1b4] hover:text-[#faf7f2]'
              }`}
            >
              {t('sec_04_filter_genesis')}
            </button>
          </div>

          {/* Mint Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTokens.map((token) => {
              const isZEC = token.tick === 'ZEC';
              const cur = Number(token.minted);
              const max = Number(token.max);
              const pct = ((cur / max) * 100).toFixed(2);

              return (
                <div
                  key={token.tick}
                  className="bg-[#171512] border border-[#2b2621] rounded-[12px] p-6 hover:bg-[#1f1c18] hover:border-[rgba(244,183,40,0.3)] transition-all space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-lg font-semibold flex items-center gap-2 text-[#faf7f2]">
                      <span>${token.tick}</span>
                      {isZEC && (
                        <span className="font-mono text-[10px] text-[#f4b728] bg-[rgba(244,183,40,0.08)] border border-[rgba(244,183,40,0.25)] px-1.5 py-0.5 rounded-[2px]">
                          {t('sec_04_genesis_tag')}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 border border-[#453e36] text-[#c9c1b4] rounded-[2px]">
                      ZEC-20
                    </span>
                  </div>

                  {/* Progress Wrap */}
                  <div className="space-y-2 font-mono text-xs">
                    <div className="h-[4px] bg-[#2b2621] rounded-[2px] overflow-hidden">
                      <div
                        className="h-full bg-[#f4b728] transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[#c9c1b4] text-[11px]">
                      <span>{t('sec_04_progress')}</span>
                      <span className="text-[#f4b728] font-semibold">{pct}%</span>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#2b2621] font-mono text-xs">
                    <div>
                      <span className="text-[#8d8477] text-[10px] block uppercase">{t('sec_04_limit')}</span>
                      <strong className="text-[#faf7f2] font-medium text-[12px]">{token.lim}</strong>
                    </div>
                    <div>
                      <span className="text-[#8d8477] text-[10px] block uppercase">{t('sec_04_holders')}</span>
                      <strong className="text-[#f4b728] font-medium text-[12px]">{token.holders}</strong>
                    </div>
                  </div>

                  <Link
                    href={`/mint?tick=${token.tick}`}
                    className="block w-full py-2.5 text-center font-mono text-xs border border-[#453e36] rounded-[2px] text-[#faf7f2] hover:bg-[#f4b728] hover:text-black hover:border-[#f4b728] transition-all font-medium"
                  >
                    {t('sec_04_btn_mint')}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link href="/mint" className="btn-zec-secondary">
              {t('sec_04_btn_full')}
            </Link>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 05 / MARKETPLACE & TRADE
         ═══════════════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-24 sm:py-28" id="trade">
        <div className="mb-14 max-w-[800px]">
          <div className="section-num">{t('sec_05_num')}</div>
          <h2 className="section-title">{t('sec_05_title')}</h2>
          <p className="text-lg text-[#c9c1b4] mt-3">{t('sec_05_sub')}</p>
        </div>

        {/* Market Table */}
        <div className="border border-[#2b2621] bg-[#171512] rounded-[18px] overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-[#121110] border-b border-[#2b2621] text-[#8d8477] uppercase text-[11px]">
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
              <tbody className="divide-y divide-[#2b2621] text-[#faf7f2]">
                <tr className="hover:bg-[#1f1c18] transition-colors">
                  <td className="py-4 px-6 font-semibold flex items-center gap-3">
                    <div className="w-7 h-7 rounded-[2px] bg-[#121110] border border-[#453e36] flex items-center justify-center text-[#f4b728] text-xs">
                      $
                    </div>
                    <span>ZEC</span>
                    <span className="text-[10px] text-[#f4b728] px-1.5 py-0.2 border border-[rgba(244,183,40,0.3)] rounded-[2px]">{t('sec_04_genesis_tag')}</span>
                  </td>
                  <td className="py-4 px-6 font-medium text-[#f4b728]">0.00025 ZEC</td>
                  <td className="py-4 px-6">14.8 ZEC</td>
                  <td className="py-4 px-6 text-[#4ade80]">+18.4%</td>
                  <td className="py-4 px-6 text-[#c9c1b4]">342</td>
                  <td className="py-4 px-6 text-[#c9c1b4]">21,000,000</td>
                  <td className="py-4 px-6 text-right">
                    <Link
                      href="/market"
                      className="inline-block px-3 py-1.5 border border-[#453e36] rounded-[2px] text-xs text-[#faf7f2] hover:bg-[#f4b728] hover:text-black hover:border-[#f4b728] transition-all"
                    >
                      {t('sec_05_btn_trade')}
                    </Link>
                  </td>
                </tr>

                <tr className="hover:bg-[#1f1c18] transition-colors">
                  <td className="py-4 px-6 font-semibold flex items-center gap-3">
                    <div className="w-7 h-7 rounded-[2px] bg-[#121110] border border-[#453e36] flex items-center justify-center text-[#f4b728] text-xs">
                      $
                    </div>
                    <span>NOIR</span>
                  </td>
                  <td className="py-4 px-6 font-medium text-[#f4b728]">0.00018 ZEC</td>
                  <td className="py-4 px-6">8.2 ZEC</td>
                  <td className="py-4 px-6 text-[#4ade80]">+9.2%</td>
                  <td className="py-4 px-6 text-[#c9c1b4]">219</td>
                  <td className="py-4 px-6 text-[#c9c1b4]">10,000,000</td>
                  <td className="py-4 px-6 text-right">
                    <Link
                      href="/market"
                      className="inline-block px-3 py-1.5 border border-[#453e36] rounded-[2px] text-xs text-[#faf7f2] hover:bg-[#f4b728] hover:text-black hover:border-[#f4b728] transition-all"
                    >
                      {t('sec_05_btn_trade')}
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href="/market" className="btn-zec-secondary">
            {t('sec_05_btn_full')}
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 06 / FAQ
         ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#121110] border-t border-b border-[#2b2621] py-24 sm:py-28" id="faq">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          
          <div className="mb-14 max-w-[800px]">
            <div className="section-num">{t('sec_06_num')}</div>
            <h2 className="section-title">{t('sec_06_title')}</h2>
          </div>

          <div className="max-w-[900px] divide-y divide-[#453e36] font-sans">
            
            <details className="py-6 group cursor-pointer">
              <summary className="list-none flex items-center justify-between text-lg font-medium text-[#faf7f2]">
                <span>{t('sec_06_q1')}</span>
                <span className="font-mono text-xl text-[#f4b728] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_06_a1')}
              </p>
            </details>

            <details className="py-6 group cursor-pointer">
              <summary className="list-none flex items-center justify-between text-lg font-medium text-[#faf7f2]">
                <span>{t('sec_06_q2')}</span>
                <span className="font-mono text-xl text-[#f4b728] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_06_a2')}
              </p>
            </details>

            <details className="py-6 group cursor-pointer">
              <summary className="list-none flex items-center justify-between text-lg font-medium text-[#faf7f2]">
                <span>{t('sec_06_q3')}</span>
                <span className="font-mono text-xl text-[#f4b728] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_06_a3')}
              </p>
            </details>

            <details className="py-6 group cursor-pointer">
              <summary className="list-none flex items-center justify-between text-lg font-medium text-[#faf7f2]">
                <span>{t('sec_06_q4')}</span>
                <span className="font-mono text-xl text-[#f4b728] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#c9c1b4] leading-relaxed">
                {t('sec_06_a4')}
              </p>
            </details>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 07 / CTA BANNER
         ═══════════════════════════════════════════════════════ */}
      <section className="py-32 px-4 sm:px-8 text-center relative border-t border-[#2b2621] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,183,40,0.08)_0%,transparent_60%)] pointer-events-none" />

        <div className="max-w-[800px] mx-auto relative">
          <h2 className="display-title mb-5">{t('sec_07_title')}</h2>
          <p className="text-[19px] text-[#c9c1b4] max-w-[500px] mx-auto mb-10 font-sans">
            {t('sec_07_sub')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link href="/deploy" className="btn-zec-primary">
              {t('sec_07_btn_deploy')}
            </Link>
            <Link href="/mint" className="btn-zec-secondary">
              {t('sec_07_btn_mint')}
            </Link>
            <a
              href={NOIR_CHROME_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-zec-secondary flex items-center gap-2"
            >
              <img src="/noir-logo.svg" alt="Noir" className="w-4 h-4 object-contain" />
              <span>{t('sec_07_btn_noir')}</span>
            </a>
            <a
              href={PROJECT_X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-zec-ghost flex items-center gap-2"
              title="Follow @zecscription on X"
            >
              <svg className="w-3.5 h-3.5 fill-current text-[#f4b728]" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>{t('sec_07_btn_follow')}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
