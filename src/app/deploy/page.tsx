'use client';

import React, { useState, useMemo } from 'react';
import { stringToHex } from 'viem';
import { useInscriptions } from '@/components/inscriptions-context';
import { useNoirWallet, ZCASH_MINT_TREASURY } from '@/components/noir-wallet-context';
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
  Code
} from 'lucide-react';
import Link from 'next/link';

export default function DeployPage() {
  const { isConnected, address, connect, sendInscriptionTx } = useNoirWallet();
  const explorerUrl = 'https://blockchair.com/zcash';
  const { deployToken, tokens } = useInscriptions();
  const { t } = useLanguage();

  const [tick, setTick] = useState('');
  const [maxSupply, setMaxSupply] = useState('21000000');
  const [limitPerMint, setLimitPerMint] = useState('1000');
  const [isDeploying, setIsDeploying] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const cleanTick = tick.trim().toUpperCase().slice(0, 10);
  const rawPayload = useMemo(() => {
    return `data:,{"p":"zec-20","op":"deploy","tick":"${cleanTick || 'TICK'}","max":"${maxSupply || '21000000'}","lim":"${limitPerMint || '1000'}"}`;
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

    if (tokens.some((t) => t.tick.toUpperCase() === cleanTick)) {
      setErrorMessage(`Ticker "$${cleanTick}" is already deployed on Zcash Network.`);
      return;
    }

    setIsDeploying(true);
    setErrorMessage(null);
    setTxHash(null);

    try {
      const tx = await sendInscriptionTx(rawPayload);

      setTxHash(tx);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD15C', '#F4B728', '#00E599']
      });

      deployToken(cleanTick, maxSupply, limitPerMint, address || ZCASH_MINT_TREASURY, tx);
    } catch (err: unknown) {
      console.error('Deploy error:', err);
      const errMsg = err instanceof Error ? err.message : 'Deployment failed';
      setErrorMessage(errMsg || 'Transaction rejected or failed in Noir Wallet.');
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <div className="flex justify-center gap-2">
          <span className="hud-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F4B728] animate-ping" />
            {t('deploy_badge')}
          </span>
          <span className="hud-pill text-[#00E599] border-[#00E599]/30">
            <ShieldCheck className="h-3 w-3" /> {t('deploy_exclusive')}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-white tracking-wider">
          {t('deploy_title_1')} <span className="gradient-text-base neon-text-glow">{t('deploy_title_2')}</span>
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm font-mono leading-relaxed">
          {t('deploy_subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form (7 Cols) */}
        <div className="lg:col-span-7 cyber-bento-highlight p-6 sm:p-8 space-y-6 relative">
          <div className="hud-corner-tl" />
          <div className="hud-corner-tr" />
          <div className="hud-corner-bl" />
          <div className="hud-corner-br" />

          <form onSubmit={handleDeploy} className="space-y-5 font-mono text-xs">
            <div>
              <label className="block text-gray-300 uppercase font-bold text-[11px] mb-2">
                {t('deploy_label_ticker')}
              </label>
              <input
                type="text"
                placeholder="e.g. ZEC, NOIR, PRIV..."
                maxLength={8}
                value={tick}
                onChange={(e) => setTick(e.target.value.toUpperCase())}
                className="input-cyber w-full p-3.5 text-sm font-bold uppercase tracking-wider text-white"
                required
              />
              <span className="text-[10px] text-gray-500 mt-1 block">{t('deploy_ticker_hint')}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 uppercase font-bold text-[11px] mb-2">
                  {t('deploy_label_max')}
                </label>
                <input
                  type="number"
                  placeholder="21000000"
                  value={maxSupply}
                  onChange={(e) => setMaxSupply(e.target.value)}
                  className="input-cyber w-full p-3.5 text-sm font-bold text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 uppercase font-bold text-[11px] mb-2">
                  {t('deploy_label_limit')}
                </label>
                <input
                  type="number"
                  placeholder="1000"
                  value={limitPerMint}
                  onChange={(e) => setLimitPerMint(e.target.value)}
                  className="input-cyber w-full p-3.5 text-sm font-bold text-white"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-xs flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Success Hash */}
            {txHash && (
              <div className="p-4 rounded-xl bg-[#00E599]/10 border border-[#00E599]/40 text-white text-xs space-y-1.5">
                <div className="flex items-center gap-2 text-[#00E599] font-bold">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{t('deploy_success')}</span>
                </div>
                <a
                  href={`${explorerUrl}/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#F4B728] hover:underline"
                >
                  <span>{t('deploy_view_explorer')}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}

            {/* Deploy Button */}
            <div>
              {!isConnected ? (
                <button
                  type="button"
                  onClick={connect}
                  className="btn-cyber-primary w-full py-4 text-xs font-display font-black tracking-widest uppercase flex items-center justify-center gap-2 text-black shadow-[0_0_25px_rgba(244,183,40,0.4)]"
                >
                  <img src="/noir-logo.svg" alt="Noir" className="h-4 w-4" />
                  <span>{t('deploy_btn_connect')}</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isDeploying}
                  className="btn-cyber-primary w-full py-4 text-xs font-display font-black tracking-widest uppercase flex items-center justify-center gap-2 text-black shadow-[0_0_25px_rgba(244,183,40,0.4)] disabled:opacity-50"
                >
                  {isDeploying ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-black" />
                      <span>{t('deploy_broadcasting')}</span>
                    </>
                  ) : (
                    <>
                      <PlusSquare className="h-4 w-4 text-black" />
                      <span>{t('deploy_btn_submit')} (${cleanTick || 'TOKEN'})</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Calldata Preview (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="cyber-bento p-6 sm:p-7 space-y-5 border border-[#F4B728]/25 relative">
            <div className="hud-corner-tl" />
            <div className="hud-corner-tr" />
            <div className="hud-corner-bl" />
            <div className="hud-corner-br" />

            <div className="flex items-center justify-between border-b border-[#F4B728]/20 pb-3 font-mono text-xs">
              <span className="font-bold text-white uppercase flex items-center gap-1.5">
                <Code className="h-4 w-4 text-[#F4B728]" />
                {t('deploy_preview_title')}
              </span>
              <span className="text-[10px] text-[#F4B728] font-bold">{t('deploy_preview_spec')}</span>
            </div>

            <div className="relative group">
              <pre className="p-4 rounded-2xl bg-black border border-[#F4B728]/30 font-mono text-xs text-[#F4B728] overflow-x-auto break-all font-bold">
                {rawPayload}
              </pre>
              <button
                onClick={handleCopy}
                className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/80 border border-[#F4B728]/30 text-gray-400 hover:text-white"
                title="Copy schema"
              >
                {copied ? <Check className="h-4 w-4 text-[#00E599]" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            <div className="space-y-2 text-[11px] font-mono text-gray-400">
              <div className="flex justify-between">
                <span>{t('deploy_meta_protocol')}</span>
                <span className="text-white font-bold">ZEC-20</span>
              </div>
              <div className="flex justify-between">
                <span>{t('deploy_meta_network')}</span>
                <span className="text-white font-bold">Zcash Network (2025)</span>
              </div>
              <div className="flex justify-between">
                <span>{t('deploy_meta_gateway')}</span>
                <span className="text-[#00E599] font-bold">Noir Wallet (zkNoir)</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
