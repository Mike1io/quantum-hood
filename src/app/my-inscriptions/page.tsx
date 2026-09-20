'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useInscriptions } from '@/components/inscriptions-context';
import { useNoirWallet } from '@/components/noir-wallet-context';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wallet, 
  Coins, 
  History, 
  Copy, 
  Check, 
  ExternalLink, 
  Inbox, 
  Code2, 
  Send, 
  Zap,
  Radio,
  Shield,
  ShieldCheck,
  Download
} from 'lucide-react';
import { useLanguage } from '@/components/language-context';

interface ParsedCalldata {
  tick: string;
  op: string;
  batchCount: number;
  amtPerOp: string;
  totalAmt: number;
}

function parseCalldataInfo(rawJson: string): ParsedCalldata {
  let tick = 'ZEC';
  let op = 'mint';
  let batchCount = 1;
  let amtPerOp = '1000';
  let totalAmt = 1000;

  try {
    const cleanStr = rawJson.replace(/^data:,/, '').trim();
    const parsed = JSON.parse(cleanStr);

    if (Array.isArray(parsed)) {
      batchCount = parsed.length;
      if (parsed[0]) {
        tick = parsed[0].tick || 'ZEC';
        op = parsed[0].op || 'mint';
        amtPerOp = parsed[0].amt || '1000';
        totalAmt = Number(amtPerOp) * batchCount;
      }
    } else if (typeof parsed === 'object' && parsed !== null) {
      tick = parsed.tick || 'ZEC';
      op = parsed.op || 'mint';
      amtPerOp = parsed.amt || '1000';
      totalAmt = Number(amtPerOp);
    }
  } catch {
    const tickMatch = rawJson.match(/"tick":"([^"]+)"/);
    if (tickMatch) tick = tickMatch[1];
    
    const amtMatch = rawJson.match(/"amt":"([^"]+)"/);
    if (amtMatch) {
      amtPerOp = amtMatch[1];
      totalAmt = Number(amtPerOp);
    }
    
    const arrayMatches = rawJson.match(/\{"p":"(zec|rhc|ink)-20"/g);
    if (arrayMatches && arrayMatches.length > 0) {
      batchCount = arrayMatches.length;
      totalAmt = Number(amtPerOp) * batchCount;
    }
  }

  return { tick, op, batchCount, amtPerOp, totalAmt };
}

