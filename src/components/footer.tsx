'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Globe, 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  Shield, 
  Download,
  ExternalLink,
  Flame,
  Copy,
  Check
} from 'lucide-react';
import { useLanguage } from './language-context';

export function Footer() {
  const [caCopied, setCaCopied] = React.useState(false);
  const FOMO_CA = '6k1zDFcuNZyYGfanzHcG16gNEV4u2pc5BDmJY5kApump';
  const TWITTER_URL = 'https://x.com/FomoScription';
  const explorerUrl = 'https://solscan.io';
  const SOLANA_ORG_URL = 'https://solana.com/';
  const PHANTOM_URL = 'https://phantom.app/';
  const SOLFLARE_URL = 'https://solflare.com/';
  const { t } = useLanguage();

  const copyCA = () => {
    navigator.clipboard.writeText(FOMO_CA);
    setCaCopied(true);
    setTimeout(() => setCaCopied(false), 2000);
  };

  return (
    <footer className="border-t border-[#1c2738] bg-[#06080a] font-mono text-xs">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 flex-wrap">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-black border border-[#14F195]/40 shadow-[0_0_15px_rgba(20,241,149,0.3)]">
            <img src="/fomo-logo.png" alt="Fomo Inscription" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-[13px] tracking-wider text-[#f3f7fa] flex items-center gap-1.5">
              Fomo Inscription
              <Flame className="w-3.5 h-3.5 text-[#FF007A]" />
            </span>
            <span className="text-[10px] text-[#14F195]">SPL-20 PROTOCOL</span>
          </div>
        </div>

        {/* Footer Nav */}
        <nav className="flex flex-wrap items-center justify-center gap-5 text-[13px] text-[#b5c4d6]">
          <Link href="/deploy" className="hover:text-[#14F195] transition-colors">{t('nav_deploy')}</Link>
          <Link href="/mint" className="hover:text-[#14F195] transition-colors">{t('nav_mint')}</Link>
          <Link href="/market" className="hover:text-[#14F195] transition-colors">{t('nav_market')}</Link>
          <Link href="/transfer" className="hover:text-[#14F195] transition-colors">{t('nav_transfer')}</Link>
          <Link href="/my-inscriptions" className="hover:text-[#14F195] transition-colors">{t('nav_wallet')}</Link>
          <Link href="/docs" className="hover:text-[#14F195] transition-colors">{t('nav_docs')}</Link>
          <Link href="/faq" className="hover:text-[#14F195] transition-colors">{t('nav_faq')}</Link>
          
          {/* FOMO CA Copy Badge */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#111722] border border-[#14F195]/30">
            <button
              type="button"
              onClick={copyCA}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#06080A] hover:bg-[#14F195]/10 text-xs font-mono text-gray-300 hover:text-white transition-all cursor-pointer"
              title="Copy Contract Address"
            >
              <span className="font-bold text-[#14F195]">CA:</span>
              <span className="text-gray-300">6k1z...Apump</span>
              {caCopied ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
            </button>
            <a
              href={`https://fomo.family/tokens/solana/${FOMO_CA}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1 rounded-lg bg-[#FF007A]/20 hover:bg-[#FF007A]/35 text-[#ff77b4] hover:text-white text-xs font-mono font-bold transition-all flex items-center gap-1"
              title="View on FOMO Family"
            >
              <Flame className="w-3 h-3 text-[#FF007A]" />
              <span>fomo.family</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
            <a
              href={`https://pump.fun/coin/${FOMO_CA}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1 rounded-lg bg-[#9945FF]/20 hover:bg-[#9945FF]/35 text-[#d8b4fe] hover:text-white text-xs font-mono font-bold transition-all flex items-center gap-1"
              title="Trade FOMO on Pump.fun"
            >
              <span>Pump.fun</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
          </div>

          <a
            href="https://x.com/fomo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14F195] transition-colors flex items-center gap-1.5 text-[#14F195] bg-[#111722] hover:bg-[#182232] border border-[#14F195]/30 hover:border-[#14F195] px-3 py-1.5 rounded-xl font-bold shadow-[0_0_15px_rgba(20,241,149,0.15)]"
            title="Powered by FOMO on X (https://x.com/fomo)"
          >
            <Flame className="w-3.5 h-3.5 text-[#14F195]" />
            <span>Powered by FOMO</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3 h-3 fill-current ml-0.5" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          <a
            href={TWITTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14F195] transition-colors flex items-center gap-1.5 text-white bg-[#111722] hover:bg-[#182232] border border-[#1c2738] hover:border-[#14F195]/50 px-3 py-1.5 rounded-xl font-bold shadow-[0_0_15px_rgba(20,241,149,0.1)]"
            title="Follow Fomo Inscription on X (Twitter)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3.5 h-3.5 fill-current" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>@FomoScription</span>
          </a>

          <a
            href={SOLANA_ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14F195] transition-colors flex items-center gap-1.5 text-[#f3f7fa] font-semibold"
            title="Solana Official Site"
          >
            <Globe className="w-3.5 h-3.5 text-[#14F195]" />
            <span>solana.com</span>
          </a>

          <a
            href={PHANTOM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14F195] transition-colors flex items-center gap-1 text-[#6e84a3]"
          >
            <span>Phantom</span>
          </a>
          <a
            href={SOLFLARE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14F195] transition-colors flex items-center gap-1 text-[#6e84a3]"
          >
            <span>Solflare</span>
          </a>
          <a
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#14F195] transition-colors flex items-center gap-1"
          >
            <span>Solscan</span>
            <ExternalLink className="w-3 h-3 text-[#6e84a3]" />
          </a>
        </nav>

      </div>

      {/* Footer Bottom Bar */}
      <div className="border-t border-[#1c2738]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#6e84a3] tracking-wider">
          <span>{t('footer_copyright')}</span>
          <div className="flex items-center gap-4">
            <span className="text-[#14F195]">{t('footer_powered_noir')}</span>
            <span>·</span>
            <span>{t('footer_built_mainnet')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
