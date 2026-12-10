'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useInscriptions } from '@/components/inscriptions-context';
import {
  useRobinhoodWallet,
  ROBINHOOD_MINT_TREASURY,
  ROBINHOOD_EXPLORER_URL,
  ROBINHOOD_CHAIN_ID,
} from '@/components/robinhood-wallet-context';
import {
  Wallet,
  Coins,
  History,
  Copy,
  Check,
  ExternalLink,
  Send,
  Zap,
  Radio,
  ShieldCheck,
  Download,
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
  let tick = 'QHOOD';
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
        tick = parsed[0].tick || 'QHOOD';
        op = parsed[0].op || 'mint';
        amtPerOp = parsed[0].amt || '1000';
        totalAmt = Number(amtPerOp) * batchCount;
      }
    } else if (typeof parsed === 'object' && parsed !== null) {
      tick = parsed.tick || 'QHOOD';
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
  const {
    isConnected,
    address,
    displayAddress,
    balanceEth,
    openInstallModal,
  } = useRobinhoodWallet();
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
    return (
      (tx.from && tx.from.toLowerCase() === normUser) ||
      (tx.to && tx.to.toLowerCase() === normUser)
    );
  });

  const filteredTxs = userTransactions.filter((tx) =>
    filterType === 'all' ? true : tx.type === filterType
  );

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
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#00C805]/[0.08] rounded-full blur-[185px] pointer-events-none" />

      {/* Top Header Deck */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="hud-pill">
              <Radio className="h-3 w-3 text-[#00C805] animate-pulse" />
              {t('portfolio_badge')}
            </span>
            <span className="hud-pill text-[#00C805] bg-black/60 border-[#00C805]/35 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              {t('portfolio_shielded')}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            {t('portfolio_title_1')}{' '}
            <span className="gradient-text-base neon-text-glow">
              {t('portfolio_title_2')}
            </span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-2xl font-mono">
            {t('portfolio_subtitle')}
          </p>
        </div>

        {isConnected && (
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/mint"
              className="btn-rh-primary !py-2.5 !px-4 text-xs font-bold"
            >
              <Zap className="h-3.5 w-3.5 text-black" />
              <span>{t('portfolio_btn_mint')}</span>
            </Link>

            <Link
              href="/transfer"
              className="btn-rh-secondary !py-2.5 !px-4 text-xs font-bold"
            >
              <Send className="h-3.5 w-3.5 text-[#00C805]" />
              <span>{t('portfolio_btn_transfer')}</span>
            </Link>
          </div>
        )}
      </div>

      {/* Not Connected Banner */}
      {!isConnected ? (
        <div className="cyber-bento-highlight p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 bg-[#0B0E0B] rounded-[22px] border border-white/[0.08]">
          <div className="w-16 h-16 rounded-2xl bg-[#050705] border border-[#00C805]/45 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(0,200,5,0.28)]">
            <Wallet className="w-8 h-8 text-[#00C805]" />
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
              onClick={() => openInstallModal()}
              className="btn-rh-primary w-full sm:w-auto px-8 py-3.5 text-xs font-bold uppercase tracking-wider"
            >
              {t('portfolio_btn_connect')}
            </button>
            <button
              onClick={openInstallModal}
              className="btn-rh-secondary w-full sm:w-auto px-6 py-3.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5 text-gray-400" />
              <span>{t('portfolio_btn_install')}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Top 4 Stat Bento Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="cyber-bento p-5 space-y-1">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider block">
                {t('portfolio_tile_balance')}
              </span>
              <div className="text-2xl font-black text-[#00C805] mt-1">
                {balanceEth} ETH
              </div>
              <span className="text-[10px] text-gray-500 mt-1 block">
                Robinhood Chain (ID {ROBINHOOD_CHAIN_ID})
              </span>
            </div>

            <div className="cyber-bento p-5 space-y-1">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider block">
                {t('portfolio_tile_inscribed')}
              </span>
              <div className="text-2xl font-black text-[#CCFF00] mt-1">
                {totalInscribedTokensCount}{' '}
                {totalInscribedTokensCount === 1 ? 'Ticker' : 'Tickers'}
              </div>
              <span className="text-[10px] text-gray-500 mt-1 block">
                QRC-20 Calldata Balances
              </span>
            </div>

            <div className="cyber-bento p-5 space-y-1">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider block">
                {t('portfolio_tile_txs')}
              </span>
              <div className="text-2xl font-black text-white mt-1">
                {userTransactions.length} Recorded
              </div>
              <span className="text-[10px] text-gray-500 mt-1 block">
                Mints & Transfers
              </span>
            </div>

            <div className="cyber-bento p-5 space-y-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-gray-400 uppercase tracking-wider block">
                  {t('portfolio_tile_address')}
                </span>
                <div className="text-xs font-bold text-white mt-1 truncate select-all">
                  {displayAddress}
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#CCFF00] hover:underline cursor-pointer"
                >
                  {copiedAddress ? (
                    <Check className="w-3 h-3 text-[#00C805]" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedAddress ? 'Copied 0x' : 'Copy Address'}</span>
                </button>
                <a
                  href={`${ROBINHOOD_EXPLORER_URL}/address/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                  title="View on Robinhood Explorer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Holdings Grid */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Coins className="w-4 h-4 text-[#00C805]" />
              <span>{t('portfolio_assets_title')}</span>
            </h2>

            {heldTicks.length === 0 ? (
              <div className="p-8 rounded-2xl bg-[#050705] border border-white/[0.08] text-center text-gray-500 text-xs">
                {t('portfolio_no_assets')}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {heldTicks.map((tickName) => {
                  const bal = balances[tickName];
                  return (
                    <div
                      key={tickName}
                      className="p-5 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] hover:border-[#00C805]/50 transition-all space-y-4 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-xl bg-[#050705] border border-[#00C805]/40 flex items-center justify-center font-bold text-[#CCFF00] text-xs">
                            ${tickName}
                          </div>
                          <div>
                            <span className="font-bold text-white text-base block">
                              ${tickName}
                            </span>
                            <span className="text-[10px] text-gray-500">
                              QRC-20 · Robinhood L2
                            </span>
                          </div>
                        </div>

                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#00C805]/15 text-[#CCFF00] border border-[#00C805]/35">
                          VERIFIED
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#050705] border border-white/[0.08] space-y-1">
                        <span className="text-[10px] text-gray-500 uppercase block">
                          Inscribed Balance
                        </span>
                        <div className="text-xl font-black text-white">
                          {Number(bal).toLocaleString()}{' '}
                          <span className="text-xs text-gray-400 font-normal">
                            ${tickName}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <Link
                          href={`/transfer?tick=${tickName}`}
                          className="py-2 px-3 rounded-xl bg-[#121712] hover:bg-[#1F2D1F] border border-white/[0.08] text-center text-xs font-bold text-gray-200 transition-colors"
                        >
                          Transfer
                        </Link>
                        <Link
                          href={`/mint?tick=${tickName}`}
                          className="py-2 px-3 rounded-xl bg-[#00C805]/15 hover:bg-[#00C805]/25 text-[#CCFF00] text-center text-xs font-bold transition-colors"
                        >
                          Mint More
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Activity Logs */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <History className="w-4 h-4 text-[#00C805]" />
                <span>{t('portfolio_activity_title')}</span>
              </h2>

              <div className="flex gap-2">
                {(['all', 'mint', 'transfer'] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setFilterType(filter)}
                    className={`px-3 py-1 rounded-lg border text-xs font-bold uppercase transition-all cursor-pointer ${
                      filterType === filter
                        ? 'bg-[#CCFF00] text-black border-[#00C805]'
                        : 'bg-[#0B0E0B] text-gray-400 border-white/[0.08] hover:text-white'
                    }`}
                  >
                    {filter === 'all'
                      ? t('portfolio_tab_all')
                      : filter === 'mint'
                      ? t('portfolio_tab_mint')
                      : t('portfolio_tab_transfer')}
                  </button>
                ))}
              </div>
            </div>

            {filteredTxs.length === 0 ? (
              <div className="p-8 rounded-2xl bg-[#050705] border border-white/[0.08] text-center space-y-1">
                <span className="text-gray-400 text-xs block">
                  {t('portfolio_no_txs')}
                </span>
                <span className="text-gray-600 text-[10px] block">
                  {t('portfolio_no_txs_sub')}
                </span>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredTxs.map((tx) => {
                  const isMint = tx.type === 'mint';
                  const parsed = parseCalldataInfo(tx.rawJson);
                  const isExpanded = expandedPayloadId === tx.id + tx.txHash;

                  return (
                    <div
                      key={tx.id + tx.txHash}
                      className="p-4 rounded-xl bg-[#0B0E0B] border border-white/[0.08] hover:border-[#00C805]/40 transition-all space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              isMint
                                ? 'bg-[#00C805]/15 text-[#CCFF00]'
                                : 'bg-[#CCFF00]/15 text-[#CCFF00]'
                            }`}
                          >
                            {tx.type.toUpperCase()}
                          </span>
                          <span className="font-bold text-white">
                            +{parsed.totalAmt.toLocaleString()} ${tx.tick}
                          </span>
                          {parsed.batchCount > 1 && (
                            <span className="text-[10px] text-gray-400 bg-[#050705] px-1.5 py-0.5 rounded border border-white/[0.08]">
                              {parsed.batchCount}x Batch
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 text-gray-400 text-[11px]">
                          <span className="truncate max-w-[140px] sm:max-w-none">
                            Tx:{' '}
                            {tx.txHash
                              ? `${tx.txHash.slice(0, 8)}...${tx.txHash.slice(-6)}`
                              : '0x0'}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyHash(tx.txHash)}
                            className="p-1 rounded bg-[#050705] hover:bg-[#121712] text-gray-400 hover:text-white transition-colors"
                            title="Copy Tx Hash"
                          >
                            {copiedHash === tx.txHash ? (
                              <Check className="w-3 h-3 text-[#00C805]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                          <a
                            href={`${ROBINHOOD_EXPLORER_URL}/tx/${tx.txHash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded bg-[#050705] hover:bg-[#121712] text-gray-400 hover:text-[#CCFF00] transition-colors"
                            title="View on Robinhood Explorer"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-white/[0.06] text-[10px] text-gray-500">
                        <span className="truncate max-w-[260px]">
                          Receiver: {tx.to || ROBINHOOD_MINT_TREASURY}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedPayloadId(
                              isExpanded ? null : tx.id + tx.txHash
                            )
                          }
                          className="text-[#CCFF00] hover:underline cursor-pointer shrink-0"
                        >
                          {isExpanded
                            ? t('portfolio_hide_calldata')
                            : t('portfolio_view_calldata')}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="p-3 rounded-lg bg-[#050705] border border-white/[0.08] text-[11px] text-[#CCFF00] overflow-x-auto whitespace-pre">
                          {tx.rawJson}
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