export default function MyInscriptionsPage() {
  const { isConnected, address, displayAddress, balanceZec, connect } = useNoirWallet();
  const explorerUrl = 'https://blockchair.com/zcash';
  const { getBalances, transactions } = useInscriptions();
  const { t } = useLanguage();

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCodeHashes, setExpandedCodeHashes] = useState<Record<string, boolean>>({});
  const [filterType, setFilterType] = useState<'all' | 'mint' | 'transfer'>('all');

  // Copy helper
  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleExpandCode = (hash: string) => {
    setExpandedCodeHashes(prev => ({
      ...prev,
      [hash]: !prev[hash]
    }));
  };

  // Filter transactions involving current user
  const userAddress = address?.toLowerCase() || '';
  const myTxs = transactions.filter(
    (tx) => tx.from.toLowerCase() === userAddress || tx.to.toLowerCase() === userAddress
  );

  // Apply tab filter
  const filteredTxs = myTxs.filter((tx) => {
    if (filterType === 'all') return true;
    if (filterType === 'mint') return tx.type === 'mint' || (tx.from.toLowerCase() === userAddress && tx.to.toLowerCase() === userAddress);
    if (filterType === 'transfer') return tx.type === 'transfer';
    return true;
  });

  // Get aggregated token balances
  const balances = address ? getBalances(address) : {};
  const ticksHeld = Object.keys(balances);

  // Compute stats
  const totalTokensHeld = ticksHeld.length;
  const totalMyTxs = myTxs.length;
  const totalZecInscribed = balances['ZEC'] || '0';

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 space-y-8">

      {/* Top Header & Connected Wallet Status */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#F4B728]/20 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="hud-pill">
              <Radio className="h-3 w-3 text-[#F4B728] animate-pulse" />
              {t('portfolio_badge')}
            </span>
            <span className="hud-pill text-[#00E599] bg-black/60 border-[#00E599]/30 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              {t('portfolio_shielded')}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            {t('portfolio_title_1')} <span className="gradient-text-base neon-text-glow">{t('portfolio_title_2')}</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm font-mono max-w-2xl">
            {t('portfolio_subtitle')}
          </p>
        </div>

        {/* Quick Action Navigation Buttons */}
        {isConnected && (
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/mint"
              className="btn-cyber-primary px-5 py-3 text-xs font-display font-black tracking-wider uppercase flex items-center gap-2 text-black shadow-[0_0_20px_rgba(244,183,40,0.4)]"
            >
              <Zap className="h-3.5 w-3.5 fill-current text-black" />
              <span>{t('portfolio_btn_mint')}</span>
            </Link>

            <Link
              href="/transfer"
              className="btn-cyber-ghost px-5 py-3 text-xs font-display font-bold tracking-wider uppercase flex items-center gap-2"
            >
              <Send className="h-3.5 w-3.5 text-[#F4B728]" />
              <span>{t('portfolio_btn_transfer')}</span>
            </Link>
          </div>
        )}
      </div>

      {!isConnected ? (
        /* Disconnected State Card */
        <div className="cyber-bento-highlight p-12 sm:p-16 text-center space-y-6 max-w-xl mx-auto my-12 relative">
          <div className="hud-corner-tl" />
          <div className="hud-corner-tr" />
          <div className="hud-corner-bl" />
          <div className="hud-corner-br" />

          <div className="h-20 w-20 rounded-2xl bg-[#F4B728]/15 border border-[#F4B728]/40 mx-auto flex items-center justify-center shadow-[0_0_25px_rgba(244,183,40,0.25)]">
            <img src="/noir-logo.svg" alt="Noir Wallet" className="h-10 w-10 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl font-black uppercase tracking-wider text-white">
              {t('portfolio_not_connected_title')}
            </h2>
            <p className="text-gray-400 text-xs font-mono leading-relaxed max-w-md mx-auto">
              {t('portfolio_not_connected_desc')}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={connect}
              className="btn-cyber-primary px-8 py-4 text-xs font-display font-black uppercase tracking-widest flex items-center justify-center gap-2 text-black shadow-[0_0_30px_rgba(244,183,40,0.45)]"
            >
              <img src="/noir-logo.svg" alt="Noir" className="h-4 w-4" />
              <span>{t('portfolio_btn_connect')}</span>
            </button>

            <a
              href="https://chromewebstore.google.com/detail/noir-wallet/mfoghjbpfanobmnoemoepenjjcmfpmdn"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cyber-ghost px-6 py-4 text-xs font-mono font-bold uppercase flex items-center justify-center gap-1.5 text-gray-300"
            >
              <Download className="h-4 w-4" />
              <span>{t('portfolio_btn_install')}</span>
            </a>
          </div>
        </div>
      ) : (
        /* Connected State Cockpit */
        <div className="space-y-8">

          {/* 4 Protocol Metric HUD Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            
            <div className="cyber-bento p-5 space-y-2 border border-[#F4B728]/25">
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block">TOTAL $ZEC INSCRIBED</span>
              <span className="text-2xl font-display font-black text-[#F4B728] block">{Number(totalZecInscribed).toLocaleString()} ZEC</span>
              <span className="text-[10px] text-gray-400 font-bold">ZEC-20 Protocol Standard</span>
            </div>

            <div className="cyber-bento p-5 space-y-2 border border-[#F4B728]/25">
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block">{t('portfolio_tile_inscribed')}</span>
              <span className="text-2xl font-display font-black text-white block">{totalTokensHeld}</span>
              <span className="text-[10px] text-[#00E599] font-bold">Inscribed Assets</span>
            </div>

            <div className="cyber-bento p-5 space-y-2 border border-[#F4B728]/25">
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block">{t('portfolio_tile_txs')}</span>
              <span className="text-2xl font-display font-black text-white block">{totalMyTxs}</span>
              <span className="text-[10px] text-gray-400 font-bold">Logged Ledger Records</span>
            </div>

            <div className="cyber-bento p-5 space-y-2 border border-[#F4B728]/25">
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider block">{t('portfolio_tile_balance')}</span>
              <span className="text-2xl font-display font-black text-[#F4B728] block">{balanceZec} ZEC</span>
              <span className="text-[10px] text-[#00E599] font-bold">Shielded Balance</span>
            </div>

          </div>

          {/* 2-Column Portfolio Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Wallet Identity & Balances */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Wallet Identity Deck */}
              <div className="cyber-bento p-6 space-y-4 relative border border-[#F4B728]/25">
                <div className="hud-corner-tl" />
                <div className="hud-corner-br" />

                <div className="flex items-center justify-between border-b border-[#F4B728]/20 pb-3">
                  <span className="font-mono text-xs font-bold text-[#F4B728] uppercase tracking-wider flex items-center gap-2">
                    <img src="/noir-logo.svg" alt="Noir" className="h-4 w-4" />
                    {t('portfolio_tile_address')}
                  </span>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E599] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00E599]"></span>
                  </span>
                </div>

                <div className="flex justify-between items-center bg-black/80 border border-[#F4B728]/30 rounded-2xl p-4 shadow-inner">
                  <span className="font-mono text-xs text-white select-all break-all pr-2 font-bold">{address}</span>
                  <button
                    onClick={() => address && copyToClipboard(address, 'wallet_addr')}
                    className="p-2 rounded-xl bg-[#F4B728]/15 border border-[#F4B728]/30 text-gray-300 hover:text-[#F4B728] transition-colors shrink-0 shadow-sm"
                    title="Copy Address"
                  >
                    {copiedId === 'wallet_addr' ? <Check className="h-4 w-4 text-[#00E599]" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Inscribed Balances Vault */}
              <div className="cyber-bento-highlight p-6 space-y-4 relative border border-[#F4B728]/30">
                <div className="hud-corner-tl" />
                <div className="hud-corner-tr" />
                <div className="hud-corner-bl" />
                <div className="hud-corner-br" />

                <div className="flex items-center justify-between border-b border-[#F4B728]/20 pb-3">
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Coins className="h-4 w-4 text-[#F4B728]" />
                    {t('portfolio_assets_title')}
                  </span>
                  <span className="text-[10px] font-mono text-[#F4B728] font-bold">{ticksHeld.length} TOKENS</span>
                </div>

                {ticksHeld.length === 0 ? (
                  <div className="text-center py-10 text-gray-400 font-mono text-xs space-y-3 bg-black/40 rounded-2xl border border-[#F4B728]/15 p-6">
                    <Inbox className="h-10 w-10 text-gray-600 mx-auto" />
                    <p className="font-bold text-gray-300">{t('portfolio_no_assets')}</p>
                    <Link
                      href="/mint"
                      className="btn-cyber-primary inline-flex px-5 py-2.5 text-xs text-black font-black uppercase tracking-wider"
                    >
                      Mint $ZEC Now
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {ticksHeld.map((tick) => (
                      <div
                        key={tick}
                        className="p-4 rounded-2xl bg-black/80 border border-[#F4B728]/25 flex items-center justify-between font-mono text-xs hover:border-[#F4B728]/60 transition-all shadow-inner"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-[#FFD15C] via-[#F4B728] to-[#E59F0B] flex items-center justify-center font-display font-black text-black text-base shadow-[0_0_15px_rgba(244,183,40,0.3)]">
                            {tick.slice(0, 3)}
                          </div>
                          <div>
                            <div className="font-display font-black text-base text-white">{tick}</div>
                            <div className="text-[10px] text-gray-400 font-bold">ZEC-20 Standard</div>
                          </div>
                        </div>

                        <div className="text-right space-y-1">
                          <div className="font-display font-black text-[#F4B728] text-xl">
                            {Number(balances[tick]).toLocaleString()}
                          </div>
                          <Link
                            href={`/transfer?tick=${tick}`}
                            className="text-[10px] font-mono font-bold text-gray-300 hover:text-white flex items-center gap-1 justify-end pt-0.5"
                          >
                            <Send className="h-3 w-3 text-[#F4B728]" /> Transfer
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>

            </div>

            {/* Right Column: Ledger Logs */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="cyber-bento p-6 sm:p-7 space-y-5 border border-[#F4B728]/25 relative">
                <div className="hud-corner-tr" />
                <div className="hud-corner-bl" />

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#F4B728]/20 pb-4">
                  <span className="font-mono text-xs font-bold text-[#F4B728] uppercase tracking-wider flex items-center gap-2">
                    <History className="h-4 w-4 text-[#F4B728]" />
                    {t('portfolio_activity_title')}
                  </span>

                  <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-black border border-[#F4B728]/30 font-mono text-[10px] font-bold">
                    {(['all', 'mint', 'transfer'] as const).map((tabKey) => (
                      <button
                        key={tabKey}
                        onClick={() => setFilterType(tabKey)}
                        className={`px-3.5 py-1.5 rounded-xl uppercase transition-all ${
                          filterType === tabKey
                            ? 'bg-[#F4B728] text-black font-black shadow-[0_0_12px_rgba(244,183,40,0.5)]'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {tabKey === 'all' ? t('portfolio_tab_all') : tabKey === 'mint' ? t('portfolio_tab_mint') : t('portfolio_tab_transfer')}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredTxs.length === 0 ? (
                  <div className="text-center py-20 text-gray-400 font-mono text-xs space-y-3 bg-black/40 rounded-2xl border border-[#F4B728]/15 p-8">
                    <History className="h-10 w-10 text-gray-600 mx-auto animate-pulse" />
                    <div className="font-bold text-gray-300 text-sm">{t('portfolio_no_txs')}</div>
                    <div className="text-[11px] text-gray-500">{t('portfolio_no_txs_sub')}</div>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1 font-mono text-xs">
                    {filteredTxs.map((tx) => {
                      const info = parseCalldataInfo(tx.rawJson);
                      const isExpanded = !!expandedCodeHashes[tx.id];

                      return (
                        <div 
                          key={tx.id} 
                          className="p-4.5 rounded-2xl bg-black/80 border border-[#F4B728]/20 space-y-3.5 transition-all hover:border-[#F4B728]/50 shadow-inner"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase border ${
                                tx.type === 'mint'
                                  ? 'bg-[#F4B728]/15 border-[#F4B728]/40 text-[#F4B728]'
                                  : 'bg-[#00E599]/20 border-[#00E599]/40 text-white'
                              }`}>
                                {tx.type}
                              </span>
                              
                              <span className="font-black text-white text-base">
                                {Number(tx.amt || info.totalAmt || info.amtPerOp).toLocaleString()} {info.tick}
                              </span>

                              {info.batchCount > 1 && (
                                <span className="text-[10px] text-[#F4B728] font-mono font-bold bg-[#F4B728]/10 border border-[#F4B728]/30 px-2.5 py-0.5 rounded-md">
                                  {info.batchCount}x BATCH
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2.5">
                              <button
                                onClick={() => toggleExpandCode(tx.id)}
                                className="text-[10px] text-gray-400 hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black border border-[#F4B728]/25 font-bold"
                              >
                                <Code2 className="h-3 w-3 text-[#F4B728]" />
                                <span>{isExpanded ? t('portfolio_hide_calldata') : t('portfolio_view_calldata')}</span>
                              </button>
                              
                              <a
                                href={`${explorerUrl}/tx/${tx.txHash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#F4B728] hover:underline flex items-center gap-1 text-[10px] font-bold p-1"
                              >
                                <span>Explorer</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>

                          {/* Expandable calldata payload drawer */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden pt-1"
                              >
                                <div className="p-4 rounded-2xl bg-black border border-[#F4B728]/30 text-[#F4B728] text-[11px] break-all leading-relaxed font-bold shadow-inner">
                                  {tx.rawJson}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
