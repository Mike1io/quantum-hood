'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Globe, Rocket, Zap, ArrowRight, Cpu } from 'lucide-react';
import { useLanguage } from '@/components/language-context';

export default function DocsPage() {
  const [docTab, setDocTab] = useState<
    'overview' | 'deploy' | 'mint' | 'transfer' | 'indexing'
  >('overview');
  const { t } = useLanguage();

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 md:py-20 flex flex-col items-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00C805]/[0.09] rounded-full blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10 space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="hud-pill">
            <BookOpen className="h-3.5 w-3.5 text-[#00C805]" />
            <span>{t('docs_badge')}</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-wider text-white">
            {t('docs_title_1')}{' '}
            <span className="gradient-text-base neon-text-glow">
              {t('docs_title_2')}
            </span>
          </h1>
          <p className="text-gray-400 text-sm font-mono">{t('docs_subtitle')}</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00C805]/10 border border-[#00C805]/30 text-xs font-mono text-[#CCFF00]">
            <Cpu className="h-4 w-4 text-[#00C805]" />
            <span>
              The First AI-Powered QRC-20 Inscription Protocol on Robinhood Chain • Powered by AI
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Documentation Sidebar Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            {[
              {
                id: 'overview',
                name: t('docs_tab_overview'),
                desc: t('docs_tab_overview_desc'),
                icon: Globe,
              },
              {
                id: 'deploy',
                name: t('docs_tab_deploy'),
                desc: t('docs_tab_deploy_desc'),
                icon: Rocket,
              },
              {
                id: 'mint',
                name: t('docs_tab_mint'),
                desc: t('docs_tab_mint_desc'),
                icon: Zap,
              },
              {
                id: 'transfer',
                name: t('docs_tab_transfer'),
                desc: t('docs_tab_transfer_desc'),
                icon: ArrowRight,
              },
              {
                id: 'indexing',
                name: t('docs_tab_indexing'),
                desc: t('docs_tab_indexing_desc'),
                icon: Cpu,
              },
            ].map((tab) => {
              const IconComponent = tab.icon;
              const isDocActive = docTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() =>
                    setDocTab(
                      tab.id as
                        | 'overview'
                        | 'deploy'
                        | 'mint'
                        | 'transfer'
                        | 'indexing'
                    )
                  }
                  type="button"
                  className={`text-left p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 group cursor-pointer ${
                    isDocActive
                      ? 'bg-[#00C805]/15 border-[#00C805] text-[#CCFF00] shadow-[0_0_25px_rgba(0,200,5,0.22)] scale-[1.01]'
                      : 'bg-[#0B0E0B] border-white/[0.08] hover:border-[#00C805]/50 text-gray-400 hover:text-white'
                  }`}
                >
                  <div
                    className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                      isDocActive
                        ? 'bg-[#00C805] border-[#CCFF00]/60 text-black font-black'
                        : 'bg-[#050705] border-white/[0.08] text-gray-400 group-hover:text-gray-200'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-display text-xs font-bold uppercase tracking-wider block">
                      {tab.name}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono block mt-0.5">
                      {tab.desc}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Documentation Content Panel */}
          <div className="lg:col-span-8 cyber-bento-highlight p-6 md:p-8 flex flex-col justify-between relative overflow-hidden border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.9)] bg-[#0B0E0B] rounded-[20px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={docTab}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {docTab === 'overview' && (
                  <div className="space-y-6">
                    <div className="border-b border-white/[0.08] pb-4">
                      <span className="text-[#00C805] text-[10px] font-mono block uppercase font-bold">
                        {t('docs_sec_01_num')}
                      </span>
                      <h2 className="font-display text-2xl font-black text-white mt-1">
                        {t('docs_sec_01_title')}
                      </h2>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
                      {t('docs_sec_01_p1')}
                    </p>
                    <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
                      {t('docs_sec_01_p2')}
                    </p>
                    <div className="p-4 rounded-2xl bg-[#050705] border border-white/[0.08] font-mono text-xs text-[#CCFF00] space-y-1.5 overflow-x-auto">
                      <div className="font-bold text-white">
                        {t('docs_example_calldata')}
                      </div>
                      <div>{`data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000"}`}</div>
                    </div>
                  </div>
                )}

                {docTab === 'deploy' && (
                  <div className="space-y-6">
                    <div className="border-b border-white/[0.08] pb-4">
                      <span className="text-[#00C805] text-[10px] font-mono block uppercase font-bold">
                        {t('docs_sec_02_num')}
                      </span>
                      <h2 className="font-display text-2xl font-black text-white mt-1">
                        {t('docs_sec_02_title')}
                      </h2>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
                      {t('docs_sec_02_p1')}
                    </p>
                    <div className="p-4 rounded-2xl bg-[#050705] border border-white/[0.08] font-mono text-xs text-[#CCFF00] space-y-1.5 overflow-x-auto">
                      <div className="font-bold text-white">
                        {t('docs_deploy_schema')}
                      </div>
                      <div>{`data:,{"p":"qrc-20","op":"deploy","tick":"QHOOD","max":"21000000","lim":"1000"}`}</div>
                    </div>
                  </div>
                )}

                {docTab === 'mint' && (
                  <div className="space-y-6">
                    <div className="border-b border-white/[0.08] pb-4">
                      <span className="text-[#00C805] text-[10px] font-mono block uppercase font-bold">
                        {t('docs_sec_03_num')}
                      </span>
                      <h2 className="font-display text-2xl font-black text-white mt-1">
                        {t('docs_sec_03_title')}
                      </h2>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
                      {t('docs_sec_03_p1')}
                    </p>
                    <div className="p-4 rounded-2xl bg-[#050705] border border-white/[0.08] font-mono text-xs text-[#CCFF00] space-y-1.5 overflow-x-auto">
                      <div className="font-bold text-white">
                        {t('docs_batch_schema')}
                      </div>
                      <div>{`data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000","repeat":10}`}</div>
                    </div>
                  </div>
                )}

                {docTab === 'transfer' && (
                  <div className="space-y-6">
                    <div className="border-b border-white/[0.08] pb-4">
                      <span className="text-[#00C805] text-[10px] font-mono block uppercase font-bold">
                        {t('docs_sec_04_num')}
                      </span>
                      <h2 className="font-display text-2xl font-black text-white mt-1">
                        {t('docs_sec_04_title')}
                      </h2>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
                      {t('docs_sec_04_p1')}
                    </p>
                    <div className="p-4 rounded-2xl bg-[#050705] border border-white/[0.08] font-mono text-xs text-[#CCFF00] space-y-1.5 overflow-x-auto">
                      <div className="font-bold text-white">
                        {t('docs_transfer_schema')}
                      </div>
                      <div>{`data:,{"p":"qrc-20","op":"transfer","tick":"QHOOD","amt":"1000"}`}</div>
                    </div>
                  </div>
                )}

                {docTab === 'indexing' && (
                  <div className="space-y-6">
                    <div className="border-b border-white/[0.08] pb-4">
                      <span className="text-[#00C805] text-[10px] font-mono block uppercase font-bold">
                        {t('docs_sec_05_num')}
                      </span>
                      <h2 className="font-display text-2xl font-black text-white mt-1">
                        {t('docs_sec_05_title')}
                      </h2>
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm font-sans leading-relaxed">
                      {t('docs_sec_05_p1')}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs">
                      <div className="p-3.5 rounded-xl bg-[#050705] border border-white/[0.08]">
                        <span className="text-gray-500 text-[10px] block">
                          CHAIN ID
                        </span>
                        <strong className="text-[#CCFF00]">4663 (0x1237)</strong>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#050705] border border-white/[0.08]">
                        <span className="text-gray-500 text-[10px] block">
                          RPC ENDPOINT
                        </span>
                        <strong className="text-white text-[10px] break-all">
                          rpc.mainnet.chain.robinhood.com
                        </strong>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#050705] border border-white/[0.08]">
                        <span className="text-gray-500 text-[10px] block">
                          BLOCK EXPLORER
                        </span>
                        <strong className="text-[#00C805] text-[10px] break-all">
                          robinhoodchain.blockscout.com
                        </strong>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
