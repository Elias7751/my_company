import React from 'react';
import { Phone, MapPin, Truck, MessageCircle } from 'lucide-react';
import { STORE_INFO, getWhatsAppLink } from '../../data/storeInfo';

export const TopBar = () => {
  return (
    <div className="bg-brand-900 text-white text-xs border-b border-brand-800 py-1.5 px-4 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* معلومات الموقع والترحيب */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-accent-400" />
            <span>{STORE_INFO.address}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-brand-200">
            <Truck className="w-3.5 h-3.5 text-accent-400" />
            <span>توصيل سريع لكافة أحياء الحديدة | توصيل مجاني فوق 20,000 ر.ي</span>
          </div>
        </div>

        {/* أرقام التواصل وروابط الواتساب */}
        <div className="flex items-center gap-4">
          <a
            href={`tel:${STORE_INFO.phone}`}
            className="flex items-center gap-1.5 hover:text-accent-300 transition-colors"
            dir="ltr"
          >
            <Phone className="w-3.5 h-3.5 text-accent-400" />
            <span>{STORE_INFO.phone}</span>
          </a>
          <a
            href={getWhatsAppLink("مرحباً متجر باتيك، أود الاستفسار عن توفر المنتجات والتوصيل.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-0.5 rounded-full font-medium transition-all shadow-sm"
          >
            <MessageCircle className="w-3 h-3" />
            <span>واتساب</span>
          </a>
        </div>
      </div>
    </div>
  );
};