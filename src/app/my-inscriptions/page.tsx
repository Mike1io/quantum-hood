'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useInscriptions } from '@/components/inscriptions-context';
import { useSolanaWallet } from '@/components/noir-wallet-context';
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
  ShieldCheck,
  Download,
  Flame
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
  let tick = 'FOMO';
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
        tick = parsed[0].tick || 'FOMO';
        op = parsed[0].op || 'mint';
        amtPerOp = parsed[0].amt || '1000';
        totalAmt = Number(amtPerOp) * batchCount;
      }
    } else if (typeof parsed === 'object' && parsed !== null) {
      tick = parsed.tick || 'FOMO';
      op = parsed.op || 'mint';
      amtPerOp = parsed.amt || '1000';
      if (parsed.repeat && Number(parsed.repeat) > 1) {
        batchCount = Number(parsed.repeat);
        totalAmt = Number(amtPerOp) * batchCount;
      } else {
        totalAmt = Number(amtPerOp);
      }
    }
  } catch {
    const tickMatch = rawJson.match(/"tick":"([^"]+)"/);
    const opMatch = rawJson.match(/"op":"([^"]+)"/);
    const amtMatch = rawJson.match(/"amt":"([^"]+)"/);
    if (tickMatch) tick = tickMatch[1];
    if (opMatch) op = opMatch[1];
    if (amtMatch) {
      amtPerOp = amtMatch[1];
      totalAmt = Number(amtPerOp);
    }
  }

  return { tick, op, batchCount, amtPerOp, totalAmt };
}

