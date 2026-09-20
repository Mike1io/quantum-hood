'use client';

import React from 'react';
import { useLanguage, Language } from './language-context';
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
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-card-border/80 bg-black/70 text-gray-300 hover:text-accent-cyan hover:border-accent-cyan/50 transition-all font-mono text-xs font-bold shadow-inner cursor-pointer"
      title="Switch Language / 切换语言"
    >
      <Globe className="h-3.5 w-3.5 text-accent-cyan shrink-0" />
      <span className="text-white font-bold">{lang === 'en' ? 'EN' : '中文'}</span>
    </button>
  );
}
