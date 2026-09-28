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
  ShieldCheck,
  LogOut,
  ChevronDown,
  Download,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';
import { useLanguage } from './language-context';
import { LanguageSwitcher } from './language-switcher';
import { useSolanaWallet } from './noir-wallet-context';

export const FOMO_CA = '6k1zDFcuNZyYGfanzHcG16gNEV4u2pc5BDmJY5kApump';

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [caCopied, setCaCopied] = useState(false);
  const { t } = useLanguage();
  const { isConnected, isConnecting, displayAddress, address, balanceSol, connect, disconnect, openInstallModal } = useSolanaWallet();
  
  const SOLANA_ORG_URL = 'https://solana.com/';
  const SOLSCAN_URL = 'https://solscan.io';

  const navLinks = [
    { name: t('nav_deploy'), href: '/deploy' },
    { name: t('nav_mint'), href: '/mint' },
    { name: t('nav_market'), href: '/market' },
    { name: t('nav_transfer'), href: '/transfer' },
    { name: t('nav_docs'), href: '/docs' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const copyCA = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    navigator.clipboard.writeText(FOMO_CA);
    setCaCopied(true);
    setTimeout(() => setCaCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#06080a]/90 backdrop-blur-xl border-b border-[#1c2738]">
      {/* ── TOP CONTRACT ADDRESS (CA) BANNER ── */}
      <div className="w-full bg-gradient-to-r from-[#9945FF]/20 via-[#14F195]/15 to-[#9945FF]/20 border-b border-[#14F195]/20 py-1.5 px-3 sm:px-6">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-2 sm:gap-4 text-xs font-mono">
          
          {/* Left: CA label & clickable copy pill */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap sm:flex-nowrap min-w-0">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#14F195]/15 border border-[#14F195]/40 text-[#14F195] font-bold text-[10px] sm:text-[11px] uppercase tracking-wider shrink-0 shadow-[0_0_10px_rgba(20,241,149,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#14F195] animate-pulse" />
              <span>CA:</span>
            </div>

            <button
              type="button"
              onClick={copyCA}
              title="Click to copy $FOMO Contract Address"
              className="group flex items-center gap-2 bg-[#06080A]/90 hover:bg-[#111722] border border-[#1c2738] hover:border-[#14F195]/60 rounded-lg px-2.5 py-1 transition-all cursor-pointer shadow-sm"
            >
              <span className="text-gray-300 group-hover:text-white font-mono text-[11px] sm:text-xs select-all">
                <span className="hidden md:inline">{FOMO_CA}</span>
                <span className="inline md:hidden">{`${FOMO_CA.slice(0, 6)}...${FOMO_CA.slice(-6)}`}</span>
              </span>

              <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#14F195]/15 text-[#14F195] group-hover:bg-[#14F195] group-hover:text-black transition-all">
                {caCopied ? (
                  <>
                    <Check className="w-3 h-3 text-[#14F195] group-hover:text-black" />
                    <span>COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>COPY</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Right: Direct Quick Links */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={`https://fomo.family/tokens/solana/${FOMO_CA}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FF007A]/20 border border-[#FF007A]/50 text-[#ff77b4] hover:text-white hover:bg-[#FF007A]/35 text-[10px] sm:text-[11px] font-bold transition-all shadow-[0_0_10px_rgba(255,0,122,0.2)]"
              title="View on FOMO Family"
            >
              <Flame className="w-2.5 h-2.5 text-[#FF007A]" />
              <span>fomo.family</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-75" />
            </a>

            <a
              href={`https://pump.fun/coin/${FOMO_CA}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#9945FF]/20 border border-[#9945FF]/50 text-[#d8b4fe] hover:text-white hover:bg-[#9945FF]/35 text-[10px] sm:text-[11px] font-bold transition-all shadow-[0_0_10px_rgba(153,69,255,0.2)]"
              title="Trade FOMO on Pump.fun"
            >
              <span>Pump.fun</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-75" />
            </a>

            <a
              href={`https://solscan.io/token/${FOMO_CA}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#111722] border border-[#1c2738] hover:border-[#14F195]/50 text-gray-400 hover:text-[#14F195] text-[10px] sm:text-[11px] transition-all"
              title="View on Solscan"
            >
              <span>Solscan</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>
          </div>

        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-black border border-[#14F195]/40 group-hover:border-[#14F195] shadow-[0_0_15px_rgba(20,241,149,0.3)] transition-all">
              <img
                src="/fomo-logo.png"
                alt="Fomo Inscription"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-bold tracking-wider text-[14px] text-[#f3f7fa] group-hover:text-[#14F195] transition-colors flex items-center gap-1.5">
                Fomo Inscription
                <Flame className="w-3.5 h-3.5 text-[#FF007A]" />
              </span>
              <span className="text-[9px] font-mono text-[#14F195] tracking-widest uppercase">
                SPL-20 SOLANA TERMINAL
              </span>
            </div>
          </Link>

          <a
            href={SOLANA_ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[rgba(20,241,149,0.08)] border border-[rgba(20,241,149,0.25)] text-[#14F195] text-[10px] font-mono font-medium hover:bg-[rgba(20,241,149,0.15)] transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#14F195] animate-pulse" />
            <span>{t('nav_powered_by_noir')}</span>
            <ExternalLink className="w-2.5 h-2.5 opacity-60" />
          </a>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-mono text-[13px] tracking-wide transition-all relative py-1 ${
                  isActive
                    ? 'text-[#14F195] font-semibold'
                    : 'text-[#b5c4d6] hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9945FF] via-[#14F195] to-[#00FFA3] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Language switcher, Twitter & Wallet Connection */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://x.com/fomo"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111722] border border-[#14F195]/30 hover:border-[#14F195] text-[#14F195] text-xs font-mono font-bold hover:bg-[#182232] transition-all shadow-[0_0_12px_rgba(20,241,149,0.12)]"
            title="Powered by FOMO on X (https://x.com/fomo)"
          >
            <Flame className="w-3.5 h-3.5 text-[#14F195]" />
            <span className="text-[#8ba3c7]">Powered by</span>
            <span className="text-white font-bold">FOMO</span>
          </a>

          <a
            href="https://x.com/FomoScription"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-8 h-8 rounded-xl bg-[#111722] border border-[#1c2738] text-gray-300 hover:text-[#14F195] hover:border-[#14F195]/50 transition-all shadow-[0_0_10px_rgba(20,241,149,0.1)]"
            title="Follow @FomoScription on X"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3.5 h-3.5 fill-current" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          <LanguageSwitcher />

          {/* Wallet Connection */}
          <div className="relative">
            {!isConnected ? (
              <button
                type="button"
                onClick={() => openInstallModal()}
                disabled={isConnecting}
                title="Choose Solana Wallet (Phantom, Solflare, etc.)"
                className="btn-sol-primary text-xs font-mono !py-2 !px-3.5 cursor-pointer shadow-[0_0_20px_rgba(20,241,149,0.25)]"
              >
                <img src="/phantom-logo.svg" alt="Solana Wallet" className="w-4 h-4 rounded-md object-contain" />
                <span>{isConnecting ? t('nav_connecting') : t('nav_connect_wallet')}</span>
              </button>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                  className="btn-sol-secondary flex items-center gap-2 !py-2 !px-3.5 text-xs font-mono cursor-pointer border-[#14F195]/40"
                >
                  <div className="w-2 h-2 rounded-full bg-[#14F195] animate-pulse" />
                  <span className="font-bold text-white">{displayAddress}</span>
                  <span className="text-[#14F195] font-bold">({balanceSol} SOL)</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${isAccountDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Account Dropdown */}
                <AnimatePresence>
                  {isAccountDropdownOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setIsAccountDropdownOpen(false)} 
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#0d1117] border border-[#14F195]/30 shadow-[0_15px_50px_rgba(0,0,0,0.8)] p-4 z-50 space-y-3 font-mono text-xs backdrop-blur-xl"
                      >
                        <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
                          <span className="text-gray-400 text-[10px] uppercase tracking-wider">{t('nav_shielded_address')}</span>
                          <span className="inline-flex items-center gap-1 text-[#14F195] text-[10px] font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#14F195]" />
                            MAINNET
                          </span>
                        </div>

                        {/* Full Solana Public Key */}
                        <div className="p-2.5 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center justify-between gap-2">
                          <span className="text-[11px] text-gray-300 font-mono truncate select-all">{address}</span>
                          <button
                            type="button"
                            onClick={copyAddress}
                            className="p-1 rounded bg-[#111722] hover:bg-[#1c2738] text-gray-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                            title="Copy Solana Address"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>

                        {/* Balance */}
                        <div className="flex items-center justify-between px-1 text-xs">
                          <span className="text-gray-400">Balance:</span>
                          <span className="font-bold text-[#14F195]">{balanceSol} SOL</span>
                        </div>

                        {/* Links */}
                        <div className="space-y-1 pt-1 border-t border-[#1c2738]">
                          <Link
                            href="/my-inscriptions"
                            onClick={() => setIsAccountDropdownOpen(false)}
                            className="flex items-center gap-2 p-2 rounded-lg text-gray-300 hover:text-[#14F195] hover:bg-[#111722] transition-colors"
                          >
                            <Wallet className="w-3.5 h-3.5" />
                            <span>{t('nav_portfolio_link')}</span>
                          </Link>

                          {address && (
                            <a
                              href={`${SOLSCAN_URL}/account/${address}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between p-2 rounded-lg text-gray-300 hover:text-[#14F195] hover:bg-[#111722] transition-colors"
                            >
                              <div className="flex items-center gap-2">
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>View on Solscan</span>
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
                            className="w-full flex items-center gap-2 p-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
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
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg bg-[#111722] border border-[#1c2738] text-gray-300 hover:text-white"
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
            className="md:hidden border-t border-[#1c2738] bg-[#06080A]/95 px-4 py-4 space-y-3 font-mono backdrop-blur-xl"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 text-sm tracking-wide ${
                    isActive ? 'text-[#14F195] font-bold' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-3 border-t border-[#1c2738] flex flex-col gap-2">
              <Link
                href="/my-inscriptions"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 py-2 text-xs text-[#14F195]"
              >
                <Wallet className="w-4 h-4" />
                <span>{t('nav_portfolio_link')}</span>
              </Link>

              {/* Mobile CA Card */}
              <div className="p-3 rounded-xl bg-[#111722] border border-[#14F195]/30 space-y-2 mt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#14F195] uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14F195] animate-pulse" />
                    $FOMO CONTRACT (CA)
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://fomo.family/tokens/solana/${FOMO_CA}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-bold text-[#ff77b4] hover:underline flex items-center gap-0.5"
                    >
                      fomo.family <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                    <span className="text-gray-600">·</span>
                    <a
                      href={`https://pump.fun/coin/${FOMO_CA}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-bold text-[#c084fc] hover:underline flex items-center gap-0.5"
                    >
                      Pump.fun <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 bg-[#06080A] p-2 rounded-lg border border-[#1c2738]">
                  <span className="text-[11px] text-gray-300 font-mono truncate">{FOMO_CA}</span>
                  <button
                    type="button"
                    onClick={copyCA}
                    className="px-2.5 py-1 rounded text-[10px] font-bold bg-[#14F195]/20 text-[#14F195] hover:bg-[#14F195] hover:text-black transition-all shrink-0 cursor-pointer"
                  >
                    {caCopied ? 'COPIED!' : 'COPY'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
