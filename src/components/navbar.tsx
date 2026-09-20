'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Flame, 
  Layers, 
  Send, 
  Wallet, 
  BookOpen, 
  Menu, 
  X, 
  Zap,
  Shield,
  ShieldCheck,
  LogOut,
  ChevronDown,
  Download,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from './language-context';
import { LanguageSwitcher } from './language-switcher';
import { useNoirWallet } from './noir-wallet-context';

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const { t } = useLanguage();
  const { isConnected, isConnecting, displayAddress, balanceZec, connect, disconnect } = useNoirWallet();
  const PROJECT_X_URL = 'https://x.com/zecscription';
  const NOIR_CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/noir-wallet/mfoghjbpfanobmnoemoepenjjcmfpmdn';

  const navLinks = [
    { name: t('nav_deploy'), href: '/deploy' },
    { name: t('nav_mint'), href: '/mint' },
    { name: t('nav_market'), href: '/market' },
    { name: t('nav_transfer'), href: '/transfer' },
    { name: t('nav_docs'), href: '/docs' },
    { name: t('nav_faq'), href: '/faq' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0a0908]/85 backdrop-blur-xl border-b border-[#2b2621]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-black border border-[#f4b728]/40 group-hover:border-[#f4b728] shadow-[0_0_15px_rgba(244,183,40,0.3)] transition-all">
              <img
                src="/logo.png"
                alt="Zec Inscription"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-mono font-bold tracking-wider text-[14px] text-[#faf7f2] group-hover:text-[#f4b728] transition-colors">
              Zec Inscription
            </span>
          </Link>

          <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[rgba(244,183,40,0.08)] border border-[rgba(244,183,40,0.25)] text-[#f4b728] text-[10px] font-mono font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E599] animate-pulse" />
            {t('nav_powered_by_noir')}
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-mono text-[13px] tracking-wide transition-colors ${
                  isActive ? 'text-[#f4b728] font-semibold' : 'text-[#c9c1b4] hover:text-[#faf7f2]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA / Wallet Buttons */}
        <div className="flex items-center gap-3">
          {/* Official Project X link */}
          <a
            href={PROJECT_X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-[9px] bg-[#171512] border border-[#2b2621] hover:border-[#f4b728] text-[#c9c1b4] hover:text-[#f4b728] transition-all flex items-center justify-center"
            title="Follow @zecscription on X"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          <LanguageSwitcher />

          <Link
            href="/my-inscriptions"
            className={`hidden sm:inline-block font-mono text-[13px] tracking-wide transition-colors px-2 py-1 ${
              pathname === '/my-inscriptions' ? 'text-[#f4b728] font-semibold' : 'text-[#c9c1b4] hover:text-[#faf7f2]'
            }`}
          >
            {t('nav_wallet')}
          </Link>

          {!isConnected ? (
            <div className="flex items-center gap-2">
              <a
                href={NOIR_CHROME_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-[9px] bg-[#171512] border border-[#453e36] text-[#faf7f2] hover:border-[#f4b728] hover:text-[#f4b728] font-mono text-[12px] font-medium transition-all"
                title="Download Noir Wallet Chrome Extension"
              >
                <img src="/noir-logo.svg" alt="Noir" className="w-3.5 h-3.5 object-contain" />
                <span>{t('nav_get_noir')}</span>
              </a>

              <button
                onClick={connect}
                disabled={isConnecting}
                type="button"
                className="btn-zec-primary"
              >
                <img src="/noir-logo.svg" alt="Noir" className="w-3.5 h-3.5 object-contain" />
                <span>{isConnecting ? t('nav_connecting') : t('nav_connect_wallet')}</span>
              </button>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                type="button"
                className="btn-zec-secondary flex items-center gap-2 !py-2 !px-3.5 text-xs font-mono"
              >
                <span className="w-2 h-2 rounded-full bg-[#00E599]" />
                <span>{displayAddress}</span>
                <span className="text-[#f4b728] font-semibold">({balanceZec} ZEC)</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8d8477]" />
              </button>

              <AnimatePresence>
                {isAccountDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-full mt-2 w-64 p-3 rounded-[12px] bg-[#171512] border border-[#2b2621] shadow-2xl space-y-2 z-50 font-mono text-xs"
                  >
                    <div className="p-2.5 rounded-[8px] bg-[#121110] border border-[#2b2621] space-y-1">
                      <span className="text-[10px] text-[#8d8477] uppercase block font-medium">{t('nav_shielded_address')}</span>
                      <span className="text-[#faf7f2] text-[11px] break-all block">{displayAddress}</span>
                    </div>

                    <Link
                      href="/my-inscriptions"
                      onClick={() => setIsAccountDropdownOpen(false)}
                      className="w-full p-2 rounded-[8px] hover:bg-[#1f1c18] text-[#c9c1b4] hover:text-[#f4b728] flex items-center gap-2 font-medium transition-colors"
                    >
                      <Wallet className="w-3.5 h-3.5" />
                      <span>{t('nav_portfolio_link')}</span>
                    </Link>

                    <button
                      onClick={() => {
                        disconnect();
                        setIsAccountDropdownOpen(false);
                      }}
                      type="button"
                      className="w-full p-2 rounded-[8px] hover:bg-red-500/10 text-[#f87171] flex items-center gap-2 font-medium transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>{t('nav_disconnect')}</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={toggleMenu}
            type="button"
            className="p-2 rounded-[8px] border border-[#2b2621] bg-[#121110] text-[#faf7f2] md:hidden"
            aria-label="Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[#2b2621] bg-[#0a0908] px-4 py-4 space-y-3 font-mono text-sm"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded-[8px] ${
                    pathname === link.href ? 'text-[#f4b728] bg-[#171512] font-semibold' : 'text-[#c9c1b4]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/my-inscriptions"
                onClick={() => setIsOpen(false)}
                className={`px-3 py-2 rounded-[8px] ${
                  pathname === '/my-inscriptions' ? 'text-[#f4b728] bg-[#171512] font-semibold' : 'text-[#c9c1b4]'
                }`}
              >
                {t('nav_wallet')} ({t('nav_portfolio_link')})
              </Link>
            </div>

            <div className="pt-3 border-t border-[#2b2621] flex flex-col gap-2">
              <a
                href={NOIR_CHROME_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 rounded-[8px] bg-[#171512] border border-[#453e36] text-[#faf7f2] font-mono text-xs flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('nav_get_noir_ext')}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