export default function MyInscriptionsPage() {
  const { isConnected, isSimulated, address, displayAddress, balanceSol, connect, openInstallModal } = useSolanaWallet();
  const explorerUrl = 'https://solscan.io';
  const { transactions, getBalances } = useInscriptions();
  const { t } = useLanguage();

  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [expandedPayloadId, setExpandedPayloadId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'mint' | 'transfer'>('all');

  const balances = address ? getBalances(address) : {};
  const heldTicks = Object.keys(balances);

  const userTransactions = transactions.filter((tx) => {
    if (!address) return false;
    const normUser = address.toLowerCase();
    const fromMatch = tx.from && tx.from.toLowerCase() === normUser;
    const toMatch = tx.to && tx.to.toLowerCase() === normUser;
    return fromMatch || toMatch;
  });

  const filteredTxs = userTransactions.filter((tx) => {
    if (filterType === 'all') return true;
    return tx.type === filterType;
  });

  const totalInscribedTokensCount = heldTicks.length;

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleCopyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 space-y-8 font-mono">
      
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#9945FF]/[0.07] rounded-full blur-[180px] pointer-events-none" />

      {/* Top Header Deck */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#1c2738] pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="hud-pill">
              <Radio className="h-3 w-3 text-[#14F195] animate-pulse" />
              {t('portfolio_badge')}
            </span>
            <span className="hud-pill text-[#14F195] bg-black/60 border-[#14F195]/30 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              {t('portfolio_shielded')}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            {t('portfolio_title_1')} <span className="gradient-text-base neon-text-glow">{t('portfolio_title_2')}</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-2xl font-mono">
            {t('portfolio_subtitle')}
          </p>
        </div>

        {isConnected && (
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/mint"
              className="btn-sol-primary !py-2.5 !px-4 text-xs font-bold"
            >
              <Zap className="h-3.5 w-3.5 text-black" />
              <span>{t('portfolio_btn_mint')}</span>
            </Link>

            <Link
              href="/transfer"
              className="btn-sol-secondary !py-2.5 !px-4 text-xs font-bold"
            >
              <Send className="h-3.5 w-3.5 text-[#14F195]" />
              <span>{t('portfolio_btn_transfer')}</span>
            </Link>
          </div>
        )}
      </div>

      {/* Not Connected Banner */}
      {!isConnected ? (
        <div className="cyber-bento-highlight p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 bg-[#111722] rounded-[22px] border border-[#1c2738]">
          <div className="w-16 h-16 rounded-2xl bg-[#06080A] border border-[#14F195]/40 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(20,241,149,0.25)]">
            <Wallet className="w-8 h-8 text-[#14F195]" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl font-extrabold uppercase text-white tracking-wide">
              {t('portfolio_not_connected_title')}
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
              {t('portfolio_not_connected_desc')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => connect()}
              className="btn-sol-primary w-full sm:w-auto px-8 py-3.5 text-xs font-bold uppercase tracking-wider"
            >
              {t('portfolio_btn_connect')}
            </button>
            <button
              onClick={openInstallModal}
              className="btn-sol-secondary w-full sm:w-auto px-6 py-3.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5 text-gray-400" />
              <span>{t('portfolio_btn_install')}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Connected Portfolio View */
        <div className="space-y-8">
          
          {/* Key Metric Tiles Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#111722] border border-[#1c2738] relative overflow-hidden group hover:border-[#14F195]/40 transition-all shadow-lg">
              <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">{t('portfolio_tile_balance')}</span>
              <div className="text-2xl font-black text-[#14F195] mt-1">{balanceSol} SOL</div>
              <span className="text-[10px] text-gray-500 mt-1 block">Solana Mainnet Account</span>
            </div>

            <div className="p-5 rounded-2xl bg-[#111722] border border-[#1c2738] relative overflow-hidden group hover:border-[#14F195]/40 transition-all shadow-lg">
              <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">{t('portfolio_tile_inscribed')}</span>
              <div className="text-2xl font-black text-white mt-1">{totalInscribedTokensCount} Tokens</div>
              <span className="text-[10px] text-gray-500 mt-1 block">SPL-20 Inscriptions</span>
            </div>

            <div className="p-5 rounded-2xl bg-[#111722] border border-[#1c2738] relative overflow-hidden group hover:border-[#14F195]/40 transition-all shadow-lg">
              <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">{t('portfolio_tile_txs')}</span>
              <div className="text-2xl font-black text-[#00FFA3] mt-1">{userTransactions.length} Txs</div>
              <span className="text-[10px] text-gray-500 mt-1 block">On-chain calldata logs</span>
            </div>

            <div className="p-5 rounded-2xl bg-[#111722] border border-[#1c2738] relative overflow-hidden group hover:border-[#14F195]/40 transition-all shadow-lg">
              <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block">{t('portfolio_tile_address')}</span>
              <div className="flex items-center justify-between gap-2 mt-2">
                <span className="text-xs font-bold text-white font-mono truncate">{address}</span>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="p-1.5 rounded-lg bg-[#06080A] hover:bg-[#182232] text-gray-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                  title="Copy address"
                >
                  {copiedAddress ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Inscribed Asset Holdings */}
          <div className="cyber-bento p-6 sm:p-7 space-y-4 bg-[#111722] rounded-[20px] border border-[#1c2738]">
            <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Coins className="w-4 h-4 text-[#14F195]" />
                <span>{t('portfolio_assets_title')}</span>
              </h2>
              <span className="text-xs text-gray-400">{heldTicks.length} Inscriptions Active</span>
            </div>

            {heldTicks.length === 0 ? (
              <div className="text-center py-10 space-y-3">
                <Inbox className="w-10 h-10 text-gray-600 mx-auto" />
                <p className="text-gray-400 text-xs">
                  {t('portfolio_no_assets')}
                </p>
                <Link
                  href="/mint"
                  className="btn-sol-primary inline-flex !py-2 !px-4 text-xs font-bold"
                >
                  <span>Mint $FOMO Inscription</span>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {heldTicks.map((tick) => (
                  <div
                    key={tick}
                    className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center justify-between hover:border-[#14F195]/50 transition-all shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">${tick}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#14F195]/10 text-[#14F195] border border-[#14F195]/30">
                          SPL-20
                        </span>
                      </div>
                      <span className="text-lg font-black text-[#00FFA3] block mt-1">
                        {Number(balances[tick]).toLocaleString()}
                      </span>
                    </div>

                    <Link
                      href={`/transfer?tick=${tick}`}
                      className="p-2 rounded-lg bg-[#111722] hover:bg-[#14F195] text-gray-300 hover:text-black transition-all"
                      title={`Transfer $${tick}`}
                    >
                      <Send className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Transaction Activity Feed */}
          <div className="cyber-bento p-6 sm:p-7 space-y-4 bg-[#111722] rounded-[20px] border border-[#1c2738]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1c2738] pb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <History className="w-4 h-4 text-[#14F195]" />
                <span>{t('portfolio_activity_title')}</span>
              </h2>

              <div className="flex gap-1.5 p-1 rounded-xl bg-[#06080A] border border-[#1c2738] text-[11px]">
                <button
                  type="button"
                  onClick={() => setFilterType('all')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    filterType === 'all' ? 'bg-[#14F195] text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {t('portfolio_tab_all')}
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType('mint')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    filterType === 'mint' ? 'bg-[#14F195] text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {t('portfolio_tab_mint')}
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType('transfer')}
                  className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    filterType === 'transfer' ? 'bg-[#14F195] text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {t('portfolio_tab_transfer')}
                </button>
              </div>
            </div>

            {filteredTxs.length === 0 ? (
              <div className="text-center py-10 space-y-2">
                <Inbox className="w-8 h-8 text-gray-600 mx-auto" />
                <p className="text-gray-400 text-xs">{t('portfolio_no_txs')}</p>
                <p className="text-gray-500 text-[11px]">{t('portfolio_no_txs_sub')}</p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1 no-scrollbar">
                {filteredTxs.map((tx) => {
                  const info = parseCalldataInfo(tx.rawJson);
                  const isExpanded = expandedPayloadId === tx.txHash;

                  return (
                    <div
                      key={tx.id + tx.txHash}
                      className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] hover:border-[#14F195]/40 transition-all space-y-2"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            tx.type === 'mint'
                              ? 'bg-[#14F195]/15 text-[#14F195] border border-[#14F195]/30'
                              : 'bg-[#9945FF]/15 text-[#9945FF] border border-[#9945FF]/30'
                          }`}>
                            {tx.type}
                          </span>
                          <span className="font-bold text-white">+{Number(tx.amt).toLocaleString()} ${tx.tick}</span>
                          <span className="text-gray-500 text-[10px]">
                            {new Date(tx.timestamp).toLocaleString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setExpandedPayloadId(isExpanded ? null : tx.txHash)}
                            className="text-[11px] text-gray-400 hover:text-[#14F195] transition-colors cursor-pointer flex items-center gap-1"
                          >
                            <Code2 className="w-3 h-3" />
                            <span>{isExpanded ? t('portfolio_hide_calldata') : t('portfolio_view_calldata')}</span>
                          </button>

                          <a
                            href={`${explorerUrl}/tx/${tx.txHash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-[#111722] text-gray-400 hover:text-[#00FFA3] hover:bg-[#14F195]/15 transition-all"
                            title="View on Solscan"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Expandable Raw Calldata Memo */}
                      {isExpanded && (
                        <div className="pt-2 border-t border-[#1c2738] space-y-2">
                          <pre className="p-3 rounded-lg bg-black text-[#00FFA3] text-[11px] overflow-x-auto whitespace-pre-wrap border border-[#1c2738]">
                            {tx.rawJson}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
