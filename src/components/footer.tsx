'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, ExternalLink } from 'lucide-react';
import { useLanguage } from './language-context';
import { ROBINHOOD_EXPLORER_URL } from './robinhood-wallet-context';

export function Footer() {
  const TWITTER_URL = 'https://x.com/Quantum_hood';
  const ROBINHOOD_DOCS_URL = 'https://docs.robinhood.com/chain';
  const ROBINHOOD_WALLET_URL = 'https://robinhood.com/web3-wallet';
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] bg-[#040604] font-mono text-xs">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 flex-wrap">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-black shadow-[0_0_20px_rgba(204,255,0,0.28)]">
            <img
              src="/quantum-hood-logo.png"
              alt="Quantum Hood"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-[15px] tracking-tight flex items-center gap-1">
              <span className="text-white">QUANTUM</span>
              <span className="text-[#CCFF00]">HOOD</span>
            </span>
            <span className="text-[9.5px] text-[#7c887c] tracking-widest uppercase">
              FIRST QUANTUM INSCRIPTION · ROBINHOOD
            </span>
          </div>
        </div>

        {/* Footer Nav */}
        <nav className="flex flex-wrap items-center justify-center gap-5 text-[12.5px] text-[#a3ada3] font-sans">
          <Link href="/" className="hover:text-[#CCFF00] transition-colors">
            {t('nav_home')}
          </Link>
          <Link href="/mint" className="hover:text-[#CCFF00] transition-colors">
            {t('nav_mint')}
          </Link>
          <Link href="/deploy" className="hover:text-[#CCFF00] transition-colors">
            {t('nav_deploy')}
          </Link>
          <Link href="/market" className="hover:text-[#CCFF00] transition-colors">
            {t('nav_market')}
          </Link>
          <Link href="/transfer" className="hover:text-[#CCFF00] transition-colors">
            {t('nav_transfer')}
          </Link>
          <Link href="/airdrop" className="hover:text-[#CCFF00] transition-colors">
            {t('nav_airdrop')}
          </Link>
          <Link
            href="/docs"
            className="hover:text-[#CCFF00] transition-colors font-semibold text-[#CCFF00]"
          >
            {t('nav_docs')}
          </Link>
          <Link href="/faq" className="hover:text-[#CCFF00] transition-colors">
            {t('nav_faq')}
          </Link>

          <a
            href={TWITTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#CCFF00] transition-colors flex items-center gap-1.5 text-white bg-[#0B0E0B] border border-white/[0.1] hover:border-[#CCFF00]/50 px-3.5 py-1.5 rounded-full font-mono text-[11px] font-bold"
            title="Follow Quantum Hood on X"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-3.5 h-3.5 fill-current"
              fill="currentColor"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>@Quantum_hood</span>
          </a>

          <a
            href={ROBINHOOD_DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#CCFF00] transition-colors flex items-center gap-1.5 text-white font-medium"
          >
            <Globe className="w-3.5 h-3.5 text-[#00C805]" />
            <span>Robinhood Chain</span>
          </a>

          <a
            href={ROBINHOOD_WALLET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#CCFF00] transition-colors text-[#7c887c]"
          >
            Robinhood Wallet
          </a>

          <a
            href={ROBINHOOD_EXPLORER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#CCFF00] transition-colors flex items-center gap-1"
          >
            <span>Blockscout</span>
            <ExternalLink className="w-3 h-3 text-[#7c887c]" />
          </a>
        </nav>
      </div>

      {/* Footer Bottom Bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#697469] tracking-wider">
          <span>{t('footer_copyright')}</span>
          <div className="flex items-center gap-4">
            <span className="text-[#CCFF00] font-bold">{t('footer_powered_rh')}</span>
            <span>·</span>
            <span>{t('footer_built_mainnet')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
