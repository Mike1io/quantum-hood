'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wallet,
  Menu,
  X,
  LogOut,
  ChevronDown,
  ExternalLink,
  Copy,
  Check,
  Radio,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from './language-context';
import { LanguageSwitcher } from './language-switcher';
import {
  useRobinhoodWallet,
  ROBINHOOD_EXPLORER_URL,
  ROBINHOOD_CHAIN_ID,
} from './robinhood-wallet-context';

export const QHOOD_CONTRACT_REF = '0x1d81...abed';

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();
  const {
    isConnected,
    isConnecting,
    isSimulated,
    isCorrectNetwork,
    displayAddress,
    address,
    balanceEth,
    switchToRobinhoodChain,
    disconnect,
    openInstallModal,
  } = useRobinhoodWallet();

  const navLinks = [
    { name: t('nav_home'), href: '/', badge: null },
    { name: t('nav_mint'), href: '/mint', badge: 'LIVE' as const },
    { name: t('nav_deploy'), href: '/deploy', badge: null },
    { name: t('nav_market'), href: '/market', badge: null },
    { name: t('nav_docs'), href: '/docs', badge: null },
    { name: t('nav_airdrop'), href: '/airdrop', badge: 'SOLD OUT' as const },
  ];

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#040604]/85 backdrop-blur-xl border-b border-white/[0.06]">
      {/* Top Signature Announcement Strip */}
      <div className="w-full bg-[#020402] border-b border-white/[0.06] py-2 px-4">
        <div className="max-w-[1400px] mx-auto flex items-center justify-center gap-2.5 text-[11px] font-mono flex-wrap text-center">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00C805] animate-pulse" />
            <span className="px-2 py-0.5 rounded-full bg-[#CCFF00] text-black font-black text-[9px] tracking-wider uppercase">
              PHASE 1 LIVE
            </span>
          </span>
          <span className="text-gray-300">
            Quantum Hood — 20,000 Airdrop Sold Out • Claim Opens After Genesis Mint Ends
          </span>
          <span className="text-gray-600 hidden sm:inline">•</span>
          <span className="text-gray-400 hidden sm:inline">
            Chain ID {ROBINHOOD_CHAIN_ID} · QRC-20
          </span>
          <Link
            href="/mint"
            className="text-[#CCFF00] hover:underline font-bold inline-flex items-center gap-1"
          >
            <span>Mint $QHOOD</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-black shadow-[0_0_24px_rgba(204,255,0,0.28)] group-hover:shadow-[0_0_32px_rgba(204,255,0,0.45)] transition-all">
            <img
              src="/quantum-hood-logo.png"
              alt="Quantum Hood"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black tracking-tight text-[16px] leading-tight flex items-center gap-1">
              <span className="text-white">QUANTUM</span>
              <span className="text-[#CCFF00]">HOOD</span>
            </span>
            <span className="text-[8.5px] font-mono text-[#7c887c] tracking-[0.14em] uppercase mt-0.5">
              FIRST QUANTUM INSCRIPTION · ROBINHOOD
            </span>
          </div>
        </Link>

        {/* Center Floating Pill Nav (Signature quantumhood.site motif) */}
        <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-[#0B0E0B]/95 border border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-[13px] font-sans font-semibold transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#CCFF00] text-black font-bold shadow-[0_0_18px_rgba(204,255,0,0.35)]'
                    : 'text-[#a3ada3] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono font-black tracking-wider ${
                      isActive
                        ? 'bg-black/15 text-black'
                        : link.badge === 'LIVE'
                        ? 'bg-[#00C805]/15 text-[#00C805] border border-[#00C805]/40'
                        : 'bg-[#FF5000]/15 text-[#FF7840] border border-[#FF5000]/40'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="https://x.com/Quantum_hood"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-[#0B0E0B] border border-white/[0.1] text-gray-300 hover:text-[#CCFF00] hover:border-[#CCFF00]/50 transition-all"
            title="Follow @Quantum_hood on X"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-3.5 h-3.5 fill-current"
              fill="currentColor"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          <LanguageSwitcher />

          {/* Wallet Pill CTA */}
          <div className="relative">
            {!isConnected ? (
              <button
                type="button"
                onClick={() => openInstallModal()}
                disabled={isConnecting}
                className="btn-rh-primary text-xs !py-2.5 !px-4.5 cursor-pointer"
              >
                <Wallet className="w-3.5 h-3.5 text-black" />
                <span>
                  {isConnecting ? t('nav_connecting') : t('nav_connect_wallet')}
                </span>
                <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded-full bg-black text-[#CCFF00] font-mono text-[9px] font-black">
                  L2
                </span>
              </button>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                  className="btn-rh-secondary flex items-center gap-2 !py-2 !px-4 text-xs font-mono cursor-pointer border-[#CCFF00]/40"
                >
                  <div className="w-2 h-2 rounded-full bg-[#00C805] animate-pulse shadow-[0_0_8px_#00C805]" />
                  <span className="font-bold text-white">{displayAddress}</span>
                  <span className="text-[#CCFF00] font-bold hidden sm:inline">
                    {balanceEth} ETH
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-gray-400 transition-transform ${
                      isAccountDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isAccountDropdownOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsAccountDropdownOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2.5 w-76 rounded-2xl bg-[#0B0E0B] border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.95)] p-4 z-50 space-y-3 font-mono text-xs backdrop-blur-xl"
                      >
                        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                          <span className="text-gray-400 text-[10px] uppercase tracking-wider">
                            {t('nav_wallet_address')}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[#CCFF00] text-[10px] font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00C805]" />
                            {isSimulated
                              ? `SANDBOX · ${ROBINHOOD_CHAIN_ID}`
                              : `CHAIN ${ROBINHOOD_CHAIN_ID}`}
                          </span>
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#040604] border border-white/[0.08] flex items-center justify-between gap-2">
                          <span className="text-[11px] text-gray-300 font-mono truncate select-all">
                            {address}
                          </span>
                          <button
                            type="button"
                            onClick={copyAddress}
                            className="p-1 rounded bg-[#121712] hover:bg-white/10 text-gray-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                            title="Copy EVM Address"
                          >
                            {copied ? (
                              <Check className="w-3.5 h-3.5 text-[#CCFF00]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        <div className="flex items-center justify-between px-1 text-xs">
                          <span className="text-gray-400">Robinhood ETH:</span>
                          <span className="font-bold text-[#CCFF00]">
                            {balanceEth} ETH
                          </span>
                        </div>

                        {!isCorrectNetwork && (
                          <button
                            type="button"
                            onClick={() => switchToRobinhoodChain()}
                            className="w-full py-2 px-3 rounded-xl bg-[#FF5000]/15 border border-[#FF5000]/40 text-[#FF7840] hover:bg-[#FF5000]/25 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Radio className="w-3.5 h-3.5" />
                            <span>Switch to Robinhood Chain (4663)</span>
                          </button>
                        )}

                        <div className="space-y-1 pt-1 border-t border-white/[0.08]">
                          <Link
                            href="/my-inscriptions"
                            onClick={() => setIsAccountDropdownOpen(false)}
                            className="flex items-center gap-2 p-2 rounded-lg text-gray-300 hover:text-[#CCFF00] hover:bg-white/[0.04] transition-colors"
                          >
                            <Wallet className="w-3.5 h-3.5 text-[#CCFF00]" />
                            <span>{t('nav_portfolio_link')}</span>
                          </Link>

                          <Link
                            href="/transfer"
                            onClick={() => setIsAccountDropdownOpen(false)}
                            className="flex items-center gap-2 p-2 rounded-lg text-gray-300 hover:text-[#CCFF00] hover:bg-white/[0.04] transition-colors"
                          >
                            <ArrowRight className="w-3.5 h-3.5 text-[#00C805]" />
                            <span>{t('nav_transfer')} QRC-20</span>
                          </Link>

                          {address && (
                            <a
                              href={`${ROBINHOOD_EXPLORER_URL}/address/${address}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between p-2 rounded-lg text-gray-300 hover:text-[#CCFF00] hover:bg-white/[0.04] transition-colors"
                            >
                              <div className="flex items-center gap-2">
                                <ExternalLink className="w-3.5 h-3.5 text-[#00C805]" />
                                <span>Robinhood Explorer</span>
                              </div>
                              <ExternalLink className="w-3 h-3 opacity-60" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              disconnect();
                              setIsAccountDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-2 p-2 rounded-lg text-[#FF6B2B] hover:text-[#FF5000] hover:bg-[#FF5000]/10 transition-colors cursor-pointer"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>{t('nav_disconnect')}</span>
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-full bg-[#0B0E0B] border border-white/[0.1] text-gray-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/[0.08] bg-[#040604]/98 px-4 py-4 space-y-2 font-sans backdrop-blur-xl"
          >
            {[
              ...navLinks,
              { name: t('nav_transfer'), href: '/transfer', badge: null },
              { name: t('nav_portfolio_link'), href: '/my-inscriptions', badge: null },
            ].map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold ${
                    isActive
                      ? 'bg-[#CCFF00] text-black font-bold'
                      : 'text-gray-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-black/20">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
