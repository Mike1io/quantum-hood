'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Globe, 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  Shield,
  Download
} from 'lucide-react';
import { useLanguage } from './language-context';

export function Footer() {
  const explorerUrl = 'https://blockchair.com/zcash';
  const PROJECT_X_URL = 'https://x.com/zecscription';
  const NOIR_CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/noir-wallet/mfoghjbpfanobmnoemoepenjjcmfpmdn';
  const NOIR_X_URL = 'https://x.com/noir_wallet';
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#2b2621] bg-[#0a0908] font-mono text-xs">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 flex-wrap">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-black border border-[#f4b728]/40 shadow-[0_0_15px_rgba(244,183,40,0.3)]">
            <img src="/logo.png" alt="Zec Inscription" className="w-full h-full object-cover" />
          </div>
          <span className="font-semibold text-[13px] tracking-wider text-[#faf7f2]">Zec Inscription</span>
        </div>

        {/* Footer Nav */}
        <nav className="flex flex-wrap items-center justify-center gap-5 text-[13px] text-[#c9c1b4]">
          <Link href="/deploy" className="hover:text-[#faf7f2] transition-colors">{t('nav_deploy')}</Link>
          <Link href="/mint" className="hover:text-[#faf7f2] transition-colors">{t('nav_mint')}</Link>
          <Link href="/market" className="hover:text-[#faf7f2] transition-colors">{t('nav_market')}</Link>
          <Link href="/transfer" className="hover:text-[#faf7f2] transition-colors">{t('nav_transfer')}</Link>
          <Link href="/my-inscriptions" className="hover:text-[#faf7f2] transition-colors">{t('nav_wallet')}</Link>
          <Link href="/faq" className="hover:text-[#faf7f2] transition-colors">{t('nav_faq')}</Link>
          
          <a
            href={PROJECT_X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f4b728] transition-colors flex items-center gap-1.5 text-[#faf7f2] font-semibold"
            title="Official Project X (@zecscription)"
          >
            <svg className="w-3.5 h-3.5 fill-current text-[#f4b728]" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>@zecscription</span>
          </a>

          <a
            href={NOIR_CHROME_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f4b728] transition-colors flex items-center gap-1 text-[#8d8477]"
          >
            <span>{t('nav_get_noir')}</span>
          </a>
          <a
            href={NOIR_X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f4b728] transition-colors flex items-center gap-1 text-[#8d8477]"
          >
            <span>@noir_wallet</span>
          </a>
          <a
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f4b728] transition-colors"
          >
            Explorer
          </a>
        </nav>

      </div>

      {/* Footer Bottom Bar */}
      <div className="border-t border-[#2b2621]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8d8477] tracking-wider">
          <span>{t('footer_copyright')}</span>
          <div className="flex items-center gap-4">
            <span className="text-[#f4b728]">{t('footer_powered_noir')}</span>
            <span>·</span>
            <span>{t('footer_built_mainnet')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
