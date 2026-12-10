'use client';

import React from 'react';
import { useLanguage } from './language-context';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'zh' : 'en');
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/[0.1] bg-[#0B0E0B] text-gray-300 hover:text-[#CCFF00] hover:border-[#CCFF00]/45 transition-all font-mono text-[11px] font-bold cursor-pointer"
      title="Switch Language / 切换语言"
    >
      <Globe className="h-3.5 w-3.5 text-[#CCFF00] shrink-0" />
      <span className="text-white font-bold">{lang === 'en' ? 'EN' : '中文'}</span>
    </button>
  );
}
