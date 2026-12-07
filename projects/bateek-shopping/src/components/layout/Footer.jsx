import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Phone, MapPin, Mail, Clock, ShieldCheck, Truck, Headphones, Heart } from 'lucide-react';
import { STORE_INFO, getWhatsAppLink } from '../../data/storeInfo';
import { CATEGORIES } from '../../data/categories';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-8 border-t border-gray-800 text-sm">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* المزايا الرئيسية الأربع */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 mb-12 border-b border-gray-800">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-800/50">
            <div className="w-12 h-12 rounded-xl bg-brand-600/20 text-brand-400 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">توصيل سريع</h4>
              <p className="text-xs text-gray-400 mt-0.5">توصيل لكافة أحياء ومناطق الحديدة</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-800/50">
            <div className="w-12 h-12 rounded-xl bg-accent-500/20 text-accent-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">جودة مضمونة</h4>
              <p className="text-xs text-gray-400 mt-0.5">منتجات غذائية ومستلزمات كيك طازجة</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-800/50">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">خدمة عملاء مباشرة</h4>
              <p className="text-xs text-gray-400 mt-0.5">تواصل سريع عبر الهاتف والواتساب</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-800/50">
            <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">أسعار منافسة</h4>
              <p className="text-xs text-gray-400 mt-0.5">عروض توفير أسبوعية للمنازل وصناع الكيك</p>
            </div>
          </div>
        </div>

        {/* أقسام الفوتر الروابط والمعلومات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
          
          {/* معلومات عن باتيك */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-lg">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-white">باتيك للتسوق</span>
            </div>
            <p className="text-xs leading-relaxed text-gray-400">
              متجر وسوبر ماركت متكامل في مدينة الحديدة - اليمن، يوفر أفضل المنتجات الغذائية والمستلزمات المنزلية والتشكيلة الأوسع من مستلزمات وأدوات الكيك والحلويات.
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition-all shadow"
              >
                <span>طلب سريع عبر واتساب</span>
              </a>
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-r-4 border-brand-500 pr-3">
              روابط سريعة
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-brand-400 transition-colors">الصفحة الرئيسية</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-brand-400 transition-colors">جميع المنتجات</Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-brand-400 transition-colors">أقسام المتجر</Link>
              </li>
              <li>
                <Link to="/products?category=cake-supplies" className="hover:text-brand-400 transition-colors">مستلزمات الكيك والحلويات</Link>
              </li>
              <li>
                <Link to="/products?filter=sale" className="hover:text-brand-400 transition-colors">العروض والتخفيضات</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-400 transition-colors">من نحن</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-400 transition-colors">اتصل بنا</Link>
              </li>
            </ul>
          </div>

          {/* أقسام التسوق */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-r-4 border-accent-500 pr-3">
              أقسام المتجر
            </h4>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link to={`/products?category=${cat.id}`} className="hover:text-accent-400 transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* بيانات الاتصال وساعات العمل */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-r-4 border-brand-500 pr-3">
              معلومات التواصل
            </h4>
            <ul className="space-y-3 text-xs text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                <span>{STORE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5" dir="ltr">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <a href={`tel:${STORE_INFO.phone}`} className="hover:text-white transition-colors">
                  {STORE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <span>{STORE_INFO.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-accent-400 shrink-0" />
                <span>{STORE_INFO.workingHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* تنويه توضيحي وشريط الحقوق */}
        <div className="pt-8 border-t border-gray-800 text-center text-xs text-gray-500 space-y-2">
          <p className="bg-gray-800/40 p-3 rounded-xl max-w-3xl mx-auto text-gray-400">
            {STORE_INFO.disclaimer}
          </p>
          <p>
            جميع الحقوق محفوظة © {new Date().getFullYear()} لمتجر باتيك للتسوق — الحديدة، اليمن.
          </p>
        </div>

      </div>
    </footer>
  );
};