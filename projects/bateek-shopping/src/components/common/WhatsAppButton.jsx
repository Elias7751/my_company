import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../../data/storeInfo';

export const WhatsAppButton = () => {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب"
      className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 group transition-all duration-300 hover:scale-105 active:scale-95"
    >
      <MessageCircle className="w-6 h-6 animate-bounce" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 text-xs font-bold pl-1">
        تحدث معنا على واتساب
      </span>
    </a>
  );
};