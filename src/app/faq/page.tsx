'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/components/language-context';

interface FaqItem {
  question: string;
  answer: string | React.ReactNode;
}

export default function FaqPage() {
  const { t } = useLanguage();

  const faqData: FaqItem[] = [
    { question: t('faq_q1'), answer: t('faq_a1') },
    { question: t('faq_q2'), answer: t('faq_a2') },
    { question: t('faq_q3'), answer: t('faq_a3') },
    { question: t('faq_q4'), answer: t('faq_a4') },
    { question: t('faq_q5'), answer: t('faq_a5') },
    { question: t('faq_q6'), answer: t('faq_a6') },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 md:py-20 flex flex-col items-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00C805]/[0.09] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#CCFF00]/[0.06] rounded-full blur-[130px] pointer-events-none" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 w-full z-10 space-y-10">
        <div className="text-center space-y-4">
          <div className="hud-pill">
            <HelpCircle className="h-3.5 w-3.5 text-[#00C805]" />
            <span>{t('faq_badge')}</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-wide text-white">
            {t('faq_title_1')}{' '}
            <span className="gradient-text-base neon-text-glow">
              {t('faq_title_2')}
            </span>
          </h1>
          <p className="text-gray-400 text-sm font-mono">{t('faq_subtitle')}</p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="cyber-bento overflow-hidden border border-white/[0.08] hover:border-[#00C805]/55 transition-colors bg-[#0B0E0B] rounded-[18px]"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-bold text-sm sm:text-base text-white tracking-wide">
                    {item.question}
                  </span>
                  <div
                    className={`h-8 w-8 rounded-xl flex items-center justify-center border shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#CCFF00] text-black border-[#00C805]'
                        : 'bg-[#050705] border-white/[0.08] text-gray-400'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-3 text-gray-300 text-xs sm:text-sm font-sans leading-relaxed border-t border-white/[0.08]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
