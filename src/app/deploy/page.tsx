'use client';

import React, { useState, useMemo } from 'react';
import { useInscriptions } from '@/components/inscriptions-context';
import {
  useRobinhoodWallet,
  ROBINHOOD_MINT_TREASURY,
  ROBINHOOD_EXPLORER_URL,
  ROBINHOOD_CHAIN_ID,
} from '@/components/robinhood-wallet-context';
import { useLanguage } from '@/components/language-context';
import confetti from 'canvas-confetti';
import {
  PlusSquare,
  AlertCircle,
  Terminal,
  ArrowRight,
  Zap,
  Copy,
  Check,
  Loader2,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';

export default function DeployPage() {
  const { isConnected, address, openInstallModal, sendInscriptionTx } =
    useRobinhoodWallet();
  const { deployToken, tokens } = useInscriptions();
  const { t } = useLanguage();

  const [tick, setTick] = useState('');
  const [maxSupply, setMaxSupply] = useState('21000000');
  const [limitPerMint, setLimitPerMint] = useState('1000');
  const [isDeploying, setIsDeploying] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const cleanTick = tick.trim().toUpperCase().slice(0, 8);
  const rawPayload = useMemo(() => {
    return `data:,{"p":"qrc-20","op":"deploy","tick":"${cleanTick || 'QHOOD'}","max":"${maxSupply || '21000000'}","lim":"${limitPerMint || '1000'}"}`;
  }, [cleanTick, maxSupply, limitPerMint]);

  const handleCopy = () => {
    navigator.clipboard.writeText(rawPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeploy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      openInstallModal();
      return;
    }

    if (!cleanTick || cleanTick.length < 1) {
      setErrorMessage('Ticker symbol is required.');
      return;
    }

    if (tokens.some((tok) => tok.tick.toUpperCase() === cleanTick)) {
      setErrorMessage(
        `Ticker "${cleanTick}" is already deployed on Robinhood Chain. Please choose another.`
      );
      return;
    }

    const maxVal = BigInt(maxSupply || '0');
    const limVal = BigInt(limitPerMint || '0');

    if (maxVal <= 0n) {
      setErrorMessage('Max supply must be greater than 0.');
      return;
    }

    if (limVal <= 0n || limVal > maxVal) {
      setErrorMessage(
        'Mint limit must be greater than 0 and less than or equal to Max supply.'
      );
      return;
    }

    setErrorMessage(null);
    setIsDeploying(true);

    try {
      const tx = await sendInscriptionTx(
        rawPayload,
        ROBINHOOD_MINT_TREASURY,
        '0'
      );
      deployToken(
        cleanTick,
        maxSupply,
        limitPerMint,
        address || ROBINHOOD_MINT_TREASURY,
        tx
      );
      setTxHash(tx);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00C805', '#CCFF00', '#7CE800', '#FFFFFF'],
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Deployment transaction failed.';
      setErrorMessage(msg);
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10 flex flex-col items-center">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#00C805]/[0.09] rounded-full blur-[175px] pointer-events-none" />

      {/* Header Banner */}
      <div className="text-center space-y-3 mb-10">
        <div className="hud-pill">
          <Zap className="h-3.5 w-3.5 text-[#00C805]" />
          <span>
            {t('deploy_badge')} · {t('deploy_exclusive')}
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-wide text-white">
          {t('deploy_title_1')}{' '}
          <span className="gradient-text-base neon-text-glow">
            {t('deploy_title_2')}
          </span>
        </h1>
        <p className="text-[#C9D6C9] text-sm max-w-lg mx-auto font-mono">
          {t('deploy_subtitle')}
        </p>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Deploy Form */}
        <div className="lg:col-span-7 bg-[#0B0E0B] border border-white/[0.08] rounded-[20px] p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00C805] via-[#7CE800] to-[#CCFF00]" />

          <form onSubmit={handleDeploy} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-white">
                {t('deploy_label_ticker')}
              </label>
              <input
                type="text"
                required
                maxLength={8}
                value={tick}
                onChange={(e) => setTick(e.target.value.toUpperCase())}
                placeholder="e.g. QHOOD, HOODI, QUANT"
                className="w-full bg-[#050705] border border-white/[0.08] rounded-xl px-4 py-3 text-white font-mono uppercase font-bold text-lg focus:outline-none focus:border-[#CCFF00]"
              />
              <span className="text-[11px] text-[#768776] font-mono block">
                {t('deploy_ticker_hint')}
              </span>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-white">
                {t('deploy_label_max')}
              </label>
              <input
                type="number"
                required
                value={maxSupply}
                onChange={(e) => setMaxSupply(e.target.value)}
                placeholder="21000000"
                className="w-full bg-[#050705] border border-white/[0.08] rounded-xl px-4 py-3 text-white font-mono text-base focus:outline-none focus:border-[#CCFF00]"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-white">
                {t('deploy_label_limit')}
              </label>
              <input
                type="number"
                required
                value={limitPerMint}
                onChange={(e) => setLimitPerMint(e.target.value)}
                placeholder="1000"
                className="w-full bg-[#050705] border border-white/[0.08] rounded-xl px-4 py-3 text-white font-mono text-base focus:outline-none focus:border-[#CCFF00]"
              />
            </div>

            {errorMessage && (
              <div className="p-3 rounded-lg bg-[#FF5000]/12 border border-[#FF5000]/40 text-[#FF854D] font-mono text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5000]" />
                <span>{errorMessage}</span>
              </div>
            )}

            {!isConnected ? (
              <button
                type="button"
                onClick={() => openInstallModal()}
                className="btn-rh-primary w-full py-4 text-xs font-mono font-bold tracking-wider uppercase cursor-pointer"
              >
                {t('deploy_btn_connect')}
              </button>
            ) : (
              <button
                type="submit"
                disabled={isDeploying}
                className="btn-rh-primary w-full py-4 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isDeploying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-black" />
                    <span>{t('deploy_broadcasting')}</span>
                  </>
                ) : (
                  <>
                    <PlusSquare className="w-4 h-4 text-black" />
                    <span>{t('deploy_btn_submit')}</span>
                  </>
                )}
              </button>
            )}
          </form>

          {txHash && (
            <div className="p-5 rounded-xl bg-[#00C805]/12 border border-[#00C805]/45 space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#CCFF00] font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#00C805]" />
                <span>{t('deploy_success')}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#050705] border border-white/[0.08] text-white flex items-center justify-between gap-2">
                <span className="truncate">Tx: {txHash}</span>
                <a
                  href={`${ROBINHOOD_EXPLORER_URL}/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 rounded bg-[#0B0E0B] hover:bg-white/[0.1] text-gray-300 hover:text-[#CCFF00] transition-colors shrink-0"
                  title="View on Robinhood Explorer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="flex items-center justify-between pt-2">
                <a
                  href={`${ROBINHOOD_EXPLORER_URL}/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#CCFF00] hover:underline font-bold inline-flex items-center gap-1"
                >
                  <span>{t('deploy_view_explorer')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <Link
                  href={`/mint?tick=${cleanTick}`}
                  className="text-white hover:text-[#CCFF00] font-bold inline-flex items-center gap-1"
                >
                  <span>Go to Mint Terminal</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Live Payload Preview Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0B0E0B] border border-white/[0.08] rounded-[20px] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00C805]" />
                <span className="font-mono text-xs font-bold text-white">
                  {t('deploy_preview_title')}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#00C805]/15 text-[#CCFF00]">
                {t('deploy_preview_spec')}
              </span>
            </div>

            <div className="relative group">
              <pre className="p-4 rounded-xl bg-[#050705] border border-white/[0.08] font-mono text-xs text-[#CCFF00] overflow-x-auto whitespace-pre-wrap">
                {rawPayload}
              </pre>
              <button
                type="button"
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-[#0B0E0B] border border-white/[0.08] hover:border-[#00C805] text-gray-400 hover:text-white transition-all opacity-80 group-hover:opacity-100 cursor-pointer"
                title="Copy calldata"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#00C805]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="space-y-2 pt-2 text-xs font-mono text-[#768776]">
              <div className="flex justify-between">
                <span>{t('deploy_meta_protocol')}</span>
                <span className="text-white font-bold">QRC-20 Calldata</span>
              </div>
              <div className="flex justify-between">
                <span>{t('deploy_meta_network')}</span>
                <span className="text-[#00C805] font-bold">
                  Robinhood Chain (ID {ROBINHOOD_CHAIN_ID})
                </span>
              </div>
              <div className="flex justify-between">
                <span>{t('deploy_meta_gateway')}</span>
                <span className="text-[#CCFF00] font-bold">
                  Arbitrum Orbit Nitro FCFS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
