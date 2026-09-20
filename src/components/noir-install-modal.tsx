'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ShieldCheck, Download, Sparkles, CheckCircle2, Shield, ArrowRight, RefreshCw, KeyRound, Radio } from 'lucide-react';
import { useNoirWallet } from './noir-wallet-context';
import { useLanguage } from './language-context';

export function NoirInstallModal() {
  const { isInstallModalOpen, closeInstallModal, connect, connectSimulated, isInstalled, isConnecting } = useNoirWallet();
  const { t } = useLanguage();

  if (!isInstallModalOpen) return null;

  const CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/noir-wallet/mfoghjbpfanobmnoemoepenjjcmfpmdn';
  const OFFICIAL_SITE_URL = 'https://www.zknoir.com/';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
        
        {/* Backdrop click to dismiss */}
        <div className="absolute inset-0" onClick={closeInstallModal} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-lg cyber-bento-highlight p-6 sm:p-8 space-y-6 z-10 border border-[#F4B728]/45 shadow-[0_25px_80px_rgba(0,0,0,0.95),0_0_40px_rgba(244,183,40,0.25)]"
        >
          <div className="hud-corner-tl" />
          <div className="hud-corner-tr" />
          <div className="hud-corner-bl" />
          <div className="hud-corner-br" />

          {/* Close button */}
          <button
            onClick={closeInstallModal}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 border border-[#F4B728]/30 text-gray-400 hover:text-white hover:border-[#F4B728] transition-all"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Icon Header */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-black border border-[#F4B728]/50 shadow-[0_0_30px_rgba(244,183,40,0.35)] overflow-hidden">
              <img src="/noir-logo.svg" alt="Noir Wallet" className="h-12 w-12 object-contain" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#F4B728]/20 to-transparent pointer-events-none" />
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00E599]/10 border border-[#00E599]/30 text-[#00E599] text-[10px] font-mono font-bold uppercase tracking-wider">
                <ShieldCheck className="h-3 w-3" />
                {t('modal_badge')}
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
                {t('modal_title_1')} <span className="gradient-text-base">{t('modal_title_2')}</span>
              </h2>
              <p className="text-gray-400 text-xs font-mono max-w-sm">
                {t('modal_subtitle')}
              </p>
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-2.5 font-mono text-xs bg-black/60 p-4 rounded-2xl border border-[#F4B728]/20">
            <div className="flex items-center gap-2.5 text-gray-300">
              <CheckCircle2 className="h-4 w-4 text-[#00E599] shrink-0" />
              <span>{t('modal_bullet_1')}</span>
            </div>
            <div className="flex items-center gap-2.5 text-gray-300">
              <CheckCircle2 className="h-4 w-4 text-[#00E599] shrink-0" />
              <span>{t('modal_bullet_2')}</span>
            </div>
            <div className="flex items-center gap-2.5 text-gray-300">
              <CheckCircle2 className="h-4 w-4 text-[#00E599] shrink-0" />
              <span>{t('modal_bullet_3')}</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-2">
            {/* Direct Connect / Retry Trigger */}
            <button
              type="button"
              onClick={() => connect()}
              disabled={isConnecting}
              className="btn-cyber-primary w-full py-4 text-xs font-display font-black tracking-widest uppercase flex items-center justify-center gap-2.5 text-black shadow-[0_0_30px_rgba(244,183,40,0.5)] cursor-pointer"
            >
              <RefreshCw className={`h-4 w-4 text-black ${isConnecting ? 'animate-spin' : ''}`} />
              <span>{isConnecting ? t('modal_btn_connecting') : t('modal_btn_connect')}</span>
            </button>

            <a
              href={CHROME_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl border border-[#F4B728]/30 bg-black/60 hover:bg-[#F4B728]/10 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 text-gray-300 hover:text-white transition-all"
            >
              <Download className="h-4 w-4 text-[#F4B728]" />
              <span>{t('modal_btn_store')}</span>
              <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={OFFICIAL_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyber-ghost py-3 text-[11px] font-mono font-bold uppercase flex items-center justify-center gap-1.5 text-gray-300"
              >
                <span>{t('modal_btn_site')}</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <button
                type="button"
                onClick={connectSimulated}
                className="btn-cyber-ghost py-3 text-[11px] font-mono font-bold uppercase flex items-center justify-center gap-1.5 text-[#F4B728] border-[#F4B728]/40 hover:bg-[#F4B728]/15"
                title="Connect simulated Noir session for testing"
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>{t('modal_btn_dev')}</span>
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
