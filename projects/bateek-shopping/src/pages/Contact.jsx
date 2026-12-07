import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { STORE_INFO, getWhatsAppLink } from '../data/storeInfo';

export const Contact = () => {
  const [form, setForm] = useState({ name: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-12">
      
      <Breadcrumbs items={[{ label: 'اتصل بنا' }]} />

      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-4xl font-black text-gray-900">
          تواصل مع متجر باتيك للتسوق
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto">
          نحن هنا للإجابة على استفساراتكم حول المنتجات وخدمات التوصيل في مدينة الحديدة.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* معلومات الاتصال المباشرة */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-brand-900 text-white p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
            <h2 className="text-xl font-bold border-b border-brand-800 pb-3">بيانات التواصل</h2>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white mb-0.5">العنوان:</strong>
                  <span className="text-brand-200">{STORE_INFO.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white mb-0.5">رقم الهاتف:</strong>
                  <a href={`tel:${STORE_INFO.phone}`} className="text-brand-200 hover:text-white" dir="ltr">
                    {STORE_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white mb-0.5">البريد الإلكتروني:</strong>
                  <span className="text-brand-200">{STORE_INFO.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white mb-0.5">ساعات العمل:</strong>
                  <span className="text-brand-200">{STORE_INFO.workingHours}</span>
                </div>
              </div>
            </div>

            {/* أزرار الاتصال والواتساب السريعة */}
            <div className="pt-4 border-t border-brand-800 space-y-3">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-2xl text-xs shadow transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>محادثة فورية عبر واتساب</span>
              </a>

              <a
                href={`tel:${STORE_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 bg-brand-800 hover:bg-brand-700 text-white font-bold py-3 rounded-2xl text-xs border border-brand-700 transition-colors"
                dir="ltr"
              >
                <Phone className="w-4 h-4" />
                <span>اتصال هاتفي مباشر</span>
              </a>
            </div>

          </div>

          {/* رابط خريطة قوقل */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <h4 className="font-bold text-xs text-gray-900">موقع المتجر على Google Maps</h4>
              <p className="text-[11px] text-gray-400">البحث عن موقع المتجر في الحديدة</p>
            </div>
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-brand-700 hover:underline"
            >
              فتح الخريطة ↗
            </a>
          </div>

        </div>

        {/* نموذج التواصل التفاعلي */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
          
          <h2 className="text-lg font-black text-gray-900 mb-4">أرسل لنا رسالة أو استفسار</h2>

          {submitted ? (
            <div className="p-8 text-center space-y-4 bg-brand-50 rounded-2xl border border-brand-200">
              <CheckCircle2 className="w-12 h-12 text-brand-700 mx-auto" />
              <h3 className="font-bold text-base text-brand-900">تم إرسال رسالتك بنجاح!</h3>
              <p className="text-xs text-brand-700">
                شكراً لتواصلك مع متجر باتيك للتسوق. سنقوم بالرد عليك عبر الهاتف أو الواتساب بأقرب وقت.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', phone: '', subject: '', message: '' });
                }}
                className="bg-brand-700 text-white text-xs font-bold px-5 py-2 rounded-xl"
              >
                إرسال رسالة أخرى
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الاسم الكامل *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="اسمك الكريم"
                    className="w-full text-xs p-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-brand-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">رقم الهاتف (واتساب) *</label>
                  <input
                    type="text"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="779318871"
                    dir="ltr"
                    className="w-full text-xs p-3 rounded-xl border border-gray-200 bg-gray-50 text-right focus:outline-none focus:border-brand-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">موضوع الرسالة</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="استفسار عن توفر منتج، طلب خاص، شكوى..."
                  className="w-full text-xs p-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">نص الرسالة *</label>
                <textarea
                  required
                  rows="4"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="اكتب رسالتك بالتفصيل هنا..."
                  className="w-full text-xs p-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-brand-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <Send className="w-4 h-4" />
                <span>إرسال الرسالة الآن</span>
              </button>
            </form>
          )}

        </div>

      </div>

    </div>
  );
};