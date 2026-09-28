'use client';

import React, { useState, useMemo } from 'react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useSolanaWallet, SOLANA_MINT_TREASURY } from '@/components/noir-wallet-context';
import { useLanguage } from '@/components/language-context';
import { motion } from 'framer-motion';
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
  ShieldCheck, 
  ExternalLink,
  Code,
  Globe,
  Flame
} from 'lucide-react';
import Link from 'next/link';

export default function DeployPage() {
  const { isConnected, address, connect, sendInscriptionTx } = useSolanaWallet();
  const explorerUrl = 'https://solscan.io';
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
    return `data:,{"p":"spl-20","op":"deploy","tick":"${cleanTick || 'FOMO'}","max":"${maxSupply || '21000000'}","lim":"${limitPerMint || '1000'}"}`;
  }, [cleanTick, maxSupply, limitPerMint]);

  const handleCopy = () => {
    navigator.clipboard.writeText(rawPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeploy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      connect();
      return;
    }

    if (!cleanTick || cleanTick.length < 1) {
      setErrorMessage('Ticker symbol is required.');
      return;
    }

    if (tokens.some((tok) => tok.tick.toUpperCase() === cleanTick)) {
      setErrorMessage(`Ticker "${cleanTick}" is already deployed on Solana. Please choose another.`);
      return;
    }

    const maxVal = BigInt(maxSupply || '0');
    const limVal = BigInt(limitPerMint || '0');

    if (maxVal <= 0n) {
      setErrorMessage('Max supply must be greater than 0.');
      return;
    }

    if (limVal <= 0n || limVal > maxVal) {
      setErrorMessage('Mint limit must be greater than 0 and less than or equal to Max supply.');
      return;
    }

    setErrorMessage(null);
    setIsDeploying(true);

    try {
      const tx = await sendInscriptionTx(rawPayload, SOLANA_MINT_TREASURY, '0');
      deployToken(cleanTick, maxSupply, limitPerMint, address || '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU', tx);
      setTxHash(tx);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#FF007A', '#9945FF', '#14F195', '#00FFA3'],
      });
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : 'Deployment transaction failed.';
      setErrorMessage(msg);
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10 flex flex-col items-center">
      
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#9945FF]/[0.08] rounded-full blur-[170px] pointer-events-none" />

      {/* Header Banner */}
      <div className="text-center space-y-3 mb-10">
        <div className="hud-pill">
          <Zap className="h-3.5 w-3.5 text-[#14F195]" />
          <span>{t('deploy_badge')} · {t('deploy_exclusive')}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-wide text-[#f3f7fa]">
          {t('deploy_title_1')} <span className="gradient-text-base neon-text-glow">{t('deploy_title_2')}</span>
        </h1>
        <p className="text-[#b5c4d6] text-sm max-w-lg mx-auto font-mono">
          {t('deploy_subtitle')}
        </p>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Deploy Form */}
        <div className="lg:col-span-7 bg-[#111722] border border-[#1c2738] rounded-[18px] p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9945FF] via-[#14F195] to-[#00FFA3]" />

          <form onSubmit={handleDeploy} className="space-y-5">
            {/* Ticker Input */}
            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#f3f7fa]">
                {t('deploy_label_ticker')}
              </label>
              <input
                type="text"
                required
                maxLength={8}
                value={tick}
                onChange={(e) => setTick(e.target.value.toUpperCase())}
                placeholder="e.g. FOMO, BONK"
                className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono uppercase font-bold text-lg focus:outline-none focus:border-[#14F195]"
              />
              <span className="text-[11px] text-[#6e84a3] font-mono block">
                {t('deploy_ticker_hint')}
              </span>
            </div>

            {/* Max Supply */}
            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#f3f7fa]">
                {t('deploy_label_max')}
              </label>
              <input
                type="number"
                required
                value={maxSupply}
                onChange={(e) => setMaxSupply(e.target.value)}
                placeholder="21000000"
                className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono text-base focus:outline-none focus:border-[#14F195]"
              />
            </div>

            {/* Mint Limit Per Op */}
            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#f3f7fa]">
                {t('deploy_label_limit')}
              </label>
              <input
                type="number"
                required
                value={limitPerMint}
                onChange={(e) => setLimitPerMint(e.target.value)}
                placeholder="1000"
                className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono text-base focus:outline-none focus:border-[#14F195]"
              />
            </div>

            {/* Error Display */}
            {errorMessage && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit CTA */}
            {!isConnected ? (
              <button
                type="button"
                onClick={() => connect()}
                className="btn-sol-primary w-full py-4 text-xs font-mono font-bold tracking-wider uppercase cursor-pointer"
              >
                {t('deploy_btn_connect')}
              </button>
            ) : (
              <button
                type="submit"
                disabled={isDeploying}
                className="btn-sol-primary w-full py-4 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
              >
                {isDeploying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-black" />
                    <span>{t('deploy_broadcasting')}</span>
                  </>
                ) : (
                  <span>{t('deploy_btn_submit')}</span>
                )}
              </button>
            )}
          </form>

          {/* Success Banner */}
          {txHash && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-[#14F195]/10 border border-[#14F195]/30 space-y-3 font-mono text-xs"
            >
              <div className="flex items-center gap-2 text-[#00FFA3] font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>{t('deploy_success')}</span>
              </div>
              <div className="text-[#b5c4d6] truncate">
                Signature: <span className="text-white">{txHash}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#14F195]/20">
                <a
                  href={`${explorerUrl}/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00FFA3] hover:underline flex items-center gap-1 font-bold"
                >
                  <span>{t('deploy_view_explorer')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <Link
                  href={`/mint?tick=${cleanTick}`}
                  className="px-3 py-1.5 rounded-lg bg-[#14F195] text-black font-bold flex items-center gap-1"
                >
                  <span>Go to Mint</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          )}
        </div>

        {/* Live Preview Box */}
        <div className="lg:col-span-5 bg-[#06080a] border border-[#2a3b54] rounded-[18px] overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2a3b54] bg-[#0d1117]">
            <span className="font-mono text-xs font-semibold text-[#b5c4d6] flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#14F195]" />
              {t('deploy_preview_title')}
            </span>
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-[#14F195] transition-colors cursor-pointer"
              title="Copy calldata"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="p-5 font-mono text-xs space-y-4">
            <pre className="p-3.5 rounded-xl bg-[#0a0f16] border border-[#1c2738] text-[#00FFA3] overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {rawPayload}
            </pre>

            <div className="space-y-2 pt-2 border-t border-[#1c2738] text-[11px]">
              <div className="flex justify-between">
                <span className="text-[#6e84a3]">{t('deploy_meta_protocol')}</span>
                <span className="text-[#14F195] font-bold">SPL-20 (Solana Inscriptions)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6e84a3]">{t('deploy_meta_network')}</span>
                <span className="text-white">Solana Mainnet-Beta</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6e84a3]">{t('deploy_meta_gateway')}</span>
                <span className="text-white">Phantom / Solflare Web3</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
