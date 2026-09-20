'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  TrendingUp, 
  Layers, 
  Zap, 
  ExternalLink, 
  Terminal, 
  ShieldCheck, 
  Lock, 
  Unlock, 
  Boxes, 
  LineChart, 
  Clock, 
  CheckCircle2, 
  Bell, 
  Flame, 
  Activity, 
  Cpu, 
  Wallet,
  Shield,
  Radio
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useNoirWallet } from '@/components/noir-wallet-context';
import { useLanguage } from '@/components/language-context';
import confetti from 'canvas-confetti';

function MarketContent() {
  const { tokens } = useInscriptions();
  const { address, isConnected } = useNoirWallet();
  const { t } = useLanguage();

  // Find Genesis ZEC token stats
  const zecToken = tokens.find((t) => t.tick.toUpperCase() === 'ZEC') || {
    tick: 'ZEC',
    max: '21000000',
    lim: '1000',
    minted: '65100',
    holders: 342,
  };

  const mintedBig = BigInt(zecToken.minted || '65100');
  const maxBig = BigInt(zecToken.max || '21000000');
  const mintProgressPct = maxBig > 0n ? Math.min(100, Number((mintedBig * 10000n) / maxBig) / 100) : 0.31;

  // Sneak peek tabs
  const [activePreview, setActivePreview] = useState<'orderbook' | 'escrow' | 'sweeper'>('orderbook');

  // Notify me form
  const [notifyInput, setNotifyInput] = useState('');
  const [isNotified, setIsNotified] = useState(false);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyInput.trim()) return;

    setIsNotified(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#FFD15C', '#F4B728', '#00E599', '#FFFFFF'],
    });
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10 flex flex-col items-center space-y-10">
      
      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#F4B728]/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#00E599]/8 rounded-full blur-[180px] pointer-events-none" />

      {/* ═══════════════════════════════════════════════════════════════
          1. LIVE TOP TICKER TELEMETRY
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full overflow-hidden border border-[#F4B728]/25 bg-[#07080a]/90 rounded-2xl backdrop-blur-xl p-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-6 text-[11px] font-mono whitespace-nowrap animate-marquee">
          <span className="flex items-center gap-1.5 text-[#F4B728] font-bold">
            <span className="h-2 w-2 rounded-full bg-[#F4B728] animate-ping inline-block" />
            {t('market_telemetry_1')}
          </span>
          <span className="text-gray-500">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_2')} <strong className="text-white">$ZEC (ZEC-20)</strong>
          </span>
          <span className="text-gray-500">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_3')} <strong className="text-[#F4B728]">{mintProgressPct.toFixed(2)}%</strong>
          </span>
          <span className="text-gray-500">•</span>
          <span className="text-gray-300">
            {t('market_telemetry_4')} <strong className="text-[#00E599]">100% VERIFIED</strong>
          </span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          2. HERO SECTION
          ═══════════════════════════════════════════════════════════════ */}
      <div className="text-center space-y-4 max-w-2xl relative">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4B728]/10 border border-[#F4B728]/40 shadow-[0_0_20px_rgba(244,183,40,0.2)]">
          <Shield className="h-3.5 w-3.5 text-[#00E599]" />
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#F4B728] uppercase">
            {t('market_badge')}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
          {t('market_title_1')} <span className="gradient-text-base neon-text-glow">{t('market_title_2')}</span>
        </h1>

        <p className="text-gray-300 text-xs sm:text-sm font-mono leading-relaxed max-w-xl mx-auto">
          {t('market_subtitle')}
        </p>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          3. SNEAK PEEK CONSOLE
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full cyber-bento-highlight p-6 sm:p-8 space-y-6 relative overflow-hidden border border-[#F4B728]/35 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
        <div className="hud-corner-tl" />
        <div className="hud-corner-tr" />
        <div className="hud-corner-bl" />
        <div className="hud-corner-br" />

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4B728]/20 pb-4">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#F4B728]" />
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              {t('market_tab_spec')}
            </span>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-black/60 border border-[#F4B728]/30 font-mono text-[10px] font-bold">
            {(['orderbook', 'escrow', 'sweeper'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActivePreview(tab)}
                className={`px-3.5 py-1.5 rounded-xl uppercase transition-all ${
                  activePreview === tab
                    ? 'bg-[#F4B728] text-black font-black shadow-[0_0_15px_rgba(244,183,40,0.5)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab === 'orderbook' ? t('market_tab_orderbook') : tab === 'escrow' ? t('market_tab_escrow') : t('market_tab_sweeper')}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Tab Content */}
        {activePreview === 'orderbook' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-black/70 border border-[#F4B728]/20 space-y-2">
                <span className="text-gray-400 text-[10px] uppercase font-bold">{t('market_stat_floor')}</span>
                <div className="text-xl font-bold text-[#F4B728]">0.00025 ZEC</div>
                <span className="text-[10px] text-[#00E599]">+18.4% 24h Vol</span>
              </div>
              <div className="p-4 rounded-2xl bg-black/70 border border-[#F4B728]/20 space-y-2">
                <span className="text-gray-400 text-[10px] uppercase font-bold">{t('market_stat_listings')}</span>
                <div className="text-xl font-bold text-white">1,420 Listings</div>
                <span className="text-[10px] text-gray-400">Total 4.2M ZEC</span>
              </div>
              <div className="p-4 rounded-2xl bg-black/70 border border-[#F4B728]/20 space-y-2">
                <span className="text-gray-400 text-[10px] uppercase font-bold">{t('market_stat_settlement')}</span>
                <div className="text-xl font-bold text-[#00E599]">Noir Calldata Relay</div>
                <span className="text-[10px] text-gray-400">0 Smart Contract Risk</span>
              </div>
            </div>

            {/* Mock Listings Table */}
            <div className="overflow-x-auto rounded-2xl border border-[#F4B728]/20 bg-black/60">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-[#07080a] border-b border-[#F4B728]/20 text-gray-400 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">{t('market_th_ins')}</th>
                    <th className="py-3 px-4">{t('market_th_amt')}</th>
                    <th className="py-3 px-4">{t('market_th_price')}</th>
                    <th className="py-3 px-4">{t('market_th_seller')}</th>
                    <th className="py-3 px-4 text-right">{t('market_th_action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4B728]/10 text-gray-300">
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">#8402 ($ZEC)</td>
                    <td className="py-3 px-4 text-[#F4B728] font-bold">1,000 ZEC</td>
                    <td className="py-3 px-4 font-bold text-white">0.25 ZEC</td>
                    <td className="py-3 px-4 text-gray-400 text-[11px]">u1upue...plhx</td>
                    <td className="py-3 px-4 text-right">
                      <button className="btn-cyber-primary px-3 py-1 text-[10px] font-bold uppercase text-black">
                        {t('market_btn_buy')}
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">#8405 ($NOIR)</td>
                    <td className="py-3 px-4 text-[#F4B728] font-bold">500 NOIR</td>
                    <td className="py-3 px-4 font-bold text-white">0.12 ZEC</td>
                    <td className="py-3 px-4 text-gray-400 text-[11px]">u1rnzg...f3j2</td>
                    <td className="py-3 px-4 text-right">
                      <button className="btn-cyber-primary px-3 py-1 text-[10px] font-bold uppercase text-black">
                        {t('market_btn_buy')}
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activePreview === 'escrow' && (
          <div className="p-6 rounded-2xl bg-black/60 border border-[#F4B728]/20 space-y-3 font-mono text-xs">
            <h3 className="text-white font-bold text-sm uppercase text-[#F4B728]">{t('market_escrow_title')}</h3>
            <p className="text-gray-300 leading-relaxed font-sans">
              {t('market_escrow_desc')}
            </p>
          </div>
        )}

        {activePreview === 'sweeper' && (
          <div className="p-6 rounded-2xl bg-black/60 border border-[#F4B728]/20 space-y-3 font-mono text-xs">
            <h3 className="text-white font-bold text-sm uppercase text-[#F4B728]">{t('market_sweeper_title')}</h3>
            <p className="text-gray-300 leading-relaxed font-sans">
              {t('market_sweeper_desc')}
            </p>
          </div>
        )}
      </div>

      {/* CTA Footer */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link
          href="/mint"
          className="btn-cyber-primary px-8 py-4 text-xs font-display font-black uppercase tracking-widest flex items-center justify-center gap-2 text-black shadow-[0_0_25px_rgba(244,183,40,0.4)]"
        >
          <Zap className="h-4 w-4 fill-current text-black" />
          <span>{t('market_btn_mint_cta')}</span>
        </Link>

        <Link
          href="/my-inscriptions"
          className="btn-cyber-ghost px-8 py-4 text-xs font-display font-bold uppercase tracking-wider flex items-center justify-center gap-2"
        >
          <Wallet className="h-4 w-4" />
          <span>{t('market_btn_portfolio_cta')}</span>
        </Link>
      </div>

    </div>
  );
}

export default function MarketPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center text-[#F4B728] font-mono text-xs font-bold">
        LOADING ZCASH MARKETPLACE...
      </div>
    }>
      <MarketContent />
    </Suspense>
  );
}
