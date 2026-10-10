'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Globe, 
  ExternalLink 
} from 'lucide-react';
import { useLanguage } from './language-context';

export function Footer() {
  const TWITTER_URL = 'https://x.com/NearIscriptions';
  const explorerUrl = 'https://nearblocks.io';
  const NEAR_ORG_URL = 'https://near.org/';
  const METEOR_URL = 'https://meteorwallet.app/';
  const MYNEAR_URL = 'https://app.mynearwallet.com/';
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#1c2738] bg-[#06080a] font-mono text-xs">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 flex-wrap">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-black border border-[#00EC97]/40 shadow-[0_0_20px_rgba(0,236,151,0.35)]">
            <img src="/near-inscriptions-logo.png" alt="Near Inscriptions" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-[13px] tracking-wider text-[#f3f7fa] flex items-center gap-1.5">
              Near Inscriptions
              <span className="w-1.5 h-1.5 rounded-full bg-[#00EC97] animate-pulse" />
            </span>
            <span className="text-[10px] text-[#00EC97]">NRC-20 PROTOCOL</span>
          </div>
        </div>

        {/* Footer Nav */}
        <nav className="flex flex-wrap items-center justify-center gap-5 text-[13px] text-[#b5c4d6]">
          <Link href="/" className="hover:text-[#00EC97] transition-colors">{t('nav_home')}</Link>
          <Link href="/mint" className="hover:text-[#00EC97] transition-colors">{t('nav_mint')}</Link>
          <Link href="/deploy" className="hover:text-[#00EC97] transition-colors">{t('nav_deploy')}</Link>
          <Link href="/market" className="hover:text-[#00EC97] transition-colors">{t('nav_market')}</Link>
          <Link href="/transfer" className="hover:text-[#00EC97] transition-colors">{t('nav_transfer')}</Link>
          <Link href="/airdrop" className="hover:text-[#00EC97] transition-colors">{t('nav_airdrop')}</Link>
          <Link href="/docs" className="hover:text-[#00EC97] transition-colors font-bold text-[#00FFA3]">{t('nav_docs')}</Link>
          <Link href="/faq" className="hover:text-[#00EC97] transition-colors">{t('nav_faq')}</Link>

          <a
            href={TWITTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00EC97] transition-colors flex items-center gap-1.5 text-white bg-[#111722] hover:bg-[#182232] border border-[#1c2738] hover:border-[#00EC97]/50 px-3 py-1.5 rounded-xl font-bold shadow-[0_0_15px_rgba(0,236,151,0.1)]"
            title="Follow Near Inscriptions on X (Twitter)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3.5 h-3.5 fill-current" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>@NearIscriptions</span>
          </a>

          <a
            href={NEAR_ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00EC97] transition-colors flex items-center gap-1.5 text-[#f3f7fa] font-semibold"
            title="NEAR Protocol Official Site"
          >
            <Globe className="w-3.5 h-3.5 text-[#00EC97]" />
            <span>near.org</span>
          </a>

          <a
            href={METEOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00EC97] transition-colors flex items-center gap-1 text-[#6e84a3]"
          >
            <span>Meteor</span>
          </a>
          <a
            href={MYNEAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00EC97] transition-colors flex items-center gap-1 text-[#6e84a3]"
          >
            <span>MyNearWallet</span>
          </a>
          <a
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00EC97] transition-colors flex items-center gap-1"
          >
            <span>NearBlocks</span>
            <ExternalLink className="w-3 h-3 text-[#6e84a3]" />
          </a>
        </nav>

      </div>

      {/* Footer Bottom Bar */}
      <div className="border-t border-[#1c2738]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#6e84a3] tracking-wider">
          <span>{t('footer_copyright')}</span>
          <div className="flex items-center gap-4">
            <span className="text-[#00EC97]">{t('footer_powered_near')}</span>
            <span>·</span>
            <span>{t('footer_built_mainnet')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
