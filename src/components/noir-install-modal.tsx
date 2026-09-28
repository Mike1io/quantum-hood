'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ExternalLink, 
  ShieldCheck, 
  Download, 
  Search,
  Check,
  Zap,
  Flame
} from 'lucide-react';
import { useSolanaWallet, SOLANA_WALLETS_REGISTRY } from './noir-wallet-context';

export function NoirInstallModal() {
  const { 
    isInstallModalOpen, 
    closeInstallModal, 
    connect, 
    connectSimulated,
    isConnecting, 
    installedWallets,
  } = useSolanaWallet();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'extension' | 'mobile' | 'web' | 'hardware'>('all');

  if (!isInstallModalOpen) return null;

  const filteredWallets = SOLANA_WALLETS_REGISTRY.filter((w) => {
    const matchesSearch = 
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      w.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    return matchesSearch && w.type === selectedFilter;
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md">
        
        {/* Backdrop click to dismiss */}
        <div className="absolute inset-0" onClick={closeInstallModal} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-xl cyber-bento-highlight p-5 sm:p-7 space-y-5 z-10 border border-[#14F195]/40 shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_50px_rgba(20,241,149,0.2)] bg-[#0d1117] rounded-[22px] max-h-[90vh] flex flex-col"
        >
          {/* Close button */}
          <button
            onClick={closeInstallModal}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 border border-[#14F195]/30 text-gray-400 hover:text-white hover:border-[#14F195] transition-all cursor-pointer z-20"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3.5 pr-8">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-black border border-[#14F195]/50 shadow-[0_0_20px_rgba(20,241,149,0.35)] overflow-hidden">
              <img src="/fomo-logo.png" alt="Fomo Inscription" className="h-full w-full object-cover" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#14F195]/10 border border-[#14F195]/30 text-[#14F195] text-[9px] font-mono font-bold uppercase tracking-wider mb-0.5">
                <ShieldCheck className="h-3 w-3" />
                <span>SOLANA NETWORK WALLET SELECTOR</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
                Connect <span className="gradient-text-base">Solana Wallet</span>
              </h2>
            </div>
          </div>

          {/* Wallets Container */}
          <div className="space-y-3.5 flex-1 overflow-hidden flex flex-col">
            
            {/* Search & Filter Bar */}
            <div className="space-y-2 shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search wallet (Phantom, Solflare, Backpack, OKX, Glow...)"
                  className="w-full pl-9 pr-3 py-2 bg-[#06080A] border border-[#1c2738] rounded-xl text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-[#14F195]"
                />
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px] font-mono no-scrollbar">
                {[
                  { id: 'all', label: 'All Wallets' },
                  { id: 'extension', label: 'Extensions' },
                  { id: 'mobile', label: 'Mobile' },
                  { id: 'hardware', label: 'Hardware' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFilter(f.id as any)}
                    className={`px-3 py-1 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                      selectedFilter === f.id
                        ? 'bg-[#14F195]/20 border-[#14F195] text-[#14F195] font-bold'
                        : 'bg-[#06080A] border-[#1c2738] text-gray-400 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* List of Wallets */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 no-scrollbar">
              {filteredWallets.map((wallet) => {
                const isDetected = installedWallets.includes(wallet.id);

                return (
                  <div
                    key={wallet.id}
                    onClick={() => connect(wallet.id)}
                    className="group relative flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-[#1c2738] bg-[#06080A]/80 hover:bg-[#111722] hover:border-[#14F195]/60 transition-all cursor-pointer shadow-sm hover:shadow-[0_0_20px_rgba(20,241,149,0.15)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#0d1117] border border-[#1c2738] group-hover:border-[#14F195]/50 flex items-center justify-center p-2 shrink-0 transition-colors">
                        <img src={wallet.icon} alt={wallet.name} className="w-full h-full object-contain" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-sm text-white group-hover:text-[#14F195] transition-colors truncate">
                            {wallet.name}
                          </span>
                          {wallet.badge && (
                            <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                              wallet.badge === 'RECOMMENDED'
                                ? 'bg-[#9945FF]/20 text-[#9945FF] border border-[#9945FF]/40'
                                : wallet.badge === 'POPULAR'
                                ? 'bg-[#FC7227]/20 text-[#FC7227] border border-[#FC7227]/40'
                                : 'bg-[#14F195]/15 text-[#14F195] border border-[#14F195]/30'
                            }`}>
                              {wallet.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-mono text-gray-400 truncate mt-0.5">
                          {wallet.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      {isDetected ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#14F195]/15 text-[#14F195] text-[10px] font-mono font-bold border border-[#14F195]/30">
                          <Check className="w-3 h-3" />
                          INSTALLED
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#1c2738]/60 text-gray-400 group-hover:text-white text-[10px] font-mono border border-[#1c2738]">
                          CONNECT
                          <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer security notice */}
            <div className="pt-2.5 border-t border-[#1c2738] flex items-center justify-between gap-3 shrink-0 text-xs font-mono">
              <div className="flex items-center gap-2 text-[#14F195]">
                <span className="w-2 h-2 rounded-full bg-[#14F195] animate-pulse" />
                <span className="text-[11px] text-gray-300 font-medium">Non-Custodial · Direct Solana Mainnet-Beta</span>
              </div>

              <a
                href="https://solana.com"
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 px-3 rounded-xl bg-[#06080A] border border-[#1c2738] text-gray-400 hover:text-[#14F195] font-mono text-[11px] transition-all flex items-center gap-1"
              >
                <span>solana.com</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export const NearInstallModal = NoirInstallModal;
export const SolanaInstallModal = NoirInstallModal;
