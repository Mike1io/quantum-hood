'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Flame, 
  Wallet, 
  Menu, 
  X, 
  LogOut, 
  ChevronDown, 
  ExternalLink, 
  Copy, 
  Check 
} from 'lucide-react';
import { useLanguage } from './language-context';
import { LanguageSwitcher } from './language-switcher';
import { useNearWallet } from './near-wallet-context';

export const NERA_CA = 'nera.near';
export const PUMPFUN_CA = 'GNNyGMNgoKTD4nAKxuevWq7skkDmjTHTXegL8RsZpump';
export const PUMPFUN_URL = 'https://pump.fun/coin/GNNyGMNgoKTD4nAKxuevWq7skkDmjTHTXegL8RsZpump';

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [caCopied, setCaCopied] = useState(false);
  const { t } = useLanguage();
  const { isConnected, isConnecting, displayAddress, address, balanceNear, disconnect, openInstallModal } = useNearWallet();
  
  const NEAR_ORG_URL = 'https://near.org/';
  const EXPLORER_URL = 'https://nearblocks.io';

  const navLinks = [
    { name: t('nav_home'), href: '/' },
    { name: t('nav_mint'), href: '/mint' },
    { name: t('nav_deploy'), href: '/deploy' },
    { name: t('nav_market'), href: '/market' },
    { name: t('nav_transfer'), href: '/transfer' },
    { name: t('nav_airdrop'), href: '/airdrop' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyCA = () => {
    navigator.clipboard.writeText(PUMPFUN_CA);
    setCaCopied(true);
    setTimeout(() => setCaCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#06080a]/95 backdrop-blur-xl border-b border-[#1c2738]">
      
      {/* GLOBAL PINNED PUMPFUN CA BAR (PINNED ACROSS ALL PAGES) */}
      <div className="w-full bg-[#090d14] border-b border-[#00EC97]/40 py-2 px-4 shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 font-mono text-xs">
          
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            <span className="px-2 py-0.5 rounded bg-[#00EC97]/20 border border-[#00EC97]/50 text-[#00EC97] font-bold text-[10px] uppercase flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#00EC97] animate-ping" />
              OFFICIAL $NERA CA
            </span>
            
            <div className="flex items-center gap-2 bg-[#030507] border border-[#1c2738] rounded-xl px-2.5 py-0.5 text-gray-200">
              <span className="text-gray-400 text-[11px] hidden sm:inline">CA:</span>
              <code className="text-[#00FFA3] font-bold text-xs sm:text-sm tracking-wider select-all">
                {PUMPFUN_CA}
              </code>
              <button
                type="button"
                onClick={handleCopyCA}
                className="ml-1 px-2 py-0.5 rounded-lg bg-[#00EC97]/20 hover:bg-[#00EC97]/35 text-[#00EC97] font-bold text-[10px] flex items-center gap-1 transition-all cursor-pointer border border-[#00EC97]/40"
                title="Copy Contract Address"
              >
                {caCopied ? <Check className="w-3 h-3 text-[#00EC97]" /> : <Copy className="w-3 h-3 text-[#00EC97]" />}
                <span>{caCopied ? 'COPIED!' : 'COPY'}</span>
              </button>
            </div>
          </div>

          <a
            href={PUMPFUN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1 rounded-xl bg-gradient-to-r from-[#00EC97] via-[#00FFA3] to-[#00E5FF] hover:scale-105 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,236,151,0.35)] transition-all cursor-pointer shrink-0 uppercase tracking-wider"
          >
            <Flame className="w-3.5 h-3.5 fill-black text-black animate-bounce" />
            <span>Trade $NERA on Pumpfun</span>
            <ExternalLink className="w-3 h-3 text-black" />
          </a>

        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-black border border-[#00EC97]/40 group-hover:border-[#00EC97] shadow-[0_0_20px_rgba(0,236,151,0.35)] transition-all">
              <img
                src="/near-inscriptions-logo.png"
                alt="Near Inscriptions"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-bold tracking-wider text-[14px] text-[#f3f7fa] group-hover:text-[#00EC97] transition-colors flex items-center gap-1.5">
                Near Inscriptions
                <span className="w-1.5 h-1.5 rounded-full bg-[#00EC97] animate-pulse" />
              </span>
              <span className="text-[9px] font-mono text-[#00EC97] tracking-widest uppercase">
                NRC-20 PROTOCOL TERMINAL
              </span>
            </div>
          </Link>

          <a
            href={NEAR_ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[rgba(0,236,151,0.08)] border border-[rgba(0,236,151,0.25)] text-[#00EC97] text-[10px] font-mono font-medium hover:bg-[rgba(0,236,151,0.15)] transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00EC97] animate-pulse" />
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
                    ? 'text-[#00EC97] font-semibold'
                    : 'text-[#b5c4d6] hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00EC97] via-[#00FFA3] to-[#00E5FF] rounded-full"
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
            href="https://x.com/NearIscriptions"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-8 h-8 rounded-xl bg-[#111722] border border-[#1c2738] text-gray-300 hover:text-[#00EC97] hover:border-[#00EC97]/50 transition-all shadow-[0_0_10px_rgba(0,236,151,0.1)]"
            title="Follow @NearIscriptions on X"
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
                title="Choose NEAR Wallet (Meteor, MyNearWallet, etc.)"
                className="btn-near-primary text-xs font-mono !py-2 !px-3.5 cursor-pointer shadow-[0_0_20px_rgba(0,236,151,0.25)]"
              >
                <img src="/meteor-logo.svg" alt="NEAR Wallet" className="w-4 h-4 rounded-md object-contain" />
                <span>{isConnecting ? t('nav_connecting') : t('nav_connect_wallet')}</span>
              </button>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                  className="btn-near-secondary flex items-center gap-2 !py-2 !px-3.5 text-xs font-mono cursor-pointer border-[#00EC97]/40"
                >
                  <div className="w-2 h-2 rounded-full bg-[#00EC97] animate-pulse" />
                  <span className="font-bold text-white">{displayAddress}</span>
                  <span className="text-[#00EC97] font-bold">({balanceNear} NEAR)</span>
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
                        className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#0d1117] border border-[#00EC97]/30 shadow-[0_15px_50px_rgba(0,0,0,0.8)] p-4 z-50 space-y-3 font-mono text-xs backdrop-blur-xl"
                      >
                        <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
                          <span className="text-gray-400 text-[10px] uppercase tracking-wider">{t('nav_shielded_address')}</span>
                          <span className="inline-flex items-center gap-1 text-[#00EC97] text-[10px] font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00EC97]" />
                            MAINNET
                          </span>
                        </div>

                        {/* Full NEAR Account ID */}
                        <div className="p-2.5 rounded-xl bg-[#06080A] border border-[#1c2738] flex items-center justify-between gap-2">
                          <span className="text-[11px] text-gray-300 font-mono truncate select-all">{address}</span>
                          <button
                            type="button"
                            onClick={copyAddress}
                            className="p-1 rounded bg-[#111722] hover:bg-[#1c2738] text-gray-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                            title="Copy NEAR Account"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-[#00EC97]" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>

                        {/* Balance */}
                        <div className="flex items-center justify-between px-1 text-xs">
                          <span className="text-gray-400">Balance:</span>
                          <span className="font-bold text-[#00EC97]">{balanceNear} NEAR</span>
                        </div>

                        {/* Links */}
                        <div className="space-y-1 pt-1 border-t border-[#1c2738]">
                          <Link
                            href="/my-inscriptions"
                            onClick={() => setIsAccountDropdownOpen(false)}
                            className="flex items-center gap-2 p-2 rounded-lg text-gray-300 hover:text-[#00EC97] hover:bg-[#111722] transition-colors"
                          >
                            <Wallet className="w-3.5 h-3.5" />
                            <span>{t('nav_portfolio_link')}</span>
                          </Link>

                          {address && (
                            <a
                              href={`${EXPLORER_URL}/address/${address}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between p-2 rounded-lg text-gray-300 hover:text-[#00EC97] hover:bg-[#111722] transition-colors"
                            >
                              <div className="flex items-center gap-2">
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>View on NearBlocks</span>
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
                    isActive ? 'text-[#00EC97] font-bold' : 'text-gray-300 hover:text-white'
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
                className="flex items-center gap-2 py-2 text-xs text-[#00EC97]"
              >
                <Wallet className="w-4 h-4" />
                <span>{t('nav_portfolio_link')}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
